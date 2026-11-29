import { writeFileSync } from 'node:fs';

// Song 8 uses the saved ZIP chapter for meaning; this is original AdigunBible prose.
const rows = [
  {
    text: `If only {{he}}—a brother nursed at my mother's breast! Then {{pcm}} in the street; {{yo}}, {{de}}. For real, nobody would side-eye me. {{fr}}.`,
    sw: [
      ['pcm', 'I for kiss you outside', 'I could kiss you outside'],
      ['yo', 'kò sí ẹni tó ń fi mí ṣe ẹlẹ́yà', 'no one would mock me'],
      ['de', 'ohne Schande vor allen Leuten', 'without shame before everyone'],
      ['he', 'Mi yitenkha keach li', 'if only you were like a brother to me'],
      ['fr', 'sans honte devant tout le monde', 'without shame before everyone'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}—into my mother's house, {{de}}. Then {{he}}: spiced wine and my pomegranate juice for you. For real, every sip an invitation. {{ig}}.`,
    sw: [
      ['pcm', 'I go lead you home', 'I would lead you home'],
      ['yo', 'sínú ilé ìyá mi', 'into my mother’s house'],
      ['de', 'wo sie mich unterrichtet', 'where she teaches me'],
      ['he', 'Ashkekha yayin harekach measis rimoni', 'I would give you spiced wine and pomegranate juice'],
      ['ig', 'Aga m ebuga gị n’ụlọ nne m', 'I would bring you to my mother’s house'],
    ],
  },
  {
    text: `{{pcm}}; {{yo}} beneath my head, while his right arm wraps me close. {{he}}—{{de}}. Hold up, that embrace says everything. {{ha}}.`,
    sw: [
      ['pcm', 'En left hand dey under my head', 'his left hand is beneath my head'],
      ['yo', 'Ọwọ́ òsì rẹ̀ wà lábẹ́ orí mi', 'his left hand is beneath my head'],
      ['de', 'Seine Linke liegt unter meinem Kopf', 'his left hand lies beneath my head'],
      ['he', 'Semolo tachat roshi vimino techabkeni', 'his left hand is under my head and his right embraces me'],
      ['ha', 'Hannunsa na dama ya rungume ni', 'his right hand embraces me'],
    ],
  },
  {
    text: `Daughters of Jerusalem, {{he}}: {{pcm}}. {{yo}}; {{de}}. Let love choose its own moment, no cap; do not shake it awake early. {{jam}}.`,
    sw: [
      ['pcm', 'Make una no wake love till e ready', 'do not awaken love until it is ready'],
      ['yo', 'Ẹ má jí ìfẹ́ títí yóò fi fẹ́', 'do not awaken love until it wishes'],
      ['de', 'Weckt die Liebe erst wenn sie will', 'awaken love only when it wishes'],
      ['he', 'Hishbati etkhem benot Yerushalayim mah tairu et haahavah', 'I adjure the daughters of Jerusalem not to rouse love'],
      ['jam', 'Nuh wake up luv till it ready', 'do not awaken love until it is ready'],
    ],
  },
  {
    text: `Wait a minute—{{he}}? {{pcm}} out of the wilderness, leaning close. {{yo}}; {{de}}. Under that apple tree I woke you, right where your mother gave birth to you. {{fr}}.`,
    sw: [
      ['pcm', 'Who be dis wey dey come', 'who is this coming'],
      ['yo', 'Lábẹ́ igi ápù ni mo jí ọ', 'under the apple tree I woke you'],
      ['de', 'dort gebar dich deine Mutter', 'there your mother gave birth to you'],
      ['he', 'Mi zot olah min hamidbar mitrapeket al dodah', 'who comes from the wilderness leaning on her beloved'],
      ['fr', 'elle s’appuie sur son bien-aimé', 'she leans on her beloved'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}—on your heart and arm, {{de}}. {{he}}. Love is fierce as death, jealousy unyielding as the grave, and its sparks blaze like roaring fire. For real, {{ig}}; this flame is intense.`,
    sw: [
      ['pcm', 'Put me like seal for your heart', 'place me like a seal upon your heart'],
      ['yo', 'Gbé mi bí èdìdì sórí ọkàn rẹ', 'place me like a seal on your heart'],
      ['de', 'Trag mich wie ein Siegel am Herzen', 'carry me like a seal on your heart'],
      ['he', 'Simeni kachotam al libekha al zeroekha', 'place me like a seal on your heart and arm'],
      ['ig', 'Ịhụnanya siri ike dịka ọnwụ', 'love is strong as death'],
    ],
  },
  {
    text: `Many waters? {{pcm}}. {{yo}}; even floods cannot drown love. {{de}}? People would scorn the deal, {{he}}. No cap, {{ha}}; love is beyond a price tag.`,
    sw: [
      ['pcm', 'Plenty water no fit quench love', 'many waters cannot quench love'],
      ['yo', 'ìṣàn omi kò lè rì í', 'floods cannot drown it'],
      ['de', 'alle Schätze des Hauses für Liebe', 'all the house’s treasures for love'],
      ['he', 'Boz yavuzu lo bo', 'they would utterly scorn him for it'],
      ['ha', 'Ruwa mai yawa ba ya kashe ƙauna', 'many waters do not extinguish love'],
    ],
  },
  {
    text: `{{he}}—our little sister; {{pcm}}. When suitors come to speak, {{yo}}? {{de}}? Hold up, what will we do for her? Her future matters. {{jam}}.`,
    sw: [
      ['pcm', 'Our small sister never grow breast yet', 'our little sister has not developed breasts yet'],
      ['yo', 'ní ọjọ́ tí wọ́n bá sọ̀rọ̀ nípa rẹ', 'on the day they speak for her'],
      ['de', 'Was sollen wir für sie tun', 'what shall we do for her'],
      ['he', 'Achot lanu ketanah veshadayim ein lah', 'we have a little sister without breasts'],
      ['jam', 'Wi likkle sista nuh grow yet', 'our little sister has not matured yet'],
    ],
  },
  {
    text: `If she is a wall, {{he}}—{{yo}}. If she is a door, {{pcm}}: {{de}}. For real, silver for the wall, cedar for the door. {{fr}}.`,
    sw: [
      ['pcm', 'if she be door we go board am', 'if she is a door, we will board her in'],
      ['yo', 'a ó kọ́ ilé fàdákà lórí rẹ', 'we will build a silver structure on her'],
      ['de', 'wir umschließen sie mit Zedernholz', 'we will enclose her with cedar wood'],
      ['he', 'Im chomah hi nivneh aleha tirat kasef', 'if she is a wall, we will build silver upon her'],
      ['fr', 'si elle est une porte mettons du cèdre', 'if she is a door, put cedar on it'],
    ],
  },
  {
    text: `{{pcm}}; yes, {{yo}}. My breasts rise like towers. {{de}}—in his eyes I found favor; {{he}}. Highkey, peace and welcome are mine. {{ig}}; {{es}}.`,
    sw: [
      ['pcm', 'I be wall for real', 'I am a wall indeed'],
      ['yo', 'ọmú mi dà bí ilé ìṣọ́', 'my breasts are like towers'],
      ['de', 'in seinen Augen fand ich Gunst', 'in his eyes I found favor'],
      ['he', 'Hayiti beeinav kemotzet shalom', 'I was in his eyes like one finding peace'],
      ['ig', 'Abụ m mgbidi n’ezie', 'I truly am a wall'],
      ['es', 'yo soy una muralla', 'I am a wall'],
    ],
  },
  {
    text: `{{yo}}—Solomon's vineyard at Baalhamon. {{he}}; {{pcm}}; each keeper owed {{de}} for its fruit. That was the deal, straight up. {{ha}}.`,
    sw: [
      ['pcm', 'e give am to keepers', 'he entrusted it to keepers'],
      ['yo', 'Solomoni ní ọgbà àjàrà ní Baali Hamoni', 'Solomon had a vineyard at Baalhamon'],
      ['de', 'tausend Silberstücke für seinen Ertrag', 'a thousand silver pieces for its produce'],
      ['he', 'Kerem hayah liShlomo bevaal hamon netano lanotrim', 'Solomon had a vineyard at Baalhamon and gave it to keepers'],
      ['ha', 'Sulemanu yana da gonar inabi', 'Solomon had a vineyard'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}—my vineyard stays right here with me. Solomon, {{de}}; {{he}} for the people guarding its fruit. For real, {{jam}}; I know what is mine.`,
    sw: [
      ['pcm', 'My own vineyard dey with me', 'my own vineyard is with me'],
      ['yo', 'Ọgbà àjàrà mi wà níwájú mi', 'my vineyard is before me'],
      ['de', 'deine tausend Silberstücke bleiben dir', 'your thousand silver pieces stay with you'],
      ['he', 'Umatayim lenotrim et piryo', 'and two hundred to those guarding its fruit'],
      ['jam', 'Mi vineyard belong to mi', 'my vineyard belongs to me'],
    ],
  },
  {
    text: `You who live among the gardens, {{he}}. {{pcm}}; {{yo}} too, {{de}}. For real, {{fr}}, {{sw}}—let me hear you.`,
    sw: [
      ['pcm', 'your friends dey listen well', 'your companions are listening closely'],
      ['yo', 'jẹ́ kí n gbọ́ ọ', 'let me hear you'],
      ['de', 'lass deine Stimme mich erreichen', 'let your voice reach me'],
      ['he', 'Hayoshevet baganim chaverim makshivim lekolekh', 'you who dwell in gardens, companions listen to your voice'],
      ['fr', 'fais moi entendre ta voix', 'let me hear your voice'],
      ['sw', 'nisikishe sauti yako katika bustani', 'let me hear your voice in the garden'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}! {{he}}, beloved; {{de}}. Highkey, {{ig}}, {{ha}}, {{jam}}—race like a gazelle or young stag over the spice-scented mountains; come close.`,
    sw: [
      ['pcm', 'Come quick my love', 'come quickly, my beloved'],
      ['yo', 'bí àgbọ̀nrín kékeré tí ń sáré', 'like a young deer running'],
      ['de', 'über die duftenden Berge', 'over the fragrant mountains'],
      ['he', 'Berach dodi udemeh lekha litzvi', 'hurry my beloved, and be like a gazelle'],
      ['ig', 'Bịa ngwa ngwa onye m hụrụ n’anya', 'come quickly, my beloved'],
      ['ha', 'Ka zo da sauri masoyina', 'come quickly, my beloved'],
      ['jam', 'Come quick mi love like deer', 'come quickly, my beloved, like a deer'],
    ],
  },
];

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/(?:love|beloved|heart|kiss|embrace|ìfẹ́|ọkàn|Geliebt|Liebe|ahavah|dodi|ƙauna|luv|hụrụ)/iu.test(token)) return '❤️';
  if (/(?:mother|sister|brother|family|mama|ìyá|arábìnrin|Schwester|Mutter|imi|nne|sista)/iu.test(token)) return '🫶';
  if (/(?:fire|flame|spark|jealous|death|grave|iná|ikú|Feuer|Tod|kasef)/iu.test(token)) return '🔥';
  if (/(?:water|flood|river|garden|vineyard|mountain|wilderness|desert|omi|ọgbà|Weinberg|hamidbar|bustani)/iu.test(token)) return '🌍';
  if (/(?:voice|hear|listen|eyes|see|look|ojú|gbọ́|Stimme|hören|lekolekh)/iu.test(token)) return '👀';
  if (/(?:silver|thousand|two|hundred|fruit|wine|pomegranate|fàdákà|Silber|yayin)/iu.test(token)) return '💯';
  if (/(?:seal|peace|favor|favour|free|shalom|èdìdì)/iu.test(token)) return '🕊️';
  if (/(?:shame|scorn|despise|weep|tìjú|Schande)/iu.test(token)) return '😭';
  return '✨';
};
const decorate = (value) => value.replace(word, (token) => `${token}${emojiFor(token)}`);
const marker = ([language, phrase, meaning]) => `[[${language}|${decorate(phrase)}|${meaning}]]`;
const lines = rows.map(({ text, sw }, index) => {
  const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
  }
  return `${index + 1}|${text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
    const language = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
    if (!language) return decorate(part);
    if (!switches[language]) throw new Error(`Verse ${index + 1}: missing ${language} switch`);
    return marker(switches[language]);
  }).join('')}`;
});
writeFileSync('Song of Solomon/Chapter 8 - Working Draft.md',
  `# Song of Solomon 8 — local editorial draft\n\nSource: saved bible.zip chapter; contextual glosses are in bracketed switches. Editorial and visual review pending.\n\n${lines.join('\n')}\n`);
console.log(`Drafted ${lines.length} verses`);
