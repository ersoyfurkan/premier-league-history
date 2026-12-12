import { readFileSync, writeFileSync } from "node:fs";
import "./register-data.mjs";
import { awardPlayerKey } from "../data/footballNames.ts";

const source = JSON.parse(readFileSync(new URL("../data/quizFootball.generated.json", import.meta.url), "utf8"));
const awardSource = JSON.parse(readFileSync(new URL("../data/individualAwards.generated.json", import.meta.url), "utf8"));
const awardById = new Map(awardSource.awards.map((award) => [award.id, award]));
const output = new URL("../data/footballBattleship.generated.json", import.meta.url);
const previous = JSON.parse(readFileSync(output, "utf8"));
// Preserve all previously playable variants and name indices for rooms already in D1.
const legacyVariantCount = 28;
const names = [...previous.names];
const nameIds = new Map(names.map((name, index) => [awardPlayerKey(name.replace(/ı/g, "i")), index]));
const playerId = (name) => {
  const key = awardPlayerKey(name.replace(/ı/g, "i"));
  if (!nameIds.has(key)) {
    nameIds.set(key, names.length);
    names.push(name);
  }
  return nameIds.get(key);
};
let seed = 924731;
const random = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 0x100000000;
};
const shuffle = (items) => items.map((value) => ({ value, rank: random() }))
  .sort((a, b) => a.rank - b.rank).map(({ value }) => value);
const intersect = (first, second) => first.filter((id) => second.has(id));
const VARIANTS = 24;
const MIN_GENERAL_CLUB_PLAYERS = 100;
const squadOf = (clue) => ["manager", "teammate"].includes(clue.kind) ? clue.label.match(/\(([^)]*)\)\s*$/)?.[1] : undefined;
// Two clues are redundant when they describe the same squad or when most of the smaller set sits inside the other.
const redundant = (a, b) => {
  if (a.identity === b.identity) return true;
  if (squadLimit(ratioLimit) && squadOf(a) && squadOf(a) === squadOf(b)) return true;
  const shared = intersect(a.members, b.set).length;
  return shared / Math.min(a.members.length, b.members.length) >= ratioLimit;
};
let ratioLimit = 0.85;
const LEVELS = [[2, 0.85], [1, 0.85], [1, 0.97], [1, 2]];
const squadLimit = (limit) => limit <= 1;
const kinds = ["club", "nation", "award", "trophy", "manager", "teammate"];
const kindOf = (clue) => {
  if (/\b(?:OR|AND)\b/.test(clue.label)) return null;
  if (clue.label.startsWith("Played for ")) return "club";
  if (clue.label.endsWith(" international")) return "nation";
  if (clue.awardIds?.length === 1) return "award";
  if (clue.label.startsWith("Managed by ")) return "manager";
  if (clue.label.startsWith("Teammate of ")) return "teammate";
  if (/winner|champion/i.test(clue.label) && !clue.awardIds?.length) return "trophy";
  return null;
};

function candidates(comp, prepared) {
  const conditions = [];
  const identities = new Set();
  for (const { clue, members: indices } of [...prepared.pool, ...prepared.nations]) {
    const kind = kindOf(clue);
    if (!kind || !indices.length) continue;
    if (comp === "general" && kind === "club" && indices.length < MIN_GENERAL_CLUB_PLAYERS) continue;
    if ((kind === "club" || kind === "nation") && !clue.badge) {
      throw new Error(`Missing ${kind} logo: ${clue.label}`);
    }
    const identity = `${kind}:${kind === "club" || kind === "nation" ? clue.badge : clue.label}`;
    if (identities.has(identity)) continue;
    identities.add(identity);
    const members = new Set(indices.map((index) =>
      playerId(source.records[prepared.facts[index]].name),
    ));
    const award = kind === "award" ? awardById.get(clue.awardIds[0]) : undefined;
    const reference = award && clue.label === `${award.label} winner`
      ? `Recorded winners: ${award.winners[0].season} to ${award.winners.at(-1).season}` : undefined;
    if (award) {
      const winners = new Set(award.winners.map(({ name }) => awardPlayerKey(name.replace(/ı/g, "i"))));
      for (const id of members) {
        if (!winners.has(awardPlayerKey(names[id].replace(/ı/g, "i")))) {
          throw new Error(`Incorrect award membership: ${names[id]} / ${clue.label}`);
        }
      }
    }
    conditions.push({
      ...clue,
      reference,
      source: award?.source,
      id: `${comp}:${clue.label}`,
      kind,
      identity,
      members: [...members].sort((a, b) => a - b),
      set: members,
    });
  }
  return conditions;
}

