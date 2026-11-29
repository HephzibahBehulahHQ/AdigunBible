import { readFileSync } from 'node:fs';

const book = process.argv[2];
const chapter = Number(process.argv[3]);
if (!['Ecclesiastes', 'Proverbs', 'Job'].includes(book) || !Number.isInteger(chapter) || chapter < 1) {
  throw new Error('Usage: node scripts/verify-local-wisdom.mjs <Ecclesiastes|Proverbs|Job> <chapter>');
}
const root = `${book}/Chapter ${chapter}`;
const source = readFileSync(`${root}.txt`, 'utf8');
const draft = readFileSync(`${root} - AdigunBible local draft.txt`, 'utf8');
const glosses = JSON.parse(readFileSync(`${root} - Hover Glosses.json`, 'utf8'));
const sourceNumbers = [...source.matchAll(new RegExp(`${book} ${chapter}:(\\d+) -->`, 'gu'))].map((match) => Number(match[1]));
const lines = draft.split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean);
const expected = Array.from({ length: sourceNumbers.length }, (_, i) => i + 1);
if (!expected.length || JSON.stringify(sourceNumbers) !== JSON.stringify(expected)) throw new Error('Source verse sequence is incomplete');
if (lines.length !== sourceNumbers.length) throw new Error(`Draft has ${lines.length} verses; source has ${sourceNumbers.length}`);
const counts = {};
const word = /([\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*)(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)?/gu;
for (const [index, line] of lines.entries()) {
  const match = /^(\d+) (.*)$/u.exec(line);
  if (!match || Number(match[1]) !== index + 1) throw new Error(`Draft verse ${index + 1} missing or out of order`);
  const words = [...match[2].matchAll(word)];
  const used = new Set();
  const rows = glosses[index + 1] || [];
  for (const [phrase, meaning, language] of rows) {
    if (!meaning || !language) throw new Error(`Verse ${index + 1} gloss lacks meaning/language`);
    counts[language] = (counts[language] || 0) + 1;
    const parts = phrase.split(' ');
    const at = words.findIndex((_, i) => parts.every((part, j) => words[i + j]?.[1] === part && !used.has(i + j)));
    if (at < 0) throw new Error(`Verse ${index + 1} reader cannot match ${language} gloss: ${phrase}`);
    parts.forEach((_, j) => used.add(at + j));
  }
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    const switched = rows.filter((row) => row[2] === language).reduce((n, row) => n + row[0].split(' ').length, 0);
    if (switched < 4) throw new Error(`Verse ${index + 1} has only ${switched} ${language} words`);
  }
}
for (const language of ['fr', 'ig', 'ha', 'jam']) {
  if ((counts[language] || 0) < 4) throw new Error(`Chapter has fewer than four ${language} switches`);
}
if (['es', 'sw'].filter((language) => counts[language]).length < 2) throw new Error('Two rotating languages missing');
console.log(`${book} ${chapter}: ${lines.length} ordered verses; all ${Object.values(glosses).flat().length} hover phrases match reader tokens; language counts ${JSON.stringify(counts)}`);
