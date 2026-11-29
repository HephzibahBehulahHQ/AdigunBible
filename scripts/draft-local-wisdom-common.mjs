import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/(?:God|Lord|Creator|Ẹlẹ́dàá|Ọlọ́run|Gott|Elohim|boreekha|haElohim)/iu.test(token)) return '🙏';
  if (/(?:heart|love|ọkàn|Herz|lev|obi)/iu.test(token)) return '❤️';
  if (/(?:death|die|grave|mourn|dust|ẹkún|ikú|Tod|heafar)/iu.test(token)) return '😭';
  if (/(?:judg|evil|sin|fear|command|obed|ìbẹ̀rù|Befehl|Gericht|mitzvot)/iu.test(token)) return '🔥';
  if (/(?:sun|moon|star|earth|rain|cloud|garden|fruit|oòrùn|òṣùpá|Erde|Sonne|haaretz)/iu.test(token)) return '🌍';
  if (/(?:spirit|life|breath|hope|ruach|ẹ̀mí|Geist)/iu.test(token)) return '🕊️';
  if (/(?:see|look|eye|hear|listen|teach|wisdom|knowledge|ojú|gbọ́|Höre|Weisheit)/iu.test(token)) return '👀';
  if (/(?:gold|silver|wine|wealth|wúrà|fàdákà|Gold|Silber)/iu.test(token)) return '💯';
  return '✨';
};
const decorate = (value) => value.replace(word, (token) => `${token}${emojiFor(token)}`);

export function writeWisdomDraft(book, chapter, rows) {
  const lines = rows.map(({ text, sw }, index) => {
    const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
    for (const language of ['pcm', 'yo', 'de', 'he']) {
      if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
    }
    return `${index + 1}|${text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
      const language = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
      if (!language) return decorate(part);
      if (!switches[language]) throw new Error(`Verse ${index + 1}: missing ${language} switch`);
      const [code, phrase, meaning] = switches[language];
      return `[[${code}|${decorate(phrase)}|${meaning}]]`;
    }).join('')}`;
  });
  const path = `${book}/Chapter ${chapter} - Working Draft.md`;
  writeFileSync(path, `# ${book} ${chapter} — local editorial draft\n\nSource: saved bible.zip chapter. Editorial and reader visual review pending.\n\n${lines.join('\n')}\n`);
  console.log(`Drafted ${lines.length} verses in ${path}`);
}
