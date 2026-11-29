import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emoji = (token) => /^(?:LORD|God|Adonai|Olúwa)$/iu.test(token) ? '🙏' :
  /(?:heart|soul|child|mother|love|hope|obi|zuciya)/iu.test(token) ? '❤️' :
  /(?:eye|look|see|word|know|anya|idan)/iu.test(token) ? '👀' :
  /(?:high|proud|lofty|haughty|mpako|stolz)/iu.test(token) ? '🔥' : '✨';
const paint = (text) => text.replace(word, (token) => `${token}${emoji(token)}`);
const entry = (lang, phrase, meaning) => ({ lang, phrase, meaning });
const rows = [
  {
    text: `LORD, {{he}}, {{pcm}}. {{fr1}} and {{yo}}; {{ig1}} keeps {{de}} away. {{ha1}}, {{jam1}}—my eyes don't climb above people. {{fr2}}; {{ig2}}. {{ha2}} and {{jam2}}: I don't chase the giant matters or reach into things beyond me. {{es}}.`,
    switches: {
      he: entry('he', 'lo gava libi Adonai', 'my heart is not proud, LORD'),
      pcm: entry('pcm', 'my heart no dey proud', 'my heart is not proud'),
      fr1: entry('fr', 'mon coeur reste humble', 'my heart remains humble'),
      yo: entry('yo', 'ojú mi kò gbéraga', 'my eyes are not haughty'),
      ig1: entry('ig', 'obi m adịghị mpako', 'my heart is not proud'),
      de: entry('de', 'mein Blick bleibt unten', 'my gaze stays low'),
      ha1: entry('ha', 'zuciyata ba ta da girman kai', 'my heart has no pride'),
      jam1: entry('jam', 'mi eye nah look high', 'my eyes do not look loftily'),
      fr2: entry('fr', 'je ne poursuis pas les grandeurs', 'I do not pursue great things'),
      ig2: entry('ig', 'anaghị m achọ ihe karịrị m', 'I do not seek what exceeds me'),
      ha2: entry('ha', 'ba na shiga manyan al amura', 'I do not enter great matters'),
      jam2: entry('jam', 'mi nah chase big tings', 'I do not chase great things'),
      es: entry('es', 'cosas demasiado altas para mí', 'matters too high for me'),
    },
  },
  {
    text: `For real, {{he}}: {{pcm}} and {{de}}. {{yo}} rests near {{fr}}, like a child already weaned beside its mother. {{ig}}; {{ha}}; {{jam}}. {{sw}}—my soul stays that quiet.`,
    switches: {
      he: entry('he', 'im lo shiviti vedomamti nafshi', 'surely I have calmed and quieted my soul'),
      pcm: entry('pcm', 'I calm my own soul', 'I have calmed my own soul'),
      de: entry('de', 'meine Seele ist still', 'my soul is quiet'),
      yo: entry('yo', 'ọmọ tí a já lẹ́nu ọmú', 'a child who has been weaned'),
      fr: entry('fr', 'auprès de sa mère', 'beside its mother'),
      ig: entry('ig', 'mkpụrụ obi m dị jụụ', 'my soul is quiet'),
      ha: entry('ha', 'rainina ta yi shiru', 'my soul has grown quiet'),
      jam: entry('jam', 'mi soul settle down quiet', 'my soul has settled quietly'),
      sw: entry('sw', 'mtoto aliyeachishwa kunyonya', 'a child who has been weaned'),
    },
  },
  {
    text: `Israel, {{he}}; {{pcm}} in {{yo}}. {{de}}—from right now through all the days ahead. {{fr}}; {{ig}}; {{ha}}; {{jam}}. No cap, that hope has no end.`,
    switches: {
      he: entry('he', 'yachel Yisrael el Adonai', 'let Israel hope in the LORD'),
      pcm: entry('pcm', 'make Israel hope for God', 'let Israel hope in God'),
      yo: entry('yo', 'Olúwa láti ìsinsìnyí lọ', 'the LORD from now on'),
      de: entry('de', 'von nun an für immer', 'from now on forever'),
      fr: entry('fr', 'dès maintenant et toujours', 'from now and forever'),
      ig: entry('ig', 'site ugbu a ruo mgbe ebighị ebi', 'from now until forever'),
      ha: entry('ha', 'daga yanzu har abada', 'from now forever'),
      jam: entry('jam', 'from now till forever', 'from now until forever'),
    },
  },
];
const output = rows.map(({ text, switches }, index) => `${index + 1}|${text.split(/(\{\{[a-z]+\d?\}\})/gu).map((part) => {
  const key = /^\{\{([a-z]+\d?)\}\}$/u.exec(part)?.[1];
  if (!key) return paint(part);
  const item = switches[key];
  if (!item) throw new Error(`Psalm 131:${index + 1} missing ${key}`);
  return `[[${item.lang}|${paint(item.phrase)}|${item.meaning}]]`;
}).join('')}`);
writeFileSync('Psalms/Chapter 131 - Working Draft.md',
  `# Psalm 131 — local editorial draft\n\nSource: saved local Chapter 131.txt. Editorial review in progress; visual review pending. Bracketed switches compile into hover glosses.\n\n${output.join('\n')}\n`);
console.log(`Drafted Psalm 131: ${output.length} verses`);
