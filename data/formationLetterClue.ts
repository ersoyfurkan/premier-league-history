type Clued = { text: string; answers: string[]; clues: [string, string, string] };

const PREFIXES = new Set(["fc", "ac", "as", "sc", "cf", "sv", "ss", "ssc", "rcd", "ud", "cd", "vfb", "vfl", "bsc", "tsg", "fk", "us", "the", "1."]);
const NON_NAME = /^(how many|in which year|which year|what year|what position|which position|what number|which shirt)/i;

// First letter of a name answer; club prefixes such as "FC" are skipped (FC Bayern -> B).
export function answerInitial(answer: string): string | null {
  const words = answer.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().split(/\s+/);
  while (words.length > 1 && PREFIXES.has(words[0].toLowerCase())) words.shift();
  const letter = words[0]?.match(/[A-Za-z]/)?.[0];
  if (!letter || /^\d/.test(words[0])) return null;
  return letter.toUpperCase();
}

export function withInitialClue<T extends Clued>(question: T): T {
  const answer = question.answers[0] ?? "";
  if (NON_NAME.test(question.text) || /\d/.test(answer)) return question;
  const letter = answerInitial(answer);
  if (!letter) return question;
  const last = question.clues[2].replace(/\s+$/, "");
  return { ...question, clues: [question.clues[0], question.clues[1], `${last}${/[.!?]$/.test(last) ? "" : "."} It starts with ${letter}.`] };
}
