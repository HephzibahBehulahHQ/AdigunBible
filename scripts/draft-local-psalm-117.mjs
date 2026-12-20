import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/(?:LORD|God|Olúwa|HERR|Adonai|Bwana)/iu.test(token)) return '🙏';
  if (/(?:mercy|kind|àánú|chesed|bonté|ebere|jinƙan|love)/iu.test(token)) return '❤️';
  if (/(?:truth|faith|treue|emet|vérité|eziokwu|gaskiya)/iu.test(token)) return '💯';
  if (/(?:nation|people|goyim|peuple|mba|jama|Völker|earth)/iu.test(token)) return '🌍';
  return '✨';
};
const decorate = (text) => text.replace(word, (token) => `${token}${emojiFor(token)}`);
const sw = (language, phrase, meaning) => `[[${language}|${decorate(phrase)}|${meaning}]]`;
const render = (pieces) => pieces.map((piece) => typeof piece === 'string' ? decorate(piece) : sw(...piece)).join('');

const verses = [
  render([
    `Fam, no nation sits this praise out: `,
    ['fr', 'toutes les nations', 'all nations'], `, `,
    ['ig', 'mba niile', 'all nations'], `, `,
    ['ha', "dukan al'ummai", 'all nations'], `, `,
    ['jam', 'all di nations', 'all the nations'], `—all of you, hear the call: `,
    ['pcm', 'make una praise di Lord', 'let everyone praise the LORD'], `! `,
    ['yo', 'ẹ yin Olúwa gbogbo yín', 'all of you praise the LORD'], `; `,
    ['de', 'Alle Völker lobt den HERRN', 'all nations praise the LORD'], `; `,
    ['he', 'Halelu et Adonai kol goyim', 'praise the LORD, all nations'], `. And every people too—`,
    ['fr', 'tous les peuples', 'all peoples'], `, `,
    ['ig', 'Ndị mmadụ niile', 'all people'], `, `,
    ['ha', "dukan jama'a", 'all people'], `, `,
    ['jam', 'All di people', 'all the people'], `, `,
    ['es', 'Todos los pueblos', 'all peoples'], `—lift your voices to the LORD.`,
  ]),
  render([
    ['he', 'Ki gavar aleinu chasdo veemet Adonai leolam', 'his mercy is strong toward us and the LORD’s truth is forever'], `—hear why the praise keeps rising. `,
    ['pcm', 'im mercy strong for us', 'his mercy is mighty toward us'], `; `,
    ['yo', 'àánú rẹ̀ pọ̀ sí wa', 'his mercy is great toward us'], `. His `,
    ['fr', 'Bonté', 'kindness'], ` reaches us with strength—`,
    ['ig', 'Ebere', 'mercy'], `, `,
    ['ha', 'Jinƙai', 'mercy'], `, `,
    ['jam', 'him mercy', 'his mercy'], `. That mercy did not brush past us; it came with strength. And his truth stays `,
    ['sw', 'milele', 'forever'], `: `,
    ['de', 'seine Treue bleibt für immer', 'his faithfulness lasts forever'], `; `,
    ['fr', 'Vérité', 'truth'], `, `,
    ['ig', 'Eziokwu', 'truth'], `, `,
    ['ha', 'gaskiya', 'truth'], `, `,
    ['jam', 'Him truth', 'his truth'], `. It does not expire. Praise the LORD!`,
  ]),
];

writeFileSync('Psalms/Chapter 117 - Working Draft.md',
  `# Psalm 117 — local editorial draft\n\nSource: saved local Chapter 117.txt. Editorial and visual review pending.\n\n${verses.map((text, index) => `${index + 1}|${text}`).join('\n')}\n`);
console.log(`Drafted Psalm 117: ${verses.length} verses`);
