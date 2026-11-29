import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—when {{pcm}} for {{yo}}, {{de}} was how it felt. No way, Zion's restored captives could barely believe the joy. {{fr}}; {{ig}}; {{es}}.`,
    ['God bring captives back', 'God brought the captives back'], ['àwọn ìgbèkùn Síónì padà', 'Zion’s captives returned'], ['wie träumende Menschen sein', 'be like people dreaming'], ['beshuv Adonai et shivat Tziyon hayinu kecholmim', 'when the LORD restored Zion’s captives, we were like dreamers'], [['fr', 'les captifs de Sion reviennent', 'Zion’s captives return'], ['ig', 'ndị a dọọrọ n agha laghachiri', 'the captives returned'], ['es', 'parecíamos los que sueñan', 'we seemed like dreamers']]),
  row(`{{he}}—{{pcm}} filled {{yo}}, songs filled our tongues, and {{de}} said, “The LORD did great things for them.” For real, even the nations noticed. {{fr}}; {{ig}}; {{sw}}.`,
    ['laugh fill all our mouth', 'laughter filled all our mouths'], ['ẹnu wa kún fún ẹrín', 'our mouths were filled with laughter'], ['die Völker sagten erstaunt', 'the nations spoke in wonder'], ['azai yimmale sechok pinu uleshonenu rinah', 'then our mouths filled with laughter and tongues with song'], [['fr', 'le Seigneur a fait de grandes choses', 'the LORD did great things'], ['ig', 'Onyenwe anyị emere ha nnukwu ihe', 'the LORD did great things for them'], ['sw', 'Bwana amewatendea mambo makuu', 'the LORD did great things for them']]),
  row(`{{he}}—{{pcm}} for us, and {{yo}} spilled over; {{de}}. No cap, the LORD's great deeds are our own reason to celebrate. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['God do big things', 'God did great things'], ['ayọ̀ kún inú wa', 'joy filled us'], ['darüber freuen wir uns', 'we rejoice over it'], ['higdil Adonai laasot imanu hayinu semechim', 'the LORD did great things for us and we rejoiced'], [['fr', 'nous étions dans la joie', 'we were joyful'], ['ig', 'anyị nwere nnukwu ọṅụ', 'we had great joy'], ['ha', 'mun yi farin ciki sosai', 'we rejoiced greatly'], ['jam', 'wi glad fi God work', 'we are glad for God’s work']]),
  row(`{{he}}—LORD, {{pcm}} again like {{yo}} when {{de}} rush back. Seriously, restore our fortunes as the south's streams return. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['bring our captives back again', 'bring our captives back again'], ['odò aṣálẹ̀ gúúsù ń ṣàn', 'southern desert streams flow'], ['Bäche im Süden zurückkehren', 'streams return in the south'], ['shuvah Adonai et sheviteinu kaafikim banegev', 'restore our captivity, LORD, like streams in the south'], [['fr', 'ramène nos captifs Seigneur', 'bring back our captives, LORD'], ['ig', 'weghachite ndị anyị a dọọrọ', 'return those of ours taken captive'], ['ha', 'mayar da kamammu Ubangiji', 'restore our captives, LORD'], ['jam', 'bring wi people home again', 'bring our people home again']]),
  row(`{{he}}—{{pcm}} put seed {{yo}}; {{de}} comes at harvest. For real, tears do not get the final word. {{ha}}; {{jam}}.`,
    ['dem sow while crying', 'they sow while crying'], ['pẹ̀lú ẹkún ní ojú', 'with tears in the eyes'], ['mit Jubel wieder ernten', 'reap again with joy'], ['hazoreim bedimah berinah yiktzoru', 'those sowing in tears will reap in joy'], [['ha', 'masu shuka da hawaye', 'those sowing with tears'], ['jam', 'reap wid joy later', 'reap with joy later']]),
  row(`{{he}}—{{pcm}} carried {{yo}} out through tears; {{de}} will come home with sheaves. No cap, sorrowful sowing becomes a harvest procession. {{ha}}; {{jam}}.`,
    ['sower go out crying', 'the sower goes out crying'], ['irúgbìn iyebíye ní ọwọ́', 'precious seed in hand'], ['mit Garben jubelnd zurückkommen', 'return rejoicing with sheaves'], ['halokh yelekh uvakho nose meshekh hazara', 'one goes out weeping and bearing seed for sowing'], [['ha', 'zai dawo da damin hatsi', 'he will return with sheaves of grain'], ['jam', 'come back wid harvest bundles', 'return with harvest bundles']]),
];

writePsalmsDraft(126, rows, 'saved local Chapter 126.txt');
