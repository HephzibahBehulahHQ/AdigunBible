import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}}! Servants of the LORD, {{yo}}; {{de}}. For real, his name deserves the whole chorus. {{fr}}; {{ig}}; {{es}}.`,
    ['make una praise the Lord', 'let everyone praise the LORD'], ['ẹ yin orúkọ rẹ̀', 'praise his name'], ['seine Diener loben ihn', 'his servants praise him'], ['halelu avdei Adonai halelu et shem Adonai', 'servants of the LORD, praise his name'], [['fr', 'louez le nom du Seigneur', 'praise the LORD’s name'], ['ig', 'toonu aha Onyenwe anyị', 'praise the LORD’s name'], ['es', 'alaben el nombre del Señor', 'praise the LORD’s name']]),
  row(`{{he}}—{{pcm}}; {{yo}}, {{de}}. No cap, the LORD's name stays worthy from now through forever. {{fr}}; {{ig}}; {{sw}}.`,
    ['make we bless God name', 'let us bless God’s name'], ['orúkọ Olúwa títí láé', 'the LORD’s name forever'], ['von jetzt an für immer', 'from now on forever'], ['yehi shem Adonai mevorakh meatah vead olam', 'let the LORD’s name be blessed from now and forever'], [['fr', 'béni dès maintenant pour toujours', 'blessed from now forever'], ['ig', 'gọzie aha Yawe ruo mgbe ebighị ebi', 'bless the LORD’s name forever'], ['sw', 'jina la Bwana libarikiwe milele', 'the LORD’s name be blessed forever']]),
  row(`{{he}}—from {{yo}} {{de}}, {{pcm}}. For real, every hour of daylight can carry praise for the LORD's name. {{fr}}; {{ig}}.`,
    ['praise God from sunrise', 'praise God from sunrise'], ['ìlà-oòrùn tí oòrùn ti ń yọ', 'the east where the sun rises'], ['bis zum Untergang der Sonne', 'until the sun sets'], ['mimizrach shemesh ad mevoo mehulal shem Adonai', 'from sunrise to sunset the LORD’s name is praised'], [['fr', 'du lever au coucher du soleil', 'from sunrise to sunset'], ['ig', 'site ọwụwa anyanwụ ruo ọdịda anyanwụ', 'from sunrise to sunset']]),
  row(`{{he}}—{{pcm}}, {{yo}}; {{de}}. No cap, no nation outranks the LORD. {{fr}}; {{ig}}.`,
    ['Lord high pass nations', 'the LORD is higher than nations'], ['lókè lórí gbogbo orílẹ̀-èdè', 'high above all nations'], ['seine Herrlichkeit über Himmeln', 'his glory above the heavens'], ['ram al kol goyim Adonai al hashamayim kevodo', 'the LORD is high above nations and his glory above the heavens'], [['fr', 'sa gloire dépasse les cieux', 'his glory surpasses heaven'], ['ig', 'ebube ya dị n eluigwe', 'his glory is in heaven']]),
  row(`{{he}}—{{pcm}}? {{yo}} is the One who sits high—{{de}}. Seriously, no one compares with the LORD our God. {{ha}}; {{jam}}.`,
    ['who fit compare with God', 'who can compare with God'], ['Olúwa Ọlọ́run wa gan', 'the LORD our God himself'], ['er wohnt in der Höhe', 'he dwells in the heights'], ['mi kaAdonai Eloheinu hamagbihi lashavet', 'who is like the LORD our God, who sits on high'], [['ha', 'wa kamar Ubangiji Allahnmu', 'who is like the LORD our God'], ['jam', 'none like di Lord wi God', 'none is like the LORD our God']]),
  row(`{{he}}—{{pcm}}. He looks at {{yo}} and {{de}}. For real, the One enthroned high sees heaven and earth. {{ha}}; {{jam}}.`,
    ['God bend down to see', 'God stoops to see'], ['ohun tó wà ní ọ̀run', 'what is in heaven'], ['alles auf der Erde', 'everything on earth'], ['hamashpili lirot bashamayim uvaaretz', 'he stoops to behold what is in heaven and earth'], [['ha', 'yana duban sama da ƙasa', 'he looks at heaven and earth'], ['jam', 'God look down pon earth', 'God looks down on earth']]),
  row(`The LORD pulls the poor up from the dust—{{he}}, {{pcm}}, {{yo}}—and lifts the needy off the dung heap: {{de}}, {{ha}}, {{jam}}.`,
    ['God lift poor from dust', 'God lifts the poor from dust'], ['eruku ilẹ̀ tó wà níbẹ̀', 'the dust of the ground there'], ['Bedürftige aus dem Misthaufen heben', 'lift the needy from the dung heap'], ['mekimi meafar dal meashpot yarim evyon', 'he lifts the poor from dust and the needy from the refuse heap'], [['ha', 'ya ɗaga matalauci daga ƙura', 'he raises the poor from dust'], ['jam', 'God raise poor from dirt', 'God raises the poor from dirt']]),
  row(`{{he}}—{{pcm}} gets a seat {{yo}}; {{de}} are his company. For real, God places the formerly needy beside his people's princes. {{ha}}; {{jam}}.`,
    ['poor person sit with princes', 'the poor person sits with princes'], ['láàárín àwọn ọmọ aládé', 'among the princes'], ['Fürsten seines eigenen Volkes', 'princes of his own people'], ['lehoshivi im nedivim im nedivei amo', 'to seat him with princes, with the princes of his people'], [['ha', 'tare da shugabannin mutanensa', 'with the leaders of his people'], ['jam', 'poor sit down wid princes', 'the poor sit with princes']]),
  row(`He gives the childless woman a home—{{he}}, {{pcm}}—and makes her a joyful mother with children: {{yo}}, {{de}}, {{jam}}, {{ha}}. Praise the LORD!`,
    ['woman without child get home', 'a woman without children has a home'], ['ìyá aláyọ̀ àwọn ọmọ', 'a joyful mother of children'], ['fröhliche Mutter in ihrem Haus', 'a joyful mother in her home'], ['moshivi akeret habayit em habanim semechah', 'he seats the barren woman at home as a joyful mother of children'], [['jam', 'woman rejoice wid her children', 'the woman rejoices with her children'], ['ha', 'uwa mai farin ciki da yara', 'a joyful mother with children']]),
];

writePsalmsDraft(113, rows, 'saved local Chapter 113.txt');
