import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const [book, chapterArg, candidate, versesVar, glossesVar] = process.argv.slice(2);
const chapter = Number(chapterArg);
if (!book || !Number.isInteger(chapter) || chapter < 1) {
  throw new Error('Usage: node scripts/verify-local-reader-candidate.mjs <book> <chapter> [candidate.html] [versesVar] [glossesVar]');
}
const path = `${book}/Chapter ${chapter}`;
const source = readFileSync(`${path}.txt`, 'utf8');
const verses = readFileSync(`${path} - AdigunBible local draft.txt`, 'utf8')
  .split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean)
  .map((line, index) => {
    if (!line.startsWith(`${index + 1} `)) throw new Error(`Verse order fails at ${index + 1}`);
    return line.slice(String(index + 1).length + 1);
  });
const glosses = JSON.parse(readFileSync(`${path} - Hover Glosses.json`, 'utf8'));
const sourcePrefix = `${book} ${chapter}:`;
const sourceCount = source.split(/\r?\n/u).filter((line) => line.startsWith(sourcePrefix)).length;
if (sourceCount !== verses.length) throw new Error(`Source has ${sourceCount} verses; draft has ${verses.length}`);

let scriptCount = 0;
if (candidate) {
  const html = readFileSync(candidate, 'utf8');
  const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gu)]
    .filter(([, attrs, code]) => !/\bsrc=/u.test(attrs) && code.trim() && !/application\/ld\+json/u.test(attrs));
  for (const [, , code] of scripts) new Script(code);
  scriptCount = scripts.length;
  if (versesVar && !html.includes(`verses:${versesVar}`)) throw new Error('Reader verse entry missing');
  if (glossesVar && !html.includes(`${chapter}:${glossesVar}`)) throw new Error('Reader gloss entry missing');
}

const word = /([\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*)(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)?/gu;
const totals = {};
let matched = 0;
for (let verse = 1; verse <= verses.length; verse++) {
  const words = [...verses[verse - 1].matchAll(word)];
  const used = new Set();
  const rows = glosses[verse];
  if (!rows?.length) throw new Error(`Missing verse ${verse} glosses`);
  for (const [phrase, meaning, language] of [...rows].sort((a, b) => b[0].split(' ').length - a[0].split(' ').length)) {
    if (!meaning || !language) throw new Error(`Verse ${verse}: empty gloss`);
    const parts = phrase.split(' ');
    const start = words.findIndex((_, i) => parts.every((part, j) => words[i + j]?.[1] === part && !used.has(i + j)));
    if (start < 0) throw new Error(`Verse ${verse}: reader cannot match ${language} phrase ${phrase}`);
    parts.forEach((_, j) => used.add(start + j));
    totals[language] = (totals[language] || 0) + 1;
    matched++;
  }
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    const count = rows.filter((row) => row[2] === language).reduce((n, row) => n + row[0].split(' ').length, 0);
    if (count < 4) throw new Error(`Verse ${verse}: ${language} has ${count} words`);
  }
}
for (const language of ['fr', 'ig', 'ha', 'jam']) {
  if ((totals[language] || 0) < 4) throw new Error(`Chapter missing four ${language} switches`);
}
const rotating = Object.keys(totals).filter((language) => !['pcm', 'yo', 'de', 'he', 'fr', 'ig', 'ha', 'jam'].includes(language));
if (rotating.length < 2) throw new Error('Two rotating languages required');
console.log(`Pass: ${verses.length} verses, ${matched} reader-matched glosses, ${scriptCount} inline scripts parse; ${JSON.stringify(totals)}`);
