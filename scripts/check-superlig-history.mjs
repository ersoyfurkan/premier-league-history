import assert from "node:assert/strict";
import { test } from "node:test";
import "./register-data.mjs";

const { superligSeasons, superlig1959Groups } = await import("../data/superligHistory.ts");
const { superligWinners } = await import("../data/superlig.ts");
const season = (name) => superligSeasons.find((entry) => entry.season === name);

test("every Süper Lig season has its runner-up and leading scorer", () => {
  const expected = ["1959", ...Array.from({ length: 67 }, (_, i) => {
    const year = 1959 + i;
    return `${year}-${String((year + 1) % 100).padStart(2, "0")}`;
  })];
  assert.deepEqual(superligSeasons.map((entry) => entry.season), expected);
  for (const entry of superligSeasons) {
    assert.ok(entry.champion && entry.runnerUp && entry.topScorer, entry.season);
    assert.notEqual(entry.champion, entry.runnerUp, entry.season);
    assert.ok(Number.isInteger(entry.goals) && entry.goals > 0, entry.season);
    assert.ok(entry.thirdPlace, entry.season);
  }
  assert.equal(season("1962-63").runnerUp, "Beşiktaş");
  assert.equal(season("1980-81").runnerUp, "Adanaspor");
  assert.equal(season("1998-99").goals, 19);
  assert.deepEqual(superligWinners.map(({ season, runnerUp, topScorer, goals }) => ({ season, runnerUp, topScorer, goals })),
    superligSeasons.map(({ season, runnerUp, topScorer, goals }) => ({ season, runnerUp, topScorer, goals })));
});

test("shared scoring titles include both players", () => {
  assert.equal(season("1975-76").topScorer, "Cemil Turan / Ali Osman Renklibay");
  assert.equal(season("1979-80").topScorer, "Mustafa Denizli / Bahtiyar Yorulmaz");
  assert.equal(season("2001-02").topScorer, "Arif Erdem / İlhan Mansız");
  assert.equal(season("2025-26").topScorer, "Eldor Shomurodov / Paul Onuachu");
});

test("1959 groups remain separate from the championship final", () => {
  const [red, white] = superlig1959Groups;
  assert.equal(red.rows[0].club, "Galatasaray");
  assert.equal(white.rows[0].club, "Fenerbahçe");
  assert.equal(red.rows[1].club, "Vefa");
  assert.equal(white.rows[1].club, "Beşiktaş");
  assert.equal(season("1959").champion, white.rows[0].club);
  assert.equal(season("1959").runnerUp, red.rows[0].club);
  assert.equal(season("1959").thirdPlace, "—");
  assert.equal(new Set(superlig1959Groups.flatMap((group) => group.rows.map((row) => row.club))).size, 16);
  for (const group of superlig1959Groups) {
    assert.equal(group.rows.length, 8);
    for (const row of group.rows) {
      assert.equal(row.played, 14);
      assert.equal(row.won + row.drawn + row.lost, row.played);
      assert.equal(2 * row.won + row.drawn, row.points);
    }
  }
});
