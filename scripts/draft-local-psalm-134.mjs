import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emoji = (token) => /^(?:LORD|God|Adonai|Olúwa)$/iu.test(token) ? '🙏' :
  /(?:bless|praise|joy|hands|hand|worship|love)/iu.test(token) ? '🫶' :
  /(?:night|house|sanctuary|Zion|earth|heaven)/iu.test(token) ? '🌍' : '✨';
const paint = (text) => text.replace(word, (token) => `${token}${emoji(token)}`);
const entry = (lang, phrase, meaning) => ({ lang, phrase, meaning });
const rows = [
  {
    text: `Look, {{he}}: {{pcm}}! All {{yo}} who {{de}} in the LORD's house through the night, bless him. {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{es}}. For real, even the night watch is worship.`,
    switches: {
      he: entry('he', 'hinneh barakhu et Adonai', 'look, bless the LORD'),
      pcm: entry('pcm', 'all God servants praise am', 'all God’s servants praise him'),
      yo: entry('yo', 'àwọn ìránṣẹ́ Olúwa gbogbo', 'all the LORD’s servants'),
      de: entry('de', 'nachts im Haus stehen', 'stand in the house at night'),
      fr: entry('fr', 'serviteurs du Seigneur la nuit', 'servants of the LORD at night'),
      ig: entry('ig', 'ndị ohu Onyenweanyị n abalị', 'servants of the LORD at night'),
      ha: entry('ha', 'bayin Ubangiji suna tsaye da dare', 'the LORD’s servants stand at night'),
      jam: entry('jam', 'servants stand inna God house', 'servants stand in God’s house'),
      es: entry('es', 'bendigan al Señor de noche', 'bless the LORD at night'),
    },
  },
  {
    text: `{{he}}—{{pcm}} inside {{yo}}, {{de}} toward God. {{fr1}}; {{ig1}}. {{ha1}}; {{jam1}}. Then {{fr2}}, {{ig2}}, {{ha2}}, {{jam2}}: bless the LORD there. {{sw}}. Seriously, hands lifted in the holy place bless him.`,
    switches: {
      he: entry('he', 'seu yedeikhem kodesh uvarekhu et Adonai', 'lift your hands in the holy place and bless the LORD'),
      pcm: entry('pcm', 'raise una hands for worship', 'raise your hands in worship'),
      yo: entry('yo', 'ibi mímọ́ ti Olúwa', 'the LORD’s holy place'),
      de: entry('de', 'hebt eure Hände empor', 'lift up your hands'),
      fr1: entry('fr', 'levez les mains', 'raise your hands'),
      ig1: entry('ig', 'welie aka unu elu', 'lift your hands up'),
      ha1: entry('ha', 'ku daga hannuwanku sama', 'raise your hands up'),
      jam1: entry('jam', 'raise up unu hands', 'raise your hands'),
      fr2: entry('fr', 'dans le lieu saint', 'in the holy place'),
      ig2: entry('ig', 'n ebe nsọ Chineke', 'in God’s holy place'),
      ha2: entry('ha', 'a cikin wuri mai tsarki', 'in the holy place'),
      jam2: entry('jam', 'inna di holy place', 'in the holy place'),
      sw: entry('sw', 'mbarikini Bwana huko', 'bless the LORD there'),
    },
  },
  {
    text: `And now {{he}}: {{pcm}} from {{yo}}. {{de}} is the giver—he made heaven and earth. {{fr}}; {{ig}}; {{ha}}; {{jam}}. No cap, may the maker of all this bless you out of Zion.`,
    switches: {
      he: entry('he', 'yevarekhekha Adonai miTziyon oseh shamayim vaaretz', 'may the LORD bless you from Zion, maker of heaven and earth'),
      pcm: entry('pcm', 'make God bless you well', 'may God bless you richly'),
      yo: entry('yo', 'láti Síónì wá sí ọ', 'come to you from Zion'),
      de: entry('de', 'Schöpfer von Himmel und Erde', 'maker of heaven and earth'),
      fr: entry('fr', 'le créateur du ciel et de la terre', 'the maker of heaven and earth'),
      ig: entry('ig', 'onye kere eluigwe na ụwa', 'the one who made heaven and earth'),
      ha: entry('ha', 'wanda ya halicci sama da ƙasa', 'the one who created heaven and earth'),
      jam: entry('jam', 'God bless yuh from Zion', 'God blesses you from Zion'),
    },
  },
];
const output = rows.map(({ text, switches }, index) => `${index + 1}|${text.split(/(\{\{[a-z]+\d?\}\})/gu).map((part) => {
  const key = /^\{\{([a-z]+\d?)\}\}$/u.exec(part)?.[1];
  if (!key) return paint(part);
  const item = switches[key];
  if (!item) throw new Error(`Psalm 134:${index + 1} missing ${key}`);
  return `[[${item.lang}|${paint(item.phrase)}|${item.meaning}]]`;
}).join('')}`);
writeFileSync('Psalms/Chapter 134 - Working Draft.md',
  `# Psalm 134 — local editorial draft\n\nSource: saved local Chapter 134.txt. Editorial review in progress; visual review pending. Bracketed switches compile into hover glosses.\n\n${output.join('\n')}\n`);
console.log(`Drafted Psalm 134: ${output.length} verses`);
