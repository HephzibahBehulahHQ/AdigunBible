import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`When the LORD brought Zion's captives back, {{pcm}}, {{yo}}, we felt as if dreaming, {{de}}. {{he}}; {{fr}}; {{ig}}; {{es}}.`,
    ['God bring captives back', 'God brought the captives back'], ['àwọn ìgbèkùn Síónì padà', 'Zion’s captives returned'], ['wie träumende Menschen sein', 'be like people dreaming'], ['beshuv Adonai et shivat Tziyon hayinu kecholmim', 'when the LORD restored Zion’s captives, we were like dreamers'], [['fr', 'les captifs de Sion reviennent', 'Zion’s captives return'], ['ig', 'ndị a dọọrọ n agha laghachiri', 'the captives returned'], ['es', 'parecíamos los que sueñan', 'we seemed like dreamers']]),
  row(`Our mouths broke into laughter, {{pcm}}, {{yo}}, and our tongues sang. {{he}}—the nations, {{de}}, said, “The LORD did great things for them.” {{fr}}; {{ig}}; {{sw}}.`,
    ['laugh fill all our mouth', 'laughter filled all our mouths'], ['ẹnu wa kún fún ẹrín', 'our mouths were filled with laughter'], ['die Völker sagten erstaunt', 'the nations spoke in wonder'], ['azai yimmale sechok pinu uleshonenu rinah', 'then our mouths filled with laughter and tongues with song'], [['fr', 'le Seigneur a fait de grandes choses', 'the LORD did great things'], ['ig', 'Onyenwe anyị emere ha nnukwu ihe', 'the LORD did great things for them'], ['sw', 'Bwana amewatendea mambo makuu', 'the LORD did great things for them']]),
  row(`The LORD did great things for us, {{pcm}}; {{he}}. {{yo}}—joy spilled over, {{de}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['God do big things', 'God did great things'], ['ayọ̀ kún inú wa', 'joy filled us'], ['darüber freuen wir uns', 'we rejoice over it'], ['higdil Adonai laasot imanu hayinu semechim', 'the LORD did great things for us and we rejoiced'], [['fr', 'nous étions dans la joie', 'we were joyful'], ['ig', 'anyị nwere nnukwu ọṅụ', 'we had great joy'], ['ha', 'mun yi farin ciki sosai', 'we rejoiced greatly'], ['jam', 'wi glad fi God work', 'we are glad for God’s work']]),
  row(`LORD, restore our captives again, {{pcm}}, as desert streams return, {{yo}}, {{de}}. {{he}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['bring our captives back again', 'bring our captives back again'], ['odò aṣálẹ̀ gúúsù ń ṣàn', 'southern desert streams flow'], ['Bäche im Süden zurückkehren', 'streams return in the south'], ['shuvah Adonai et sheviteinu kaafikim banegev', 'restore our captivity, LORD, like streams in the south'], [['fr', 'ramène nos captifs Seigneur', 'bring back our captives, LORD'], ['ig', 'weghachite ndị anyị a dọọrọ', 'return those of ours taken captive'], ['ha', 'mayar da kamammu Ubangiji', 'restore our captives, LORD'], ['jam', 'bring wi people home again', 'bring our people home again']]),
  row(`Tears fell with the seed, {{pcm}}, {{yo}}. {{he}}—when harvest comes, {{de}}. {{ha}}; {{jam}}.`,
    ['dem sow while crying', 'they sow while crying'], ['pẹ̀lú ẹkún ní ojú', 'with tears in the eyes'], ['mit Jubel wieder ernten', 'reap again with joy'], ['hazoreim bedimah berinah yiktzoru', 'those sowing in tears will reap in joy'], [['ha', 'masu shuka da hawaye', 'those sowing with tears'], ['jam', 'reap wid joy later', 'reap with joy later']]),
  row(`The sower went out crying, {{pcm}}, carrying {{yo}}. {{he}}—but he will return cheering, {{de}}, with sheaves in his arms. {{ha}}; {{jam}}.`,
    ['sower go out crying', 'the sower goes out crying'], ['irúgbìn iyebíye ní ọwọ́', 'precious seed in hand'], ['mit Garben jubelnd zurückkommen', 'return rejoicing with sheaves'], ['halokh yelekh uvakho nose meshekh hazara', 'one goes out weeping and bearing seed for sowing'], [['ha', 'zai dawo da damin hatsi', 'he will return with sheaves of grain'], ['jam', 'come back wid harvest bundles', 'return with harvest bundles']]),
];

writePsalmsDraft(126, rows, 'saved local Chapter 126.txt');
