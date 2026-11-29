import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = path.dirname(fileURLToPath(import.meta.url));
const chapter = Number(process.argv[2]);
const counts = { 62: 12, 63: 19, 64: 12, 65: 25, 66: 24 };
if (!counts[chapter]) throw new Error('Expected Isaiah chapter 62–66');
const input = readFileSync(path.join(folder, `Chapter ${chapter} - Tagged Draft.txt`), 'utf8');
const lines = input.split(/\r?\n/u).filter((line) => /^\d+\|/u.test(line));
const palette = ['❤️','🙏','✨','🔥','🫶','🌍','😭','👀','💯','🕊️'];
const emojiRules = [
  [/lord|god|spirit|holy|father|prayer|heaven|prophet|zion|jerusalem|olúwa|ọlọ́run|bàbá|gott|herr|heilig|adonia|יהוה|אֱלֹהִים|קָדוֹשׁ/iu, '🙏'],
  [/love|mercy|delight|rejoic|joy|peace|comfort|save|redeem|bless|hope|life|marry|bride|son|daughter|child|people|ìfẹ́|àánú|ayọ̀|frieden|liebe|leben|שָׁלוֹם|חַיִּים/iu, '❤️'],
  [/wrath|anger|fury|blood|vengeance|fire|sword|kill|die|death|enemy|sin|rebel|desolat|forsaken|shame|weep|cry|pain|afflict|burn|judg|ẹ̀ṣẹ̀|ìbínú|zorn|feuer|כַּעַס|אֵשׁ|חֵטְא/iu, '😭'],
  [/earth|world|land|city|nation|mountain|sea|river|gate|wall|road|hill|garden|vineyard|house|field|grain|wine|flock|sheep|horse|tree|èdá|ayé|ilẹ̀|òkè|meer|berg|land|עִיר|אֶרֶץ|הַר|יָם/iu, '🌍'],
  [/look|see|hear|tell|say|word|name|call|ask|speak|show|know|proclaim|witness|rí|gbọ́|sọ|sehen|hören|sagen|רָאָה|שָׁמַע|דָּבָר/iu, '👀'],
  [/all|every|many|much|more|one|two|three|first|last|never|again|forever|always|day|night|year|plenty|gbogbo|púpọ̀|alle|immer|כֹּל|יוֹם|לַיְלָה/iu, '💯'],
  [/hand|arm|give|bring|carry|gather|build|plant|lift|serve|work|prepare|make|come|go|walk|wait|stand|rise|return|gbé|fún|wá|lọ|bauen|geben|kommen|נָתַן|יָד|בָּא/iu, '🫶'],
  [/bright|light|glory|crown|king|throne|strength|power|shine|flame|righteous|justice|right|truth|new|radiant|wúrà|ìmọ́lẹ̀|glanz|licht|מֶלֶךְ|אוֹר|צֶדֶק/iu, '🔥'],
];
const mark = (text) => text.replace(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu,
  (word) => word + (emojiRules.find(([pattern]) => pattern.test(word))?.[1] ?? '✨'));
const verses = lines.map((line, index) => {
  const boundary = line.indexOf('|');
  const number = Number(line.slice(0, boundary));
  if (number !== index + 1) throw new Error(`Expected verse ${index + 1}, got ${number}`);
  const glosses = [];
  const plain = line.slice(boundary + 1).replace(/\{(pcm|yo|de|he|fr|ig|ha|jam|es|sw|pt|ar|hi|zh|tl|ko|ja|it|nl)\|([^|{}]+)\|([^{}]+)\}/gu,
    (_, lang, phrase, meaning) => { glosses.push([phrase, meaning, lang]); return phrase; });
  if (/[{}]/u.test(plain)) throw new Error(`Unparsed gloss in verse ${number}`);
  for (const lang of ['pcm','yo','de','he']) {
    const words = glosses.filter((g) => g[2] === lang).reduce((sum, g) => sum + g[0].split(/\s+/u).length, 0);
    if (words < 4) throw new Error(`Verse ${number}: ${lang} has ${words} switched words`);
  }
  const text = mark(plain);
  for (const word of text.matchAll(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu)) {
    if (!palette.some((emoji) => text.slice(word.index + word[0].length).startsWith(emoji))) throw new Error(`Verse ${number}: emoji missing after ${word[0]}`);
  }
  return { number, text, glosses };
});
if (verses.length !== counts[chapter]) throw new Error(`Isaiah ${chapter}: expected ${counts[chapter]} verses, got ${verses.length}`);
for (const lang of ['fr','ig','ha','jam']) {
  const uses = verses.flatMap((verse) => verse.glosses.filter((g) => g[2] === lang).map((g) => [verse.number, g[0].split(/\s+/u).length]));
  if (uses.length < 4 || new Set(uses.map((use) => use[0])).size < 4 || uses.reduce((sum, use) => sum + use[1], 0) < 4) throw new Error(`Isaiah ${chapter}: ${lang} needs four chapter switches across verses`);
}
const rotating = ['es','sw','pt','ar','hi','zh','tl','ko','ja','it','nl'].filter((lang) => verses.some((verse) => verse.glosses.some((g) => g[2] === lang)));
if (rotating.length < 2) throw new Error(`Isaiah ${chapter}: two rotating languages required`);
const renderSource = readFileSync(path.join(folder, '..', 'Matthew', 'render-verse.js'), 'utf8');
const renderVerse = new Function(`${renderSource}; return renderMatthewVerse;`)();
const escapeHtml = (value) => value.replace(/[&<>"']/gu, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
for (const verse of verses) {
  const rendered = renderVerse(verse, escapeHtml);
  if ((rendered.match(/class="verse-gloss"/gu) ?? []).length !== verse.glosses.length) throw new Error(`Verse ${verse.number}: hover gloss mismatch`);
}
const name = `Chapter ${chapter}`;
writeFileSync(path.join(folder, `${name} - AdigunBible local draft.txt`), verses.map((verse) => `${verse.number}. ${verse.text}`).join('\n') + '\n');
writeFileSync(path.join(folder, `${name} - Hover Glosses.json`), JSON.stringify(Object.fromEntries(verses.map((verse) => [verse.number, verse.glosses])), null, 2) + '\n');
writeFileSync(path.join(folder, `chapter-${chapter}.js`), `const isaiahChapter${chapter} = ${JSON.stringify({ book: 'Isaiah', chapter, inReview: true, publicationNotice: 'Local draft in editorial review; not yet released.', verses }, null, 2)};\n`);
console.log(`Built Isaiah ${chapter}: ${verses.length} verses, ${verses.reduce((sum, verse) => sum + verse.glosses.length, 0)} rendered hover glosses; ${rotating.join(', ')} rotating languages.`);
