import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Hold up—{{pcm}}. {{de}}; {{yo}}—God's holding court among the gods, {{he}}. {{fr}}; {{ig}}.`,
    ['God dey stand for assembly','God stands in the assembly'], ['ń dájọ́ láàárín àwọn ọlọ́run','judges among the gods'], ['steht in der mächtigen Versammlung','stands in the mighty assembly'], ['Elohim nitzav baadat El bekerev Elohim yishpot','God stands in the divine assembly and judges among the gods'], [['fr','juge au milieu des dieux','judges among the gods'], ['ig','na-ekpe ikpe n’etiti chi','judges among the gods']]),
  row(`“How long {{pcm}}? {{yo}}—{{de}}! {{he}}.” Selah. {{fr}}; {{ig}}.`,
    ['una go judge anyhow','will you judge unjustly'], ['ń ṣe ojúsàájú fún àwọn búburú','show favoritism to the wicked'], ['bevorzugt ihr die Gottlosen','do you favor the wicked'], ['ad matai tishpetu avel ufnei reshaim tisu','how long will you judge unjustly and favor the wicked'], [['fr','favoriser les méchants','favor the wicked'], ['ig','unu na-ekpe ikpe na-ezighị ezi','you judge unjustly']]),
  row(`“{{pcm}}—poor folk and fatherless children need justice. {{yo}}; {{de}}. {{he}}—give the needy a fair ruling.” {{fr}}; {{ig}}.`,
    ['Stand up for poor ones','defend the poor'], ['dájọ́ òdodo fún aláìní','do justice for the needy'], ['schützt die armen Waisen','protect the poor orphans'], ['shiftu dal veyatom ani varash hatzdiku','defend the poor and fatherless; do justice to the afflicted and needy'], [['fr','défendez le pauvre et l’orphelin','defend the poor and the orphan'], ['ig','chebe ogbenye na nwa mgbei','defend the poor and orphan']]),
  row(`“{{pcm}}; {{yo}}. {{de}}—pull them clear of wicked hands, {{he}}.” {{fr}}; {{ig}}.`,
    ['Carry poor people comot danger','bring poor people out of danger'], ['gbà wọ́n lọ́wọ́ àwọn búburú','save them from the wicked'], ['rettet die Armen und Bedürftigen','rescue the poor and needy'], ['paltu dal ve-evyon miyad reshaim hatzilu','deliver the poor and needy; rescue them from the wicked’s hand'], [['fr','délivrez les pauvres','deliver the poor'], ['ig','napụta ndị nọ ná mkpa','deliver those in need']]),
  row(`They {{pcm}}; {{yo}} with no clue where they're going. {{de}}—even earth's foundations wobble, {{he}}. {{ha}}; {{jam}}; {{es}}.`,
    ['no sabi nothing at all','know nothing at all'], ['ń rìn nínú òkùnkùn','walk in darkness'], ['alle Grundfesten der Erde wanken','all foundations of the earth are shaken'], ['lo yadeu velo yavinu bachashikhah yithalaku yimotu kol mosdei aretz','they neither know nor understand; they walk in darkness; all earth’s foundations shake'], [['ha','tushen duniya sun girgiza','earth’s foundations are shaken'], ['jam','Dem walk inna darkness','they walk in darkness'], ['es','andan en la oscuridad','they walk in darkness']]),
  row(`“{{pcm}}: you are gods. {{yo}}—{{de}}. {{he}}; I named you children of the Most High.” {{ha}}; {{jam}}; {{sw}}.`,
    ['I don tell una this','I have told you this'], ['ọmọ Ẹni Gíga Jù Lọ ni gbogbo yín','all of you are children of the Most High'], ['ihr seid alle Söhne des Höchsten','you are all sons of the Most High'], ['ani amarti Elohim atem uvnei Elyon kulkhem','I said you are gods and all of you children of the Most High'], [['ha','dukanku yaran Maɗaukaki ne','you are all children of the Most High'], ['jam','Una all be Most High children','you are all children of the Most High'], ['sw','ninyi nyote wana wa Aliye Juu','you are all children of the Most High']]),
  row(`“But {{pcm}}; {{yo}}. {{de}}—your rank won't hold off death, {{he}}.” {{ha}}; {{jam}}.`,
    ['una go die like men','you will die like men'], ['yóò ṣubú bí ọ̀kan àwọn olóyè','will fall like one of the princes'], ['werdet wie Fürsten fallen','will fall like princes'], ['akhen keadam temutun ucheachad hasarim tipolu','but you shall die like men and fall like one of the princes'], [['ha','za ku mutu kamar mutane','you will die like humans'], ['jam','Dem fall like princes','they fall like princes']]),
  row(`God, {{pcm}}! {{yo}}; {{de}}—the nations are yours, {{he}}. {{ha}}; {{jam}}.`,
    ['make you rise judge di earth','may you rise and judge the earth'], ['gbogbo orílẹ̀ èdè jẹ́ tirẹ','all nations belong to you'], ['alle Völker gehören dir','all nations belong to you'], ['kumah Elohim shaftah haaretz ki atah tinchal bechol hagoyim','arise God and judge the earth, for you inherit all nations'], [['ha','ka yi hukunci a duniya','judge the earth'], ['jam','Every nation belong to yuh','every nation belongs to you']]),
];

const voice = [
  `{{pcm}}, {{de}}; there among the gods he {{yo}}—{{he}}, {{fr}}, {{ig}}.`,
  `“How long {{pcm}} and {{yo}}? {{de}}—{{he}}.” Selah. {{fr}}, {{ig}}.`,
  `“{{pcm}} and the fatherless; {{yo}} for the afflicted and needy. {{de}}—{{he}}, {{fr}}, {{ig}}.”`,
  `“{{pcm}}; {{yo}}. {{de}}—get them clear of wicked hands, {{he}}, {{fr}}, {{ig}}.”`,
  `They {{pcm}} and don't understand; {{yo}}, while {{de}}. {{he}}—{{ha}}, {{jam}}, {{es}}.`,
  `“{{pcm}}: you are gods, and {{yo}}. {{de}}—{{he}}, {{ha}}, {{jam}}, {{sw}}.”`,
  `“But {{pcm}} and {{yo}}; {{de}}—no title can stop that fall. {{he}}, {{ha}}, {{jam}}.”`,
  `God, {{pcm}}; {{yo}}, because {{de}}. {{he}}—{{ha}}, {{jam}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 8) throw new Error(`Psalm 82 draft incomplete: ${rows.length}/8 verses`);
writePsalmsDraft(82, rows, 'saved local Psalm 82 (8 verses)');
