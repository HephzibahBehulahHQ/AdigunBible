import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/(?:love|beloved|heart|kiss|embrace|ìfẹ́|ọkàn|Geliebt|Liebe|ahavah|dodi|ƙauna|luv|hụrụ)/iu.test(token)) return '❤️';
  if (/(?:mother|sister|brother|family|mama|ìyá|arábìnrin|Schwester|Mutter|imi|nne|sista)/iu.test(token)) return '🫶';
  if (/(?:fire|flame|spark|jealous|death|grave|iná|ikú|Feuer|Tod)/iu.test(token)) return '🔥';
  if (/(?:water|flood|river|garden|vineyard|mountain|wilderness|desert|omi|ọgbà|Weinberg|hamidbar|bustani|palm|grape)/iu.test(token)) return '🌍';
  if (/(?:voice|hear|listen|eyes|see|look|ojú|gbọ́|Stimme|hören|lekolekh)/iu.test(token)) return '👀';
  if (/(?:silver|thousand|two|hundred|fruit|wine|pomegranate|fàdákà|Silber|yayin)/iu.test(token)) return '💯';
  if (/(?:seal|peace|favor|favour|free|shalom|èdìdì)/iu.test(token)) return '🕊️';
  if (/(?:shame|scorn|despise|weep|tìjú|Schande)/iu.test(token)) return '😭';
  return '✨';
};
const decorate = (value) => value.replace(word, (token) => `${token}${emojiFor(token)}`);

export function writeSongDraft(chapter, rows) {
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
  const path = `Song of Solomon/Chapter ${chapter} - Working Draft.md`;
  writeFileSync(path, `# Song of Solomon ${chapter} — local editorial draft\n\nSource: saved bible.zip chapter. Editorial and reader visual review pending.\n\n${lines.join('\n')}\n`);
  console.log(`Drafted ${lines.length} verses in ${path}`);
}
