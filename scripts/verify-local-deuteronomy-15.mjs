import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const html = readFileSync('Deuteronomy/.deu15-candidate.html', 'utf8');
const verses = readFileSync('Deuteronomy/Chapter 15 - AdigunBible local draft.txt', 'utf8')
  .split(/\n\s*\n/u).map((v) => v.trim()).filter(Boolean)
  .map((v, index) => {
    if (!v.startsWith(`${index + 1} `)) throw new Error(`Verse ${index + 1} missing`);
    return v.slice(String(index + 1).length + 1);
  });
const glosses = JSON.parse(readFileSync('Deuteronomy/Chapter 15 - Hover Glosses.json', 'utf8'));
const source = readFileSync('Deuteronomy/Chapter 15.txt', 'utf8');
if (verses.length !== 23 || [...source.matchAll(/Deuteronomy 15:\d+ -->/gu)].length !== 23) {
  throw new Error('Verse count mismatch');
}
const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gu)]
  .filter(([, attributes, code]) => !/\bsrc=/u.test(attributes) && code.trim() && !/application\/ld\+json/u.test(attributes));
for (const [, , code] of scripts) new Script(code);
if (!html.includes('15:{title:"Release, Generosity, and Firstborn Animals",verses:deuteronomyFifteenth,inReview:true}')) {
  throw new Error('Reader navigation entry missing');
}
if (!html.includes('15:deuteronomyFifteenthGlosses')) throw new Error('Reader gloss entry missing');
const word = /([\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*)(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)?/gu;
const totals = {};
let matched = 0;
for (let verse = 1; verse <= verses.length; verse++) {
  const words = [...verses[verse - 1].matchAll(word)];
  const used = new Set();
  const rows = glosses[verse];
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
if (!totals.es || !totals.sw) throw new Error('Rotating languages missing');
console.log(`Pass: ${verses.length} verses, ${matched} reader-matched glosses, ${scripts.length} inline scripts parse, navigation entry; ${JSON.stringify(totals)}`);
