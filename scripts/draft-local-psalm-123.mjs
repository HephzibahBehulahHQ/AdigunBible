import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} to you, {{yo}}, the One who {{de}}. Lord, my eyes keep looking up. {{fr}}; {{ig}}; {{ha}}; {{jam}}; {{es}}.`,
    ['I lift my eyes', 'I lift my eyes'], ['ìwọ tí ń gbé ní ọ̀run', 'you who dwell in heaven'], ['hoch im Himmel wohnst', 'dwell high in heaven'], ['eleikha nasati et einai hayoshvi bashamayim', 'to you I raise my eyes, the one dwelling in heaven'], [['fr', 'vers toi je lève les yeux', 'toward you I lift my eyes'], ['ig', 'ana m ele anya n elu', 'I look upward'], ['ha', 'na ɗaga idanuna gare ka', 'I raise my eyes to you'], ['jam', 'mi eyes look up fi yuh', 'my eyes look up to you'], ['es', 'habitas en los cielos', 'you dwell in the heavens']]),
  row(`{{he}}—{{pcm}} watch {{yo}}, and a maid watches {{de}}. For real, our eyes stay on the LORD our God until he shows mercy. {{fr}}; {{ig}}; {{ha}}; {{jam}}; {{sw}}.`,
    ['servants watch master hand', 'servants watch the master’s hand'], ['ọwọ́ olúwa wọn nígbà gbogbo', 'their master’s hand always'], ['die Hand ihrer Herrin', 'their mistress’s hand'], ['keeinei avadim el yad adoneihem keeinei shifchah', 'as servants’ eyes watch their masters’ hand and a maid watches her mistress'], [['fr', 'nos yeux attendent sa pitié', 'our eyes wait for his mercy'], ['ig', 'anya anyị na eche ebere', 'our eyes await mercy'], ['ha', 'idanunmu na jiran jinƙansa', 'our eyes wait for his mercy'], ['jam', 'wi wait pon God mercy', 'we wait for God’s mercy'], ['sw', 'macho yetu yanamngojea Bwana', 'our eyes wait for the LORD']]),
  row(`{{he}}—LORD, {{pcm}}; {{yo}} has filled us, so {{de}} again. Seriously, we are carrying more contempt than we can bear. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['show us mercy Lord', 'show us mercy, LORD'], ['ẹ̀gàn ti kún inú wa', 'contempt has filled us'], ['erbarme dich über uns', 'have mercy upon us'], ['chanenu Adonai chanenu ki rav savanu vuz', 'have mercy on us, LORD, for we have had more than enough contempt'], [['fr', 'aie pitié de nous', 'have mercy on us'], ['ig', 'meere anyị ebere Onyenwe anyị', 'have mercy on us, LORD'], ['ha', 'ka yi mana jinƙai', 'show us mercy'], ['jam', 'Lord show wi mercy', 'LORD, show us mercy']]),
  row(`{{he}}—{{pcm}} is worn down by {{yo}} from {{de}}. Lord, the comfortable and proud keep mocking us. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['our soul tired of mockery', 'our soul is tired of mockery'], ['ẹ̀gàn àwọn agbéraga tó ń ṣogo', 'the contempt of proud boasters'], ['die Spötter in Ruhe', 'the scoffers at ease'], ['rabat saveah lah nafshenu halaag hasha ananim habuz geionim', 'our soul has had enough scorn from the at-ease and contempt from the proud'], [['fr', 'mépris des hommes orgueilleux', 'the proud people’s contempt'], ['ig', 'nlelị ndị mpako juputara', 'the proud people’s contempt has overflowed'], ['ha', 'rainin masu girman kai', 'the contempt of the proud'], ['jam', 'proud people mock wi', 'proud people mock us']]),
];

writePsalmsDraft(123, rows, 'saved local Chapter 123.txt');
