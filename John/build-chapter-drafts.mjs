import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = path.dirname(fileURLToPath(import.meta.url));
const chapterNumber = Number(process.argv[2]);
const expectedCounts = { 7: 53, 8: 59, 9: 41, 10: 42, 11: 57, 12: 50, 13: 38 };
if (!expectedCounts[chapterNumber]) throw new Error('Expected John chapter 7–13');
const input = readFileSync(path.join(folder, `Chapter ${chapterNumber} - Tagged Draft.txt`), 'utf8');
const rows = input.split(/\r?\n/u).filter((line) => /^\d+\|/u.test(line));
const palette = ['❤️','🙏','✨','🔥','🫶','🌍','😭','👀','💯','🕊️'];
const emojiRules = [
  [/jesus|christ|lord|father|god|spirit|heaven|temple|prayer|rabbi|moses|prophet|sabbath|jesu|ọlọ́run|bàbá|vater|gott|himmel|moses|יֵשׁוּעַ|אֱלֹהִים|אָב|שָׁמַיִם/iu, '🙏'],
  [/life|live|believ|faith|trust|love|heal|whole|water|drink|bread|eat|friend|child|son|daughter|give|share|save|ndụ|ìyè|gbàgbọ́|leben|glaub|חַיִּים|לֶחֶם|אֱמוּנָה/iu, '🫶'],
  [/dead|die|death|betray|afraid|fear|hungry|thirst|kill|suffer|sin|evil|curse|deceiv|hate|murmur|grumbl|arrest|ẹ̀rù|kú|ẹ̀ṣẹ̀|angst|tod|מוות|מֵת|פַּחַד/iu, '😭'],
  [/sea|mountain|land|town|city|world|people|crowd|boat|galilee|judea|jerusalem|bethlehem|house|feast|tent|road|earth|òkun|omi|ìlú|ẹ̀dá|meer|boot|welt|יָם|עוֹלָם|עִיר/iu, '🌍'],
  [/see|look|watch|saw|know|ask|say|tell|hear|speak|word|sign|show|find|learn|seek|notice|mọ̀|sọ|rí|hören|sehen|sagen|fragen|wissen|רָאָה|דָּבָר|שָׁמַע/iu, '👀'],
  [/all|every|many|much|more|plenty|one|two|three|first|last|never|again|always|time|day|night|year|gbogbo|púpọ̀|alle|immer|כֹּל|יוֹם/iu, '💯'],
  [/hand|arm|come|go|walk|follow|carry|stand|rise|sit|work|make|do|move|send|draw|bring|gbé|fún|wá|lọ|kommen|geben|gehen|קָרַב|נָתַן|בָּא/iu, '🫶'],
  [/king|power|miracle|raise|ascend|seal|light|true|glory|strong|fire|judg|righteous|truth|bright|díde|kraft|könig|aufersteh|מֶלֶךְ|קוּם|אוֹר/iu, '🔥'],
];
const mark = (value) => value.replace(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu,
  (word) => word + (emojiRules.find(([pattern]) => pattern.test(word))?.[1] ?? '✨'));
const verses = rows.map((row, index) => {
  const boundary = row.indexOf('|');
  const number = Number(row.slice(0, boundary));
  if (number !== index + 1) throw new Error(`Expected verse ${index + 1}, got ${number}`);
  const glosses = [];
  let plain = row.slice(boundary + 1).replace(/\{(pcm|yo|de|he|fr|ig|ha|jam|es|sw|pt|ar|hi|zh|tl|ko|ja|it|nl)\|([^|{}]+)\|([^{}]+)\}/gu,
    (_, lang, phrase, meaning) => { glosses.push([phrase, meaning, lang]); return phrase; });
  if (/[{}]/u.test(plain)) throw new Error(`Unparsed annotation in verse ${number}`);
  const speeches = [];
  plain = plain.replace(/\[\[([^\]]+)\]\]/gu, (_, speech) => { speeches.push(speech); return `“${speech}”`; });
  const text = mark(plain);
  const wordsOfJesus = speeches.map((speech) => {
    const marked = mark(speech);
    const start = text.indexOf(marked);
    if (start < 0) throw new Error(`Verse ${number}: speech not found`);
    return [start, start + marked.length];
  });
  for (const lang of ['pcm','yo','de','he']) {
    const words = glosses.filter((g) => g[2] === lang).reduce((sum, g) => sum + g[0].split(/\s+/u).length, 0);
    if (words < 4) throw new Error(`Verse ${number}: ${lang} has ${words} switched words`);
  }
  for (const word of text.matchAll(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu)) {
    if (!palette.some((emoji) => text.slice(word.index + word[0].length).startsWith(emoji))) throw new Error(`Verse ${number}: emoji missing after ${word[0]}`);
  }
  return { number, text, glosses, ...(wordsOfJesus.length ? { wordsOfJesus } : {}) };
});
if (verses.length !== expectedCounts[chapterNumber]) throw new Error(`Expected ${expectedCounts[chapterNumber]} verses, got ${verses.length}`);
for (const lang of ['fr','ig','ha','jam']) {
  const used = verses.filter((verse) => verse.glosses.some((g) => g[2] === lang));
  if (used.length < 4) throw new Error(`${lang}: needs switches across four verses`);
}
const rotating = ['es','sw','pt','ar','hi','zh','tl','ko','ja','it','nl'].filter((lang) => verses.some((verse) => verse.glosses.some((g) => g[2] === lang)));
if (rotating.length < 2) throw new Error('Two rotating languages required');
const renderSource = readFileSync(path.join(folder, '..', 'Matthew', 'render-verse.js'), 'utf8');
const renderVerse = new Function(`${renderSource}; return renderMatthewVerse;`)();
const escapeHtml = (value) => value.replace(/[&<>"']/gu, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
for (const verse of verses) {
  const html = renderVerse(verse, escapeHtml);
  if ((html.match(/class="verse-gloss"/gu) ?? []).length !== verse.glosses.length) throw new Error(`Verse ${verse.number}: ${verse.glosses.length} glosses did not all render`);
  if (verse.wordsOfJesus?.length && !html.includes('class="words-of-jesus"')) throw new Error(`Verse ${verse.number}: speech did not render`);
}
const chapter = { book: 'John', chapter: chapterNumber, title: `John ${chapterNumber} local draft`, inReview: true, publicationNotice: 'Local draft in editorial review; not yet released.', verses };
writeFileSync(path.join(folder, `chapter-${chapterNumber}.js`), `const johnChapter${chapterNumber} = ${JSON.stringify(chapter, null, 2)};\n`);
writeFileSync(path.join(folder, `Chapter ${chapterNumber} - AdigunBible draft.txt`), `John ${chapterNumber} — Working draft (${verses.length} verses)\nSource: local bible.zip, bible/John/Chapter ${chapterNumber}.txt. In editorial review; not released.\n\n${verses.map((verse) => `${verse.number}. ${verse.text}`).join('\n')}\n`);
console.log(`Built John ${chapterNumber}: ${verses.length} verses, ${verses.reduce((sum, verse) => sum + verse.glosses.length, 0)} rendered hover glosses; ${rotating.join(', ')} rotating languages.`);
