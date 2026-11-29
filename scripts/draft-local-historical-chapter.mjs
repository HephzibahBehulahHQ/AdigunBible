import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const book = process.argv[2];
const chapter = Number(process.argv[3]);
const permitted = new Set(['2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra', 'Nehemiah', 'Esther']);
if (!permitted.has(book) || !Number.isInteger(chapter) || chapter < 1) {
  throw new Error('Usage: node scripts/draft-local-historical-chapter.mjs <book> <chapter>');
}
const { default: rows } = await import(pathToFileURL(resolve(book, `Chapter ${chapter} - Verse Data.mjs`)));
const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
function emoji(token) {
  if (/^(?:God|LORD|Adonai|Olúwa|HERR|Chineke)$/iu.test(token)) return '🙏';
  if (/(?:Naaman|Elisha|Elijah|messenger|servant|prophet|Naamani|Èlíṣà|Èlíjà)/iu.test(token)) return '🫶';
  if (/(?:wash|dip|clean|heal|flesh|skin|restor|refua|nitaher)/iu.test(token)) return '🕊️';
  if (/(?:seven|twice|again|first|second|third|seventh)/iu.test(token)) return '💯';
  if (/(?:Jordan|Yarden|water|river|omi)/iu.test(token)) return '🌍';
  if (/(?:love|heart|ọkàn|Herz|levav)/iu.test(token)) return '❤️';
  if (/(?:prayer|pray|hear|gbọ́|gbọ́|Höre|shma|eye|look)/iu.test(token)) return '👀';
  if (/(?:temple|house|bayit|ilé|Haus|altar|pẹpẹ|mizbach|holy|kodesh)/iu.test(token)) return '🕊️';
  if (/(?:sin|wrong|evil|enemy|war|burn|fire|ẹ̀ṣẹ̀|Böse|Feuer)/iu.test(token)) return '🔥';
  if (/(?:city|land|earth|sea|river|Jerusalem|Israel|Yisrael|ìlú|ilẹ̀|Stadt|Land|yam)/iu.test(token)) return '🌍';
  if (/(?:bless|promise|gold|talent|hundred|thousand|mọ́|segnet|Gold)/iu.test(token)) return '💯';
  if (/(?:people|family|son|daughter|brother|ẹbí|ọmọ|Volk|Sohn)/iu.test(token)) return '🫶';
  return '✨';
}
const decorate = (phrase) => phrase.replace(word, (token) => `${token}${emoji(token)}`);
const lines = rows.map(([text, ...entries], index) => {
  const switches = Object.fromEntries(entries.map(([language, phrase, meaning]) => [language, [phrase, meaning]]));
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
  }
  const rendered = text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
    const language = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
    if (!language) return decorate(part);
    if (!switches[language]) throw new Error(`Verse ${index + 1}: missing ${language} switch`);
    const [phrase, meaning] = switches[language];
    return `[[${language}|${decorate(phrase)}|${meaning}]]`;
  }).join('');
  return `${index + 1}|${rendered}`;
});
const output = join(book, `Chapter ${chapter} - Working Draft.md`);
writeFileSync(output,
  `# ${book} ${chapter} — local editorial draft\n\nSource: bible.zip/bible/${book}/Chapter ${chapter}.txt. ${rows.length} verses drafted; editorial and reader review pending; no release or merge.\n\n${lines.join('\n')}\n`);
console.log(`Drafted ${rows.length} verses`);
