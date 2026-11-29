import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`The Lord {{pcm}}, wrapped in majesty; {{yo}}. {{de}}—the world stands firm, {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['dey rule for real','reigns with authority'], ['wọ agbára bí aṣọ','wears strength like clothing'], ['die Welt steht fest','the world stands firm'], ['Adonai malakh geut lavesh oz hitazzar af tikon tevel','the LORD reigns clothed in majesty and strength; the world stands firm'], [['fr','le Seigneur règne en majesté','the LORD reigns in majesty'], ['ig','Onyenwe anyị yikwasịrị ike','the LORD is clothed in strength'], ['ha','duniya ta tabbata daram','the world stands firm'], ['jam','Di world nah move','the world does not move']]),
  row(`Your throne {{pcm}} from long ago; {{yo}}. {{de}}—{{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['don stand since old times','has stood since ancient times'], ['ìwọ wà láti ayérayé','you exist from everlasting'], ['dein Thron steht seit jeher','your throne stands from of old'], ['nakhon kisekha meaz meolam atah','your throne is established from old; you are from everlasting'], [['fr','tu es depuis toujours','you are from everlasting'], ['ig','ocheeze gị guzoro kemgbe','your throne stood from of old'], ['ha','kursiyinka ya daɗe da tabbata','your throne has long been established'], ['jam','Yuh throne deh from long time','your throne is from long ago']]),
  row(`Lord, the floods {{pcm}}; {{yo}}. {{de}}—waves rise with their voices, {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['don rise and roar','have risen and roared'], ['gbé ohùn wọn sókè','lift up their voices'], ['die Fluten heben Wellen','the floods lift waves'], ['naseu neharot Adonai naseu neharot kolam yisu neharot dokhyam','the floods lift up LORD, lift their voice and waves'], [['fr','les fleuves élèvent leur voix','the rivers lift their voice'], ['ig','ebili mmiri na-ebili elu','waves are rising high'], ['ha','ruwaye suna ɗaga murya','the waters raise their voice'], ['jam','Floods lift up dem waves','floods lift up their waves']]),
  row(`The Lord on high {{pcm}} than all those waters; {{yo}}. {{de}}—even the sea's strong waves can't match him, {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['strong pass dem waters','is stronger than those waters'], ['ga ju ìgbì omi okun lọ','is greater than sea waves'], ['mächtiger als die Meereswogen','mightier than the sea waves'], ['mikolot mayim rabbim addirim mishberei yam addir bamarom Adonai','the LORD on high is mightier than the noise of many waters and sea waves'], [['fr','plus puissant que les flots','mightier than the waves'], ['ig','o karịrị ebili mmiri ike','he is stronger than the waves'], ['ha','ya fi igiyoyin ruwa ƙarfi','he is mightier than the waves'], ['jam','Lord stronger dan sea noise','the LORD is stronger than sea noise']]),
  row(`Your testimonies {{pcm}}; {{yo}} suits your house, Lord, forever. {{de}}—{{he}}. {{es}}; {{sw}}.`,
    ['dey sure for true','are surely reliable'], ['ìwà mímọ́ yẹ ilé rẹ','holiness befits your house'], ['deine Zeugnisse sind gewiss','your testimonies are sure'], ['edoteikha neemnu meod leveitekha naavah kodesh Adonai leorekh yamim','your testimonies are very sure; holiness befits your house LORD forever'], [['es','la santidad conviene a tu casa','holiness befits your house'], ['sw','ushuhuda wako ni thabiti','your testimonies are sure']]),
];

const voice = [
  `The Lord {{pcm}}, clothed in majesty. Strength wraps him like a robe—{{yo}}—and the world holds firm: {{de}}, {{ha}}, {{jam}}. {{fr}}; {{ig}}; {{he}}.`,
  `Your throne {{pcm}}; you yourself are older than time, {{yo}}. {{de}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{he}}.`,
  `Lord, the floods {{pcm}}—{{yo}}—and their waves keep lifting. {{de}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{he}}.`,
  `The sea can roar and its waves can rise, but the Lord on high {{pcm}}. {{yo}}; {{de}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{he}}.`,
  `Your testimonies {{pcm}}; what you've spoken stands firm. Lord, holiness belongs in your house for all time: {{yo}}; {{de}}; {{es}}; {{sw}}. {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 5) throw new Error(`Psalm 93 draft incomplete: ${rows.length}/5 verses`);
writePsalmsDraft(93, rows, 'saved local Psalm 93 (5 verses)');

