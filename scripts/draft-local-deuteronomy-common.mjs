import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/^(?:LORD|God|Adonai|Olúwa|HERR|Elohekha|Chineke|Bwana)$/iu.test(token)) return '🙏';
  if (/(?:priest|Levite|altar|sacrific|offering|rúbọ|Opfer|hakohanim|torah)/iu.test(token)) return '🕊️';
  if (/(?:judge|justice|verdict|witness|law|command|òdodo|Gerechtigkeit|Richter|mishpat|edim)/iu.test(token)) return '💯';
  if (/(?:heart|love|obi|levav|ọkàn)/iu.test(token)) return '❤️';
  if (/(?:land|Egypt|Masar|Ejibiti|Ägypten|mitzray|year|day|kingdom)/iu.test(token)) return '🌍';
  if (/(?:give|gift|help|fún|Nye|Gabe|bless|Segen|ngọzi)/iu.test(token)) return '🫶';
  if (/(?:death|die|kill|stone|evil|wicked|bribe|sin|fear|hates|abomination)/iu.test(token)) return '🔥';
  if (/(?:hear|listen|watch|eyes|observe|Shamor|Rántí|Denk|tuna|yishmeu)/iu.test(token)) return '👀';
  return '✨';
};
const decorate = (text) => text.replace(word, (token) => `${token}${emojiFor(token)}`);

export function saveDeuteronomyDraft(chapter, rows) {
  const lines = rows.map(({ text, sw }, index) => {
    const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
    for (const language of ['pcm', 'yo', 'de', 'he']) {
      if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
    }
    return `${index + 1}|${text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
      const name = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
      if (!name) return decorate(part);
      if (!switches[name]) throw new Error(`Verse ${index + 1}: missing ${name} switch`);
      const [, phrase, meaning] = switches[name];
      return `[[${name}|${decorate(phrase)}|${meaning}]]`;
    }).join('')}`;
  });
  writeFileSync(`Deuteronomy/Chapter ${chapter} - Working Draft.md`,
    `# Deuteronomy ${chapter} — local editorial draft\n\nSource: bible.zip, bible/Deuteronomy/Chapter ${chapter}.txt. Editorial and visual review pending.\n\n${lines.join('\n')}\n`);
  console.log(`Drafted ${lines.length} verses`);
}
