import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`When the LORD brought Zion's people back—{{pcm}}, {{yo}}, {{he}}, {{fr}}, {{ig}}—it felt too good to be awake: {{de}}, {{es}}. We were like dreamers.`,
    ['God don bring Zion captives back', 'God brought Zion’s captives back'], ['àwọn ìgbèkùn Síónì padà', 'Zion’s captives returned'], ['wie träumende Menschen sein', 'be like people dreaming'], ['beshuv Adonai et shivat Tziyon hayinu kecholmim', 'when the LORD restored Zion’s captives, we were like dreamers'], [['fr', 'les captifs de Sion reviennent', 'Zion’s captives return'], ['ig', 'ndị a dọọrọ n agha laghachiri', 'the captives returned'], ['es', 'parecíamos los que sueñan', 'we seemed like dreamers']]),
  row(`Then laughter filled our mouths—{{pcm}}, {{yo}}, {{he}}—and our tongues broke into song. Even the nations, {{de}}, said, “The LORD has done great things for them,” {{fr}}, {{ig}}, {{sw}}.`,
    ['laughter don fill our mouth', 'laughter filled our mouths'], ['ẹnu wa kún fún ẹrín', 'our mouths were filled with laughter'], ['die Völker sagten erstaunt', 'the nations spoke in wonder'], ['azai yimmale sechok pinu uleshonenu rinah', 'then our mouths filled with laughter and tongues with song'], [['fr', 'le Seigneur a fait de grandes choses', 'the LORD did great things'], ['ig', 'Onyenwe anyị emere ha nnukwu ihe', 'the LORD did great things for them'], ['sw', 'Bwana amewatendea mambo makuu', 'the LORD did great things for them']]),
  row(`They were right: the LORD has done great things for us—{{pcm}}, {{he}}. Joy rose through all of us, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}.`,
    ['God don do great things for us', 'God did great things for us'], ['ayọ̀ kún inú wa', 'joy filled us'], ['darüber freuen wir uns', 'we rejoice over it'], ['higdil Adonai laasot imanu hayinu semechim', 'the LORD did great things for us and we rejoiced'], [['fr', 'nous étions dans la joie', 'we were joyful'], ['ig', 'anyị nwere nnukwu ọṅụ', 'we had great joy'], ['ha', 'mun yi farin ciki sosai', 'we rejoiced greatly'], ['jam', 'wi glad fi God work', 'we are glad for God’s work']]),
  row(`LORD, do it again for our captives—{{pcm}}, {{he}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}. Let their return rush in like the southern desert streams, {{yo}}, {{de}}.`,
    ['LORD abeg bring our captives back again', 'LORD, please bring our captives back again'], ['odò aṣálẹ̀ gúúsù ń ṣàn', 'southern desert streams flow'], ['Bäche im Süden zurückkehren', 'streams return in the south'], ['shuvah Adonai et sheviteinu kaafikim banegev', 'restore our captivity, LORD, like streams in the south'], [['fr', 'ramène nos captifs Seigneur', 'bring back our captives, LORD'], ['ig', 'weghachite ndị anyị a dọọrọ', 'return those of ours taken captive'], ['ha', 'mayar da kamammu Ubangiji', 'restore our captives, LORD'], ['jam', 'bring wi people home again', 'bring our people home again']]),
  row(`They plant while tears run down—{{pcm}}, {{yo}}, {{ha}}—but that seed has a harvest of joy coming, {{he}}, {{de}}, {{jam}}.`,
    ['dem dey sow seed as dem cry', 'they sow seed while crying'], ['pẹ̀lú ẹkún ní ojú', 'with tears in the eyes'], ['mit Jubel wieder ernten', 'reap again with joy'], ['hazoreim bedimah berinah yiktzoru', 'those sowing in tears will reap in joy'], [['ha', 'masu shuka da hawaye', 'those sowing with tears'], ['jam', 'reap wid joy later', 'reap with joy later']]),
  row(`He walks out weeping, precious seed in hand—{{pcm}}, {{yo}}, {{he}}—then comes back shouting with his sheaves, {{de}}, {{ha}}, {{jam}}. Tears went out; joy comes home.`,
    ['sower go out dey cry with seed', 'the sower goes out weeping with seed'], ['irúgbìn iyebíye ní ọwọ́', 'precious seed in hand'], ['mit Garben jubelnd zurückkommen', 'return rejoicing with sheaves'], ['halokh yelekh uvakho nose meshekh hazara', 'one goes out weeping and bearing seed for sowing'], [['ha', 'zai dawo da damin hatsi', 'he will return with sheaves of grain'], ['jam', 'come back wid harvest bundles', 'return with harvest bundles']]),
];

writePsalmsDraft(126, rows, 'saved local Chapter 126.txt');
