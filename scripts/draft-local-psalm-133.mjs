import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emoji = (token) => /^(?:LORD|God|Adonai|Olúwa)$/iu.test(token) ? '🙏' :
  /(?:brother|unity|together|good|pleasant|bless|love|family|life)/iu.test(token) ? '❤️' :
  /(?:oil|ointment|dew|water|mountain|Hermon|Zion|Aaron)/iu.test(token) ? '🕊️' : '✨';
const paint = (text) => text.replace(word, (token) => `${token}${emoji(token)}`);
const entry = (lang, phrase, meaning) => ({ lang, phrase, meaning });
const rows = [
  {
    text: `Look, {{he}}: {{pcm}}. {{yo}} feels {{de}}—family living together with one heart. {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{es}}. For real, this is good and deeply pleasant.`,
    switches: {
      he: entry('he', 'hinneh mah tov umah naim', 'look, how good and how pleasant'),
      pcm: entry('pcm', 'brothers dey live as one', 'brothers live as one'),
      yo: entry('yo', 'àwọn ará ń gbé pọ̀', 'brothers live together'),
      de: entry('de', 'gut und richtig schön', 'good and truly lovely'),
      fr: entry('fr', 'des frères vivent unis', 'brothers live united'),
      ig: entry('ig', 'ụmụnne na ebikọ n otu', 'siblings dwell together as one'),
      ha: entry('ha', 'yan uwa suna zaune tare', 'siblings dwell together'),
      jam: entry('jam', 'brethren live good together', 'brothers live well together'),
      es: entry('es', 'qué agradable es la unidad', 'how pleasant unity is'),
    },
  },
  {
    text: `{{he}}: {{pcm}} from {{yo}}; {{de}} slips down Aaron's beard. {{fr1}} and {{ig1}}—the precious oil keeps moving. {{ha1}}; {{jam1}}. Then {{fr2}}, {{ig2}}, {{ha2}}, {{jam2}}: it reaches the edge of his garments. {{sw}}.`,
    switches: {
      he: entry('he', 'kashemen hatov al harosh', 'like fine oil upon the head'),
      pcm: entry('pcm', 'fine oil dey flow down', 'precious oil flows down'),
      yo: entry('yo', 'orí Árónì tí a fòróró', 'Aaron’s anointed head'),
      de: entry('de', 'über Aarons Bart hinab', 'down over Aaron’s beard'),
      fr1: entry('fr', 'huile précieuse sur la tête', 'precious oil upon the head'),
      ig1: entry('ig', 'mmanụ dị oké ọnụ ahịa', 'oil of great value'),
      ha1: entry('ha', 'mai yana gangarowa gemu', 'oil flows down the beard'),
      jam1: entry('jam', 'oil run down Aaron beard', 'oil runs down Aaron’s beard'),
      fr2: entry('fr', 'jusqu au bord du vêtement', 'to the edge of the garment'),
      ig2: entry('ig', 'ruo n ọnụ uwe ya', 'to the edge of his garment'),
      ha2: entry('ha', 'har zuwa gefen tufafinsa', 'as far as the edge of his garments'),
      jam2: entry('jam', 'reach di hem a im clothes', 'reach the hem of his clothes'),
      sw: entry('sw', 'mpaka pindo la vazi lake', 'as far as the hem of his garment'),
    },
  },
  {
    text: `And {{he}}—{{pcm}} over {{yo}}. {{de}} is the other picture: Hermon's dew and dew on Zion's mountains. There {{fr}}, {{ig}}, {{ha}}, {{jam}}. No cap, the LORD commands the blessing there: life forever.`,
    switches: {
      he: entry('he', 'ketal Chermon sheyored al harerei Tziyon', 'like Hermon’s dew descending on Zion’s mountains'),
      pcm: entry('pcm', 'dew dey settle for Zion', 'dew settles upon Zion'),
      yo: entry('yo', 'àwọn òkè Síónì náà', 'the mountains of Zion too'),
      de: entry('de', 'wie Tau vom Hermon', 'like dew from Hermon'),
      fr: entry('fr', 'le Seigneur ordonne la bénédiction', 'the LORD commands the blessing'),
      ig: entry('ig', 'Onyenweanyị nyere iwu ngọzi', 'the LORD ordered a blessing'),
      ha: entry('ha', 'Ubangiji ya umarci albarka', 'the LORD commanded a blessing'),
      jam: entry('jam', 'God command life forever', 'God commands life forever'),
    },
  },
];
const output = rows.map(({ text, switches }, index) => `${index + 1}|${text.split(/(\{\{[a-z]+\d?\}\})/gu).map((part) => {
  const key = /^\{\{([a-z]+\d?)\}\}$/u.exec(part)?.[1];
  if (!key) return paint(part);
  const item = switches[key];
  if (!item) throw new Error(`Psalm 133:${index + 1} missing ${key}`);
  return `[[${item.lang}|${paint(item.phrase)}|${item.meaning}]]`;
}).join('')}`);
writeFileSync('Psalms/Chapter 133 - Working Draft.md',
  `# Psalm 133 — local editorial draft\n\nSource: saved local Chapter 133.txt. Editorial review in progress; visual review pending. Bracketed switches compile into hover glosses.\n\n${output.join('\n')}\n`);
console.log(`Drafted Psalm 133: ${output.length} verses`);
