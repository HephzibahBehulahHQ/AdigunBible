import { readFileSync } from 'node:fs';

const paths = process.argv.slice(2).filter((arg) => arg !== '--strict' && arg !== '--details');
if (!paths.length) throw new Error('Usage: node scripts/audit-local-voice.mjs [--strict] <Working Draft.md>...');
const strict = process.argv.includes('--strict');
const markup = /\[\[([a-z]+)\|([^|\]]+)\|([^\]]+)\]\]/gu;
const palette = /(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/gu;
const voiceCue = /\b(?:fam|bro|bestie|my dude|y'all|hold up|wait a minute|for real|no way|that's wild|seriously|no cap|literally|big time|absolutely|you got this|keep going|don't give up|stay strong|lowkey|highkey|that's the vibe|understood the assignment|that's not it|let's be real|tbh|fr|btw|imo|idk|pulls? up|locked in|vibe|rolls? out|rolls? with|checks? in|hits? the road|convoy|no freestyle|same guide|on the move|up front|that is their cue|different sound|different crowd|no, I won't|scouting|squad|straight up)\b/iu;
const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
let flagged = false;
for (const path of paths) {
  const lines = readFileSync(path, 'utf8').split(/\r?\n/u).filter((line) => /^\d+\|/u.test(line));
  let parallel = 0, plain = 0, sparkle = 0, repeatedCoreGlosses = 0;
  const plainVerses = [], repeatedGlossVerses = [];
  const corePhraseFrequency = new Map();
  for (const line of lines) {
    if (/^\d+\|\[\[pcm\|[^\]]+\]\]:.+ — \[\[yo\|[^\]]+\]\].+ — \[\[de\|[^\]]+\]\]; \[\[he\|/u.test(line)) parallel += 1;
    const coreGlosses = [...line.matchAll(markup)]
      .filter((match) => ['pcm', 'yo', 'de', 'he'].includes(match[1]))
      .map((match) => match[3].trim().toLocaleLowerCase());
    for (const match of line.matchAll(markup)) {
      if (!['pcm', 'yo', 'de', 'he'].includes(match[1])) continue;
      const key = `${match[1]}:${match[2].replace(palette, '').trim().toLocaleLowerCase()}`;
      corePhraseFrequency.set(key, (corePhraseFrequency.get(key) || 0) + 1);
    }
    if (coreGlosses.length === 4 && new Set(coreGlosses).size === 1) {
      repeatedCoreGlosses += 1;
      repeatedGlossVerses.push(Number(line.slice(0, line.indexOf('|'))));
    }
    const prose = line.replace(markup, ' ').replace(palette, '').replace(/^\d+\|/u, '');
    if (!voiceCue.test(prose)) { plain += 1; plainVerses.push(Number(line.slice(0, line.indexOf('|')))); }
    const decoratedWords = [...line.matchAll(word)].length;
    const sparkles = [...line.matchAll(/✨/gu)].length;
    if (decoratedWords && sparkles / decoratedWords > 0.7) sparkle += 1;
  }
  const overusedCorePhrases = [...corePhraseFrequency].filter(([, count]) => count >= 8 && count * 2 >= lines.length);
  if (parallel > 0 || sparkle > 0 || repeatedCoreGlosses > 0 || overusedCorePhrases.length > 0) flagged = true;
  console.log(`${path}: ${lines.length} verses; parallel=${parallel}, repeated-core-gloss=${repeatedCoreGlosses}, overused-core-phrase=${overusedCorePhrases.length}, main-prose-without-voice-cue=${plain}, sparkle-heavy=${sparkle}`);
  if (process.argv.includes('--details') && plainVerses.length) console.log(`  Plain-cue review: ${plainVerses.join(', ')}`);
  if (process.argv.includes('--details') && repeatedGlossVerses.length) console.log(`  Repeated core gloss review: ${repeatedGlossVerses.join(', ')}`);
  if (process.argv.includes('--details') && overusedCorePhrases.length) console.log(`  Overused core phrases: ${overusedCorePhrases.map(([phrase, count]) => `${phrase} (${count})`).join('; ')}`);
}
if (strict && flagged) process.exitCode = 1;
