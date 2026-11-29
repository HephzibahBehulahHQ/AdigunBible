import { writeFileSync } from 'node:fs';

const paletteWord = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/^(?:LORD|God|Olúwa|HERR|Adonai)$/iu.test(token)) return '🙏';
  if (/(?:death|dying|grave|Sheol|hell|sorrow|grief|tear|weep|mour|ikú|ibojì)/iu.test(token)) return '😭';
  if (/(?:fire|flame|smoke|coal|thunder|lightning|war|battle|arrow|bow|sword|iná|Feuer)/iu.test(token)) return '🔥';
  if (/(?:rock|fortress|shield|refuge|shelter|deliver|rescue|save|salvation|ààbò|Rettung)/iu.test(token)) return '🕊️';
  if (/(?:wicked|sin|bad|ungodly|búburú|reshaim|Sünder|mmehie|mugaye|wrath|anger|Zorn)/iu.test(token)) return '🔥';
  if (/(?:bless|happy|delight|joy|love|heart|cheftzo|dídùn)/iu.test(token)) return '❤️';
  if (/(?:way|path|road|route|walk|stand|feet|chair|Weg|derekh|ọ̀nà|eretz|earth|nations|goyim)/iu.test(token)) return '🌍';
  if (/(?:tree|root|stream|water|fruit|leaf|wind|chaff|Baum|Wasser|Spreu|igi|odò|mayim|ruach|heaven|Himmel)/iu.test(token)) return '🕊️';
  if (/(?:law|teach|word|meditat|think|night|day|listen|known|know|kennt|mọ|wise|wisdom)/iu.test(token)) return '👀';
  if (/(?:judge|judgment|Gericht|ìdájọ́|bamishpat|shari|king|König|ọba)/iu.test(token)) return '💯';
  if (/(?:perish|ruin|dry|blow|sweep|pụọ|itaangamia|break|smash|shatter)/iu.test(token)) return '😭';
  return '✨';
};
const decorate = (value) => value.replace(paletteWord, (token) => `${token}${emojiFor(token)}`);
const marker = ([language, phrase, meaning]) => `[[${language}|${decorate(phrase)}|${meaning}]]`;

export function writePsalmsDraft(chapter, rows, sourceNote) {
  const lines = rows.map(({ text, sw }, index) => {
    const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
    for (const language of ['pcm', 'yo', 'de', 'he']) {
      if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Psalm ${chapter}:${index + 1} missing ${language}`);
    }
    return `${index + 1}|${text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
      const language = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
      if (!language) return decorate(part);
      if (!switches[language]) throw new Error(`Psalm ${chapter}:${index + 1} missing ${language}`);
      return marker(switches[language]);
    }).join('')}`;
  });
  writeFileSync(`Psalms/Chapter ${chapter} - Working Draft.md`,
    `# Psalm ${chapter} — local editorial draft\n\nSource: ${sourceNote}. Editorial review in progress; visual review pending. Bracketed switches compile into hover glosses.\n\n${lines.join('\n')}\n`);
  console.log(`Drafted Psalm ${chapter}: ${lines.length} verses`);
}
