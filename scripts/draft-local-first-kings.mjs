import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chapter = Number(process.argv[2]);
if (!Number.isInteger(chapter) || chapter < 9 || chapter > 22) {
  throw new Error('Usage: node scripts/draft-local-first-kings.mjs <chapter 9–22>');
}
const { default: rows } = await import(pathToFileURL(resolve(`1 Kings/Chapter ${chapter} - Verse Data.mjs`)));
const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const palette = new Set(['❤️', '🙏', '✨', '🔥', '🫶', '🌍', '😭', '👀', '💯', '🕊️']);
function emoji(token) {
  if (/^(?:God|LORD|Adonai|Olúwa|HERR|Chineke)$/iu.test(token)) return '🙏';
  if (/(?:love|heart|ọkàn|Herz|levav)/iu.test(token)) return '❤️';
  if (/(?:prayer|pray|hear|gbọ́|gbọ́|Höre|shma|hear|eye|look)/iu.test(token)) return '👀';
  if (/(?:temple|house|bayit|ilé|Haus|altar|pẹpẹ|mizbach|holy|kodesh)/iu.test(token)) return '🕊️';
  if (/(?:sin|wrong|evil|enemy|war|burn|fire|ẹ̀ṣẹ̀|Böse|Feuer|oye[vb])/iu.test(token)) return '🔥';
  if (/(?:city|land|earth|sea|river|Jerusalem|Israel|Yisrael|ìlú|ilẹ̀|Stadt|Land|yam)/iu.test(token)) return '🌍';
  if (/(?:bless|promise|gold|talent|hundred|thousand|mọ́|segnet|Gold)/iu.test(token)) return '💯';
  if (/(?:people|family|son|daughter|brother|ẹbí|ọmọ|Volk|Sohn)/iu.test(token)) return '🫶';
  return '✨';
}
const decorate = (phrase) => phrase.replace(word, (token) => `${token}${palette.has(emoji(token)) ? emoji(token) : '✨'}`);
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
writeFileSync(`1 Kings/Chapter ${chapter} - Working Draft.md`,
  `# 1 Kings ${chapter} — local editorial draft\n\nSource: bible.zip/bible/1 Kings/Chapter ${chapter}.txt. ${rows.length} verses drafted; editorial and reader review pending; no release or merge.\n\n${lines.join('\n')}\n`);
console.log(`Drafted ${rows.length} verses`);