const competitions = {};
const independentCount = (items) => {
  const chosen = [];
  for (const item of items) if (!chosen.some((other) => redundantAt(item, other))) chosen.push(item);
  return chosen.length;
};
let redundantAt = () => false;
for (const [comp, prepared] of Object.entries(source.competitions)) {
  const pool = candidates(comp, prepared);
  const redundantMemo = new Map();
  redundantAt = (a, b) => {
    const key = a < b ? a * 10000 + b : b * 10000 + a;
    if (!redundantMemo.has(key)) redundantMemo.set(key, redundant(pool[a], pool[b]));
    return redundantMemo.get(key);
  };
  const variants = [];
  const covered = new Set();
  let minAnswers = 2;
  for (const [level, limit] of LEVELS) {
  if (variants.length >= 8) break;
  minAnswers = level;
  ratioLimit = limit;
  redundantMemo.clear();
  variants.length = 0;
  const compatible = pool.map((row) => pool.map((column, index) =>
    !redundant(row, column) && intersect(row.members, column.set).length >= minAnswers ? index : -1,
  ).filter((index) => index >= 0));
  const signatures = new Set();
  const usage = new Map();
  const uses = (index) => usage.get(index) ?? 0;
  const clue = (index) => {
    const { id, label, kind, identity, badge, badgeAlt, badgeFallback, awardIds, reference, source } = pool[index];
    return { id, label, kind, identity, badge, badgeAlt, badgeFallback, awardIds, reference, source };
  };
  if (comp === "general" && level === 2) {
    const byId = new Map(pool.map((item, index) => [item.id, index]));
    const seeds = previous.competitions.general.slice(16, 24).map((board) => {
      const indices = (clues) => clues.map(({ id }) => {
        const index = byId.get(id);
        if (index === undefined) throw new Error(`Missing saved general clue: ${id}`);
        return index;
      });
      return { rows: indices(board.rows), columns: indices(board.columns) };
    });
    const add = (rows, columns) => {
      const all = [...rows, ...columns];
      if (new Set(all).size !== 16) return;
      const counts = Object.fromEntries(kinds.map((kind) => [kind, all.filter((index) => pool[index].kind === kind).length]));
      if (counts.club < 5 || counts.club > 7 || counts.nation < 2 ||
          kinds.some((kind) => !counts[kind] || (kind !== "club" && counts[kind] >= counts.club))) return;
      if ([rows, columns].some((axis) => axis.some((item, index) =>
        axis.slice(index + 1).some((other) => redundantAt(item, other))))) return;
      if (rows.some((row) => columns.some((column) => !compatible[row].includes(column)))) return;
      const signature = [...rows].sort((a, b) => a - b).join(",") + ":" + [...columns].sort((a, b) => a - b).join(",");
      if (signatures.has(signature)) return;
      signatures.add(signature);
      variants.push({ rows: rows.map(clue), columns: columns.map(clue),
        answers: rows.flatMap((row) => columns.map((column) => intersect(pool[row].members, pool[column].set))) });
      for (const index of all) usage.set(index, uses(index) + 1);
      for (const index of all) covered.add(pool[index].kind);
    };
    for (const seed of seeds) add(seed.rows, seed.columns);
    const ordered = [...seeds].sort((a, b) =>
      Number(b.rows.concat(b.columns).some((index) => /2021-2025 Copa America champion/.test(pool[index].label))) -
      Number(a.rows.concat(a.columns).some((index) => /2021-2025 Copa America champion/.test(pool[index].label))));
    for (let round = 0; round < 3 && variants.length < VARIANTS; round += 1) {
      for (const seed of ordered) {
        const before = variants.length;
        for (const side of shuffle(["rows", "columns"])) {
          for (const position of shuffle([...Array(8).keys()])) {
            for (const replacement of shuffle(pool.map((_, index) => index))) {
              const axis = [...seed[side]];
              axis[position] = replacement;
              add(side === "rows" ? axis : seed.rows, side === "columns" ? axis : seed.columns);
              if (variants.length > before) break;
            }
            if (variants.length > before) break;
          }
          if (variants.length > before) break;
        }
        if (variants.length >= VARIANTS) break;
      }
    }
  }
  for (let attempt = 0; attempt < 12000 && variants.length < VARIANTS; attempt += 1) {
    const rows = [];
    let columns = pool.map((_, index) => index);
    const missing = kinds.filter((kind) => !covered.has(kind));
    const desired = (missing.length ? missing : kinds)[attempt % (missing.length || kinds.length)];
    const order = shuffle(pool.map((_, index) => index));
    const seedNation = order.filter((index) => pool[index].kind === "nation" && compatible[index].length >= 8)
      .sort((a, b) => comp === "general" ? uses(a) - uses(b) : 0)[0];
    const nationalTrophy = comp === "general" && attempt % 3 === 0
      ? order.find((index) => /2021-2025 (?:European|Copa America) champion/.test(pool[index].label)
        && uses(index) === 0 && compatible[index].length >= 8)
      : undefined;
    const seedClue = nationalTrophy ?? seedNation;
    const priority = (index) => index === seedClue ? 2 : pool[index].kind === desired ? 1 : 0;
    order.sort((a, b) => priority(b) - priority(a));
    for (let step = 0; step < 8; step += 1) {
      const options = [];
      const rowClubs = rows.filter((index) => pool[index].kind === "club").length;
      for (const row of order) {
        if (rows.includes(row) || rows.some((other) => redundant(pool[row], pool[other]))) continue;
        if (pool[row].kind === "club" && rowClubs >= 4) continue;
        if (comp === "general" && step >= 6 && rowClubs < 2 && pool[row].kind !== "club") continue;
        const allowed = new Set(compatible[row]);
        const next = columns.filter((index) => allowed.has(index) && index !== row);
        if (next.length >= 8 && independentCount(next) >= 8) options.push({ row, next });
      }
      if (!options.length) break;
      let choice;
      if (step === 0) choice = options.sort((a, b) => priority(b.row) - priority(a.row))[0];
      else choice = options.map((option) => ({
        option,
        score: option.next.length * (0.4 + random()) * (comp === "general" && pool[option.row].kind === "club" ? 1.5 : 1)
          * (comp === "general" && ["manager", "teammate"].includes(pool[option.row].kind) ? 2 / (1 + uses(option.row)) : 1),
      }))
        .sort((a, b) => b.score - a.score)[0].option;
      rows.push(choice.row);
      columns = choice.next.filter((index) => !rows.includes(index));
    }
    if (rows.length !== 8) continue;
    const usedKinds = new Set(rows.map((index) => pool[index].kind));
    const picked = [];
    const fits = (index) => !picked.some((other) => redundant(pool[index], pool[other])) &&
      (pool[index].kind !== "club" ||
        [...rows, ...picked].filter((item) => pool[item].kind === "club").length < (comp === "general" ? 7 : 8));
    const columnOrder = () => shuffle(columns).sort((a, b) => {
      if (comp !== "general") return 0;
      const needsClubs = [...rows, ...picked].filter((index) => pool[index].kind === "club").length < 5;
      return (needsClubs ? Number(pool[b].kind === "club") - Number(pool[a].kind === "club") : 0) || uses(a) - uses(b);
    });
    for (const index of columnOrder()) {
      if (!usedKinds.has(pool[index].kind) && fits(index)) {
        picked.push(index);
        usedKinds.add(pool[index].kind);
      }
    }
    for (const index of columnOrder()) {
      if (picked.length === 8) break;
      if (!picked.includes(index) && fits(index)) picked.push(index);
    }
    if (picked.length !== 8 || !usedKinds.has("club") || !usedKinds.has("nation") || usedKinds.size < 4) continue;
    if (comp === "general") {
      const all = [...rows, ...picked];
      const counts = Object.fromEntries(kinds.map((kind) => [kind, all.filter((index) => pool[index].kind === kind).length]));
      if (counts.club < 5 || kinds.some((kind) => kind !== "club" && counts[kind] >= counts.club) ||
          counts.nation < 2 ||
          !kinds.every((kind) => usedKinds.has(kind))) continue;
    }
    if (attempt < 6000 && !usedKinds.has(desired)) continue;
    const answers = rows.flatMap((row) => picked.map((column) => intersect(pool[row].members, pool[column].set)));
    if (!answers.every((cell) => cell.length >= minAnswers)) continue;
    const signature = [...rows].sort((a, b) => a - b).join(",") + ":" + [...picked].sort((a, b) => a - b).join(",");
    if (signatures.has(signature)) continue;
    signatures.add(signature);
    variants.push({ rows: rows.map(clue), columns: picked.map(clue), answers });
    for (const index of [...rows, ...picked]) usage.set(index, uses(index) + 1);
    usedKinds.forEach((kind) => covered.add(kind));
  }
  }
  if (variants.length < 8) {
    throw new Error(`Could not prepare mixed ${comp} boards (${variants.length}; categories ${[...covered]})`);
  }
  console.log(`${comp}: ${variants.length} boards, >=${minAnswers} answers per square, overlap limit ${ratioLimit}`);
  const saved = previous.competitions[comp].slice(0, legacyVariantCount);
  if (saved.length < 16) throw new Error(`Missing saved ${comp} board variants`);
  while (saved.length < legacyVariantCount) saved.push(saved[0]);
  competitions[comp] = [...saved, ...variants];
}
const content = JSON.stringify({ legacyVariantCount, awardsCheckedAt: awardSource.checkedAt, names, competitions }) + "\n";
if (process.argv.includes("--check")) {
  if (readFileSync(output, "utf8") !== content) throw new Error("Football Battleship snapshot is out of date");
} else {
  writeFileSync(output, content);
}
console.log(`Football Battleship: ${Object.keys(competitions).length} scopes, single-category mixed 8x8 boards, >=1 verified answer/cell.`);
