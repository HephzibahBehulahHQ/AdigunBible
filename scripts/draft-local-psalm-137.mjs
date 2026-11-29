import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} beside {{yo}}. {{de}} came back to mind, and tears came. Seriously, Zion's memory broke through our exile. {{fr}}; {{ig}}; {{es}}.`,
    ['we sit down dey cry', 'we sat down weeping'], ['àwọn odò Bábílónì níbẹ̀', 'there by Babylon’s rivers'], ['als wir Zion gedachten', 'when we remembered Zion'], ['al naharot Bavel sham yashavnu gam bakhinu', 'by Babylon’s rivers we sat and wept'], [['fr', 'nous pleurions en pensant à Sion', 'we wept remembering Zion'], ['ig', 'anyị bere ákwá maka Zayọn', 'we wept for Zion'], ['es', 'junto a los ríos de Babilonia', 'beside Babylon’s rivers']]),
  row(`{{he}}—{{pcm}} on {{yo}}. {{de}} hung still among those trees. No song came from our harps there. {{fr}}; {{ig}}; {{sw}}.`,
    ['we hang our harps there', 'we hung our harps there'], ['igi wílò láàárín wọn', 'willow trees among them'], ['unsere Harfen hingen dort', 'our harps hung there'], ['al aravim betokhah talinu kinoroteinu sham', 'on its willows we hung our harps there'], [['fr', 'nos harpes aux saules', 'our harps on the willows'], ['ig', 'anyị kpọgidere ụbọ akwara anyị', 'we hung up our harps'], ['sw', 'vinubi vyetu kwenye mierebi', 'our harps on the willows']]),
  row(`{{he}}—{{pcm}} and {{yo}} pressed us for {{de}}. They who carried us captive and devastated us demanded joy: “Sing us a Zion song.” That's wild—our captors wanted music from our wounds. {{fr}}; {{ig}}.`,
    ['captors ask us for songs', 'the captors asked us for songs'], ['orin Síónì fún wọn', 'a Zion song for them'], ['Freude von uns verlangen', 'demand joy from us'], ['sham sheelunu shoveinu divrei shir vesimchah', 'there our captors demanded song and joy'], [['fr', 'chantez un chant de Sion', 'sing a song of Zion'], ['ig', 'bùọnụ abụ Zayọn nye anyị', 'sing a Zion song for us']]),
  row(`{{he}}—{{pcm}} in {{yo}}? {{de}} is not home. Seriously, how could we sing the LORD's song on foreign ground? {{fr}}; {{ig}}.`,
    ['how we go sing God song', 'how could we sing God’s song'], ['ilẹ̀ àjèjì tí a wà', 'the foreign land where we are'], ['in einem fremden Land', 'in a foreign land'], ['eikh nashir et shir Adonai al admat nekhar', 'how shall we sing the LORD’s song on foreign soil'], [['fr', 'comment chanter le chant du Seigneur', 'how to sing the LORD’s song'], ['ig', 'kedu ka anyị ga abụ abụ Onyenweanyị', 'how shall we sing the LORD’s song']]),
  row(`Jerusalem, {{he}}—if {{pcm}}, then {{yo}}. {{de}}; let my right hand lose its skill. For real, remembering you is that serious. {{ha}}; {{jam}}.`,
    ['I ever forget Jerusalem', 'if I ever forget Jerusalem'], ['ọwọ́ ọ̀tún mi gbàgbé ọgbọ́n', 'my right hand forget its skill'], ['meine rechte Hand verlerne ihr Können', 'my right hand forget its ability'], ['im eshkachekh Yerushalayim tishkach yemini et kochah', 'if I forget you, Jerusalem, let my right hand forget its skill'], [['ha', 'idan na manta da Urushalima', 'if I forget Jerusalem'], ['jam', 'mek mi right hand forget skill', 'let my right hand lose its skill']]),
  row(`{{he}}—{{pcm}} if {{yo}}. {{de}} and I lose speech if I do not hold Jerusalem above my highest joy. No cap, this city stays first in my heart. {{ha}}; {{jam}}.`,
    ['if I no remember Jerusalem', 'if I do not remember Jerusalem'], ['ahọ́n mi lẹ̀ mọ́ ẹnu', 'my tongue stick to my mouth'], ['an meinem Gaumen kleben', 'stick to the roof of my mouth'], ['tidbak leshoni lechiki im lo ezkereki', 'let my tongue cling to my palate if I do not remember you'], [['ha', 'harshe na ya manne da bakina', 'let my tongue cling to my mouth'], ['jam', 'Jerusalem come before mi joy', 'Jerusalem comes before my joy']]),
  row(`LORD, {{he}}: {{pcm}} on {{yo}} when they shouted {{de}}. Edom's children said of Jerusalem, “Tear it down, tear it down, right to its foundation.” Remember that day. {{ha}}; {{jam}}.`,
    ['remember Edom people that day', 'remember Edom’s people on that day'], ['ọjọ́ ìparun Jerúsálẹ́m náà', 'the day of Jerusalem’s destruction'], ['reißt sie bis zum Grund', 'tear it down to its foundation'], ['zekhor Adonai livnei Edom et yom Yerushalayim', 'remember, LORD, the Edomites on Jerusalem’s day'], [['ha', 'ka tuna da mutanen Edom', 'remember the people of Edom'], ['jam', 'dem shout tear it down', 'they shouted to tear it down']]),
  row(`{{he}}—Babylon, {{pcm}}; {{yo}} is coming. {{de}} belongs to whoever repays you for what you did to us. {{ha}}; {{jam}}.`,
    ['you go face destruction Babylon', 'you will face destruction, Babylon'], ['ìsanpadà ohun tí o ṣe', 'repayment for what you did'], ['selig wer dir vergilt', 'blessed is whoever repays you'], ['bat Bavel hashdudah ashrei sheyeshalem lakh et gemulekh', 'daughter Babylon doomed to destruction, blessed is one who repays your deed'], [['ha', 'Babila za ta fuskanci lalacewa', 'Babylon will face destruction'], ['jam', 'pay back weh yuh do wi', 'repay what you did to us']]),
  row(`{{he}}—{{pcm}} and {{yo}}. {{de}}: blessed is the one who seizes Babylon's little ones and dashes them against stones.`,
    ['who grab your little children', 'who seizes your little children'], ['àwọn ọmọ kékeré rẹ̀', 'your little children'], ['an den Felsen zerschmettert', 'dashes against the rock'], ['ashrei sheyochez venipetz et olalayikh el hasala', 'blessed is one who seizes and dashes your little ones against the rock']),
];

writePsalmsDraft(137, rows, 'saved local Chapter 137.txt');
