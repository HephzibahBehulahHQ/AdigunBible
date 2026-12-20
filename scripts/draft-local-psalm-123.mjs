import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`LORD, my eyes go straight up to you—{{pcm}}, {{he}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}. You dwell in heaven, {{yo}}, {{de}}, {{es}}; that is where I look.`,
    ['I lift my eyes', 'I lift my eyes'], ['ìwọ tí ń gbé ní ọ̀run', 'you who dwell in heaven'], ['hoch im Himmel wohnst', 'dwell high in heaven'], ['eleikha nasati et einai hayoshvi bashamayim', 'to you I raise my eyes, the one dwelling in heaven'], [['fr', 'vers toi je lève les yeux', 'toward you I lift my eyes'], ['ig', 'ana m ele anya n elu', 'I look upward'], ['ha', 'na ɗaga idanuna gare ka', 'I raise my eyes to you'], ['jam', 'mi eyes look up fi yuh', 'my eyes look up to you'], ['es', 'habitas en los cielos', 'you dwell in the heavens']]),
  row(`Like servants watching a master's hand—{{pcm}}, {{yo}}—and a maid watching her mistress, {{de}}, {{he}}, we keep our eyes on the LORD until mercy comes: {{fr}}, {{ig}}, {{ha}}, {{jam}}, {{sw}}.`,
    ['servants dey watch their master hand', 'servants watch their master’s hand'], ['ọwọ́ olúwa wọn nígbà gbogbo', 'their master’s hand always'], ['die Hand ihrer Herrin', 'their mistress’s hand'], ['keeinei avadim el yad adoneihem keeinei shifchah', 'as servants’ eyes watch their masters’ hand and a maid watches her mistress'], [['fr', 'nos yeux attendent sa pitié', 'our eyes wait for his mercy'], ['ig', 'anya anyị na eche ebere', 'our eyes await mercy'], ['ha', 'idanunmu na jiran jinƙansa', 'our eyes wait for his mercy'], ['jam', 'wi wait pon God mercy', 'we wait for God’s mercy'], ['sw', 'macho yetu yanamngojea Bwana', 'our eyes wait for the LORD']]),
  row(`Mercy, LORD—we need it again, {{pcm}}, {{de}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}. {{he}}; {{yo}}. We have taken more contempt than our souls can carry.`,
    ['LORD abeg show us mercy', 'LORD, please show us mercy'], ['ẹ̀gàn ti kún inú wa', 'contempt has filled us'], ['erbarme dich über uns', 'have mercy upon us'], ['chanenu Adonai chanenu ki rav savanu vuz', 'have mercy on us, LORD, for we have had more than enough contempt'], [['fr', 'aie pitié de nous', 'have mercy on us'], ['ig', 'meere anyị ebere Onyenwe anyị', 'have mercy on us, LORD'], ['ha', 'ka yi mana jinƙai', 'show us mercy'], ['jam', 'Lord show wi mercy', 'LORD, show us mercy']]),
  row(`Scorn has filled our souls to the brim—{{pcm}}, {{he}}. The people at ease, {{de}}, keep sneering; the proud pile on their contempt, {{yo}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}.`,
    ['our soul don tire from their mockery', 'our soul is worn out by their mockery'], ['ẹ̀gàn àwọn agbéraga tó ń ṣogo', 'the contempt of proud boasters'], ['die Spötter in Ruhe', 'the scoffers at ease'], ['rabat saveah lah nafshenu halaag hasha ananim habuz geionim', 'our soul has had enough scorn from the at-ease and contempt from the proud'], [['fr', 'mépris des hommes orgueilleux', 'the proud people’s contempt'], ['ig', 'nlelị ndị mpako juputara', 'the proud people’s contempt has overflowed'], ['ha', 'rainin masu girman kai', 'the contempt of the proud'], ['jam', 'proud people mock wi', 'proud people mock us']]),
];

writePsalmsDraft(123, rows, 'saved local Chapter 123.txt');
