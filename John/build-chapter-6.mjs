import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = path.dirname(fileURLToPath(import.meta.url));
const input = readFileSync(path.join(folder, 'Chapter 6 - Tagged Draft.txt'), 'utf8');
const rows = input.split(/\r?\n/u).filter((line) => /^\d+\|/u.test(line));
const palette = ['❤️','🙏','✨','🔥','🫶','🌍','😭','👀','💯','🕊️'];
const meaningEmoji = [
  [/jesus|christ|lord|father|god|spirit|heaven|pray|manna|rabbi|son|yẹ́sù|jesu|ọlọ́run|bàbá|vater|gott|himmel|יֵשׁוּעַ|אֱלֹהִים|אָב|שָׁמַיִם/iu, '🙏'],
  [/life|live|forever|eternal|believ|faith|trust|truth|bread|eat|food|drink|water|feed|flesh|blood|ndụ|ìyè|gbàgbọ́|leben|brot|glaub|חַיִּים|לֶחֶם|אֱמוּנָה/iu, '🫶'],
  [/dead|die|death|betray|afraid|fear|hungry|thirst|storm|wind|hard|lose|reject|grumbl|murmur|kill|suffer|ẹ̀rù|kú|ọnjẹ|angst|tod|מוות|מֵת|פַּחַד/iu, '😭'],
  [/sea|mountain|land|town|city|world|people|crowd|boat|ship|galilee|tiberias|capernaum|desert|wilderness|shore|earth|òkun|omi|ìlú|ẹ̀dá|meer|boot|welt|יָם|עוֹלָם/iu, '🌍'],
  [/see|look|watch|saw|know|ask|say|tell|hear|speak|word|sign|show|find|learn|seek|notice|mọ̀|sọ|rí|hören|sehen|sagen|fragen|wissen|רָאָה|דָּבָר|שָׁמַע/iu, '👀'],
  [/twelve|five|two|hundred|thousand|first|last|all|every|many|much|enough|plenty|only|more|still|never|again|same|one|ten|márùn|méjì|ẹgbẹ̀rún|fünf|zwei|alle|viel|אֶחָד|חָמֵשׁ|שְׁנֵי|כֹּל/iu, '💯'],
  [/give|gift|thanks|love|welcome|receive|gather|come|care|draw|stay|sit|follow|go|walk|row|carry|share|gbé|fún|wá|bá|kommen|geben|gehen|קָרַב|נָתַן|בָּא/iu, '🫶'],
  [/king|power|miracle|raise|rise|ascend|seal|light|true|glory|works|work|force|kingdom|set|strong|fire|ára|díde|kraft|könig|aufersteh|מֶלֶךְ|קוּם/iu, '🔥']
];
function markWords(value) {
  return value.replace(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu,
    (word) => word + (meaningEmoji.find(([pattern]) => pattern.test(word))?.[1] ?? '✨'));
}
const verses = rows.map((row, i) => {
  const [numberString, tagged] = row.split(/\|(.+)/u).filter(Boolean);
  const number = Number(numberString);
  if (number !== i + 1) throw new Error(`Expected verse ${i + 1}, got ${number}`);
  const glosses = [];
  let plain = tagged.replace(/\{(pcm|yo|de|he|fr|ig|ha|jam|es|sw)\|([^|{}]+)\|([^{}]+)\}/gu, (_, lang, phrase, meaning) => {
    glosses.push([phrase, meaning, lang]);
    return phrase;
  });
  if (/[{}]/u.test(plain)) throw new Error(`Unparsed annotation in verse ${number}`);
  const speeches = [];
  const ranges = [];
  plain = plain.replace(/\[\[([^\]]+)\]\]/gu, (_, speech) => {
    speeches.push(speech);
    return `“${speech}”`;
  });
  const text = markWords(plain);
  for (const speech of speeches) {
    const marked = markWords(speech);
    const start = text.indexOf(marked);
    if (start < 0) throw new Error(`Speech not found in verse ${number}`);
    ranges.push([start, start + marked.length]);
  }
  const counts = Object.fromEntries(['pcm','yo','de','he'].map((lang) => [lang, glosses.filter((entry) => entry[2] === lang).reduce((sum, entry) => sum + entry[0].split(/\s+/u).length, 0)]));
  for (const [lang, count] of Object.entries(counts)) if (count < 4) throw new Error(`Verse ${number}: ${lang} has ${count} glossed words`);
  for (const word of text.matchAll(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu)) {
    const after = text.slice(word.index + word[0].length);
    if (!palette.some((emoji) => after.startsWith(emoji))) throw new Error(`Verse ${number}: no emoji after ${word[0]}`);
  }
  return { number, text, glosses, ...(ranges.length ? { wordsOfJesus: ranges } : {}) };
});
if (verses.length !== 71) throw new Error(`Expected 71 verses, got ${verses.length}`);
for (const lang of ['fr','ig','ha','jam','es','sw']) {
  const uses = verses.flatMap((verse) => verse.glosses.filter((entry) => entry[2] === lang).map((entry) => ({verse: verse.number, words: entry[0].split(/\s+/u).length})));
  if (uses.length < 4 || new Set(uses.map((use) => use.verse)).size < 4 || uses.reduce((sum, use) => sum + use.words, 0) < 4) {
    throw new Error(`${lang}: chapter-level switches must cover at least four words and four verses`);
  }
}
const chapter = { book: 'John', chapter: 6, title: 'Bread of life', inReview: true, publicationNotice: 'Local draft in editorial review; not yet released.', verses };
const renderSource = readFileSync(path.join(folder, '..', 'Matthew', 'render-verse.js'), 'utf8');
const renderVerse = new Function(`${renderSource}; return renderMatthewVerse;`)();
const escapeHtml = (value) => value.replace(/[&<>"']/gu, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
for (const verse of verses) {
  const html = renderVerse(verse, escapeHtml);
  const actual = (html.match(/class="verse-gloss"/gu) ?? []).length;
  if (actual !== verse.glosses.length) throw new Error(`Verse ${verse.number}: ${actual}/${verse.glosses.length} glosses rendered`);
  if (verse.wordsOfJesus?.length && !html.includes('class="words-of-jesus"')) throw new Error(`Verse ${verse.number}: Jesus speech did not render`);
}
writeFileSync(path.join(folder, 'chapter-6.js'), `const johnChapterSix = ${JSON.stringify(chapter, null, 2)};\n`);
writeFileSync(path.join(folder, 'Chapter 6 - AdigunBible draft.txt'), `John 6 — Working draft (verses 1–71)\nSource: local bible.zip, bible/John/Chapter 6.txt. In editorial review; not released.\n\n${verses.map((verse) => `${verse.number}. ${verse.text}`).join('\n')}\n`);
console.log(`Built John 6: ${verses.length} verses, ${verses.reduce((n, verse) => n + verse.glosses.length, 0)} hover glosses.`);
