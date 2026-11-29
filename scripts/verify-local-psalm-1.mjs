import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const source = readFileSync('Psalms/Chapter 1.txt', 'utf8');
const sourceNumbers = [...source.matchAll(/Psalms 1:(\d+) -->/gu)].map((match) => Number(match[1]));
if (JSON.stringify(sourceNumbers) !== JSON.stringify([1, 2, 3, 4, 5, 6])) {
  throw new Error('Psalm 1 source verses are incomplete or out of order');
}
const compiled = readFileSync('Psalms/Chapter 1 - AdigunBible local draft.txt', 'utf8');
const verses = compiled.split(/\n\s*\n/u).map((verse) => verse.trim()).filter(Boolean);
if (verses.length !== 6) throw new Error(`Expected six drafted verses; got ${verses.length}`);
const glosses = JSON.parse(readFileSync('Psalms/Chapter 1 - Hover Glosses.json', 'utf8'));
const core = ['pcm', 'yo', 'de', 'he'];
const extras = ['fr', 'ig', 'ha', 'jam'];
const mix = {};
let matched = 0;
for (let number = 1; number <= 6; number += 1) {
  const text = verses[number - 1].replace(new RegExp(`^${number} `, 'u'), '');
  if (text === verses[number - 1]) throw new Error(`Numbering fails at verse ${number}`);
  const rows = glosses[number];
  if (!rows?.length) throw new Error(`No glosses for verse ${number}`);
  const words = [...text.matchAll(/([\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*)(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)?/gu)];
  const used = new Set();
  for (const [phrase, meaning, language] of [...rows].sort((a, b) => b[0].split(' ').length - a[0].split(' ').length)) {
    const parts = phrase.split(' ');
    const start = words.findIndex((_, index) => parts.every((part, offset) => words[index + offset]?.[1] === part && !used.has(index + offset)));
    if (start < 0 || !meaning) throw new Error(`Verse ${number}: hover phrase not matched: ${phrase}`);
    parts.forEach((_, offset) => used.add(start + offset));
    matched += 1;
    mix[language] = (mix[language] || 0) + 1;
  }
  for (const language of core) {
    const count = rows.filter(([, , tag]) => tag === language).reduce((total, [phrase]) => total + phrase.split(' ').length, 0);
    if (count < 4) throw new Error(`Verse ${number}: ${language} only ${count} words`);
  }
}
for (const language of extras) {
  if ((mix[language] || 0) < 4) throw new Error(`Psalm 1: ${language} only ${mix[language] || 0} switches`);
}
if ((mix.es || 0) < 1 || (mix.sw || 0) < 1) throw new Error('Rotating language mix incomplete');
const html = readFileSync('Psalms/.psa1-candidate.html', 'utf8');
if (!html.includes('PSA:{name:"Psalms",count:150,position:"19",chapters:{1:')) {
  throw new Error('Reader entry missing');
}
if (!html.includes('glosses:{1:psalmFirstGlosses}')) throw new Error('Reader hover glossary missing');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gu)]
  .map((match) => match[1]).filter((code) => code.trim());
for (const code of scripts) new Script(code);
console.log(`Psalm 1: ${verses.length} ordered verses; ${matched} matching hover phrases; required languages pass; ${scripts.length} inline scripts parse`);
