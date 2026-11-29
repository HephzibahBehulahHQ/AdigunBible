import { writeFileSync } from 'node:fs';

// Song 8 uses the saved ZIP chapter for meaning; this is original AdigunBible prose.
const rows = [
  {
    text: `If only you had grown up beside me like a brother at my mother's breast, I could kiss you out in the street and nobody would side-eye me. For real, no public shame. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}.`,
    sw: [
      ['pcm', 'I for kiss you outside nobody go shame me', 'I could kiss you outside and no one would shame me'],
      ['yo', 'Ní òde màá fi ẹnu kò ọ́ láìtìjú', 'outside I would kiss you without shame'],
      ['de', 'Draußen könnte ich dich ohne Schande küssen', 'outside I could kiss you without shame'],
      ['he', 'Mi yitenkha keach li', 'if only you were like a brother to me'],
      ['fr', 'je pourrais t’embrasser dehors sans honte', 'I could kiss you outside without shame'],
    ],
  },
  {
    text: `I'd lead you into my mother's house, and she would teach me; then I'd pour spiced wine and my pomegranate juice for you. {{yo}}; {{pcm}}. {{he}}; {{de}}. For real, every sip is an invitation. {{ig}}.`,
    sw: [
      ['pcm', 'I go carry you enter mama house', 'I would lead you into my mother’s house'],
      ['yo', 'Màá mú ọ wọ ilé ìyá mi', 'I would bring you into my mother’s house'],
      ['de', 'Ich bringe dich ins Haus meiner Mutter', 'I bring you into my mother’s house'],
      ['he', 'Aviakha el beit imi ashkekha yayin harekach', 'I would bring you to my mother’s house and give spiced wine'],
      ['ig', 'Aga m ebuga gị n’ụlọ nne m', 'I would bring you to my mother’s house'],
    ],
  },
  {
    text: `His left hand would cradle my head; his right arm would fold me close. Hold up, that embrace says everything. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ha}}.`,
    sw: [
      ['pcm', 'En left hand dey under my head', 'his left hand is beneath my head'],
      ['yo', 'Ọwọ́ òsì rẹ̀ wà lábẹ́ orí mi', 'his left hand is beneath my head'],
      ['de', 'Seine Linke liegt unter meinem Kopf', 'his left hand lies beneath my head'],
      ['he', 'Semolo tachat roshi vimino techabkeni', 'his left hand is under my head and his right embraces me'],
      ['ha', 'Hannunsa na dama ya rungume ni', 'his right hand embraces me'],
    ],
  },
  {
    text: `Daughters of Jerusalem, hear me: do not shake love awake before it wants to rise. {{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, let love choose its moment. {{jam}}.`,
    sw: [
      ['pcm', 'Make una no wake love till e ready', 'do not awaken love until it is ready'],
      ['yo', 'Ẹ má jí ìfẹ́ títí yóò fi fẹ́', 'do not awaken love until it wishes'],
      ['de', 'Weckt die Liebe erst wenn sie will', 'awaken love only when it wishes'],
      ['he', 'Hishbati etkhem benot Yerushalayim mah tairu et haahavah', 'I adjure the daughters of Jerusalem not to rouse love'],
      ['jam', 'Nuh wake up luv till it ready', 'do not awaken love until it is ready'],
    ],
  },
  {
    text: `Wait a minute—who is coming up from the wilderness, leaning on her beloved? Under the apple tree I woke you; there your mother gave birth to you. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{fr}}.`,
    sw: [
      ['pcm', 'Who be dis wey lean on en love', 'who is this leaning on her beloved'],
      ['yo', 'Ta ni yìí tó fi ara ti olólùfẹ́', 'who is this leaning on the beloved'],
      ['de', 'Wer lehnt sich an den Geliebten', 'who leans on the beloved'],
      ['he', 'Mi zot olah min hamidbar mitrapeket al dodah', 'who comes from the wilderness leaning on her beloved'],
      ['fr', 'elle s’appuie sur son bien-aimé', 'she leans on her beloved'],
    ],
  },
  {
    text: `Keep me like a seal on your heart and on your arm. Love is fierce as death, jealousy unyielding as the grave; its sparks blaze like a roaring fire. For real, this flame is intense. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ig}}.`,
    sw: [
      ['pcm', 'Put me like seal for your heart', 'place me like a seal upon your heart'],
      ['yo', 'Gbé mi bí èdìdì sórí ọkàn rẹ', 'place me like a seal on your heart'],
      ['de', 'Trag mich wie ein Siegel am Herzen', 'carry me like a seal on your heart'],
      ['he', 'Simeni kachotam al libekha al zeroekha', 'place me like a seal on your heart and arm'],
      ['ig', 'Ịhụnanya siri ike dịka ọnwụ', 'love is strong as death'],
    ],
  },
  {
    text: `Many waters? They cannot put love out. Floods cannot drown it either. Offer every treasure in your house to buy love, and people will reject the offer with scorn. No cap, love is beyond any price tag. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ha}}.`,
    sw: [
      ['pcm', 'Plenty water no fit quench love', 'many waters cannot quench love'],
      ['yo', 'Ọ̀pọ̀ omi kò lè pa ìfẹ́ run', 'many waters cannot extinguish love'],
      ['de', 'Viele Wasser löschen die Liebe nicht', 'many waters do not extinguish love'],
      ['he', 'Mayim rabim lo yukhelu lekhabot et haahavah', 'many waters cannot extinguish love'],
      ['ha', 'Ruwa mai yawa ba ya kashe ƙauna', 'many waters do not extinguish love'],
    ],
  },
  {
    text: `Our little sister is still young, without breasts yet. When someone speaks for her in marriage, what will we do for her? Hold up, her future matters. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{jam}}.`,
    sw: [
      ['pcm', 'Our small sister never grow breast yet', 'our little sister has not developed breasts yet'],
      ['yo', 'Arábìnrin wa kékeré kò tíì ní ọmú', 'our little sister does not yet have breasts'],
      ['de', 'Unsere kleine Schwester hat noch keine Brüste', 'our little sister does not yet have breasts'],
      ['he', 'Achot lanu ketanah veshadayim ein lah', 'we have a little sister without breasts'],
      ['jam', 'Wi likkle sista nuh grow yet', 'our little sister has not matured yet'],
    ],
  },
  {
    text: `If she is a wall, we will build a silver palace on her; if she is a door, we will surround her with cedar boards. For real, that is what the family says it will do. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{fr}}.`,
    sw: [
      ['pcm', 'If she be wall we go build silver palace', 'if she is a wall, we will build a silver palace'],
      ['yo', 'Bí ó bá jẹ́ odi a ó kọ́ ilé fàdákà lórí rẹ', 'if she is a wall, we will build a silver house upon her'],
      ['de', 'Wir bauen einen Palast aus Silber darauf', 'we build a palace of silver on it'],
      ['he', 'Im chomah hi nivneh aleha tirat kasef', 'if she is a wall, we will build silver upon her'],
      ['fr', 'si elle est une porte mettons du cèdre', 'if she is a door, put cedar on it'],
    ],
  },
  {
    text: `I am that wall, and my breasts rise like towers. In his eyes I have found favor—highkey, he looks at me with welcome. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ig}}; {{es}}.`,
    sw: [
      ['pcm', 'I be wall my breast like towers', 'I am a wall and my breasts are like towers'],
      ['yo', 'Èmi ni odi ọmú mi dà bí ilé ìṣọ́', 'I am a wall and my breasts are like towers'],
      ['de', 'Ich bin eine Mauer meine Brüste sind Türme', 'I am a wall and my breasts are towers'],
      ['he', 'Ani chomah veshaday kamigdalot hayiti beeinav kemotzet shalom', 'I am a wall and my breasts like towers; I found peace in his eyes'],
      ['ig', 'Abụ m mgbidi n’ezie', 'I truly am a wall'],
      ['es', 'yo soy una muralla', 'I am a wall'],
    ],
  },
  {
    text: `Solomon had a vineyard at Baalhamon. He put keepers over it; each had to bring a thousand silver pieces for its fruit. That was the deal, straight up. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ha}}.`,
    sw: [
      ['pcm', 'Solomon give vineyard to people wey guard am', 'Solomon entrusted the vineyard to keepers'],
      ['yo', 'Solomoni ní ọgbà àjàrà ní Baali Hamoni', 'Solomon had a vineyard at Baalhamon'],
      ['de', 'Salomo gab den Weinberg an die Hüter', 'Solomon entrusted the vineyard to the keepers'],
      ['he', 'Kerem hayah liShlomo bevaal hamon netano lanotrim', 'Solomon had a vineyard at Baalhamon and gave it to keepers'],
      ['ha', 'Sulemanu yana da gonar inabi', 'Solomon had a vineyard'],
    ],
  },
  {
    text: `My own vineyard is right here with me. Solomon, your thousand silver pieces are yours; two hundred go to the people who guard the fruit. For real, I know what is mine. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{jam}}.`,
    sw: [
      ['pcm', 'My own vineyard dey with me', 'my own vineyard is with me'],
      ['yo', 'Ọgbà àjàrà mi wà níwájú mi', 'my vineyard is before me'],
      ['de', 'Mein eigener Weinberg liegt vor mir', 'my own vineyard lies before me'],
      ['he', 'Karmi sheli lefanai haelef lekha Shlomo', 'my vineyard is before me; the thousand is yours, Solomon'],
      ['jam', 'Mi vineyard belong to mi', 'my vineyard belongs to me'],
    ],
  },
  {
    text: `You who live among the gardens: your companions are tuned in to your voice. Let me hear you too, for real. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{fr}}; {{sw}}.`,
    sw: [
      ['pcm', 'You dey garden make I hear your voice', 'you in the garden, let me hear your voice'],
      ['yo', 'Ìwọ tó ń gbé nínú ọgbà jẹ́ kí n gbọ́ ọ', 'you in the garden, let me hear you'],
      ['de', 'Lass mich deine Stimme im Garten hören', 'let me hear your voice in the garden'],
      ['he', 'Hayoshevet baganim chaverim makshivim lekolekh hashmiini', 'you who dwell in gardens, companions listen to your voice; let me hear'],
      ['fr', 'fais moi entendre ta voix', 'let me hear your voice'],
      ['sw', 'nisikishe sauti yako katika bustani', 'let me hear your voice in the garden'],
    ],
  },
  {
    text: `Come quick, my beloved! Move like a gazelle or a young stag over the spice-scented mountains. Highkey, I am calling you close. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ig}}; {{ha}}; {{jam}}.`,
    sw: [
      ['pcm', 'Come quick my love like young deer', 'come quickly, my beloved, like a young deer'],
      ['yo', 'Wá kíákíá olólùfẹ́ mi bí àgbọ̀nrín', 'come quickly, my beloved, like a deer'],
      ['de', 'Eile mein Geliebter wie eine Gazelle', 'hurry, my beloved, like a gazelle'],
      ['he', 'Berach dodi udemeh lekha litzvi al harei vesamim', 'hurry my beloved, like a gazelle on the spice mountains'],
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
