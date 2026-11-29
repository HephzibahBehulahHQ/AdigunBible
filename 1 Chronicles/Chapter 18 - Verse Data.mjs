// Provisional original AdigunBible draft from saved bible.zip/bible/1 Chronicles/Chapter 18.txt.
// Names, counts, war losses, offices, and theological claims need independent editorial review.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const rows = [
  r(`After that, {{pcm}}; {{de}}. He took {{yo}} {{he}}; Philistine control of those towns was over.`,
    ['David beat dem Philistines','David defeated the Philistines'], ['Gati àti àwọn ìlú rẹ̀','Gath and its towns'], ['er brachte sie unter seine Herrschaft','he brought them under his rule'], ['miyad haPelishtim lakach David','David took them from Philistine control']),
  r(`David also struck Moab. {{pcm}}; the Moabites {{yo}} and {{de}}. {{he}}—their tribute marked the new rule.`,
    ['Dem Moabites come serve David','the Moabites came to serve David'], ['mú ẹ̀bùn wá sí David','brought gifts to David'], ['wurden ihm zu Dienern','became his servants'], ['Moavim heviu minchah leDavid','the Moabites brought tribute to David']),
  r(`David met Hadarezer, Zobah's king, near Hamath and {{pcm}}. Hadarezer had gone by the Euphrates to {{yo}}; {{de}}. {{he}}.`,
    ['beat am for battle','defeated him in battle'], ['fìdí ìjọba rẹ̀ múlẹ̀','establish his dominion'], ['am Euphrat die Macht festigen','establish power at the Euphrates'], ['Hadarezer melekh Tzovah kalah','Hadarezer king of Zobah was defeated']),
  r(`The haul from Hadarezer was exact: {{pcm}}, {{yo}}, and twenty thousand foot soldiers. {{de}}, but David kept horses enough for a hundred chariots; {{he}}.`,
    ['one thousand war chariots','one thousand war chariots'], ['ẹgbẹ̀rún méje àwọn ẹlẹ́ṣin','seven thousand horsemen'], ['David ließ die Wagenpferde lähmen','David had the chariot horses hamstrung'], ['esrim elef anshei raglim','twenty thousand foot soldiers']),
  r(`Damascus sent Syrians to back Hadarezer. David's army {{pcm}}—{{yo}}. {{de}}; {{he}}. That rescue attempt failed at a heavy human cost.`,
    ['kill twenty two thousand','killed twenty-two thousand'], ['àwọn ará Siria níbẹ̀','Syrians there'], ['aus Damaskus kamen sie helfen','they came from Damascus to help'], ['esrim ushnayim elef naflu','twenty-two thousand fell']),
  r(`David placed {{de}}; {{pcm}} and {{yo}}. {{he}}—the LORD kept David safe wherever he went.`,
    ['dem Syrians serve David','the Syrians served David'], ['mú ẹ̀bùn wá fún un','brought gifts to him'], ['Besatzungen im syrischen Damaskus','garrisons in Syrian Damascus'], ['Adonai hoshia et David','the LORD delivered David']),
  r(`The gold shields belonging to Hadarezer's servants? David {{pcm}}. {{yo}}; {{de}}, {{he}}.`,
    ['carry all dem shields','carried all those shields'], ['ìlú Jerusalẹmu ni opin','the city of Jerusalem was the destination'], ['von Hadarezers Dienern genommen','taken from Hadarezer’s servants'], ['maginei zahav el Yerushalayim','gold shields to Jerusalem']),
  r(`David also brought a huge load of bronze from {{yo}}, both Hadarezer's towns. Later Solomon {{pcm}} with it: {{de}} and the bronze vessels. {{he}}.`,
    ['make di big sea','made the great sea'], ['ìlú Tibhath àti Chun','the cities Tibhath and Chun'], ['das bronzene Meer und Säulen','the bronze sea and pillars'], ['Shlomo asah klei nechoshet','Solomon made bronze vessels']),
  r(`Tou, king of Hamath, heard the news: {{pcm}} had crushed {{yo}}. {{de}} had gone down; {{he}}.`,
    ['David and im army','David and his army'], ['ogun Hadarezer ọba Soba','Hadarezer king of Zobah’s army'], ['das ganze Heer Hadarezers','Hadarezer’s entire army'], ['Tou melekh Chamat shama','Tou king of Hamath heard']),
  r(`So Tou sent his son Hadoram to David. {{pcm}} and congratulated the king for beating Hadarezer, Tou's enemy. He brought {{yo}}; {{de}}, {{he}}.`,
    ['Hadoram ask how e dey','Hadoram asked how he was'], ['ohun èlò wúrà àti fàdákà','articles of gold and silver'], ['auch Gefäße aus Bronze','also vessels of bronze'], ['Hadarezer nilcham beTou hayah','Hadarezer had fought Tou']),
  r(`David {{pcm}} to the LORD with the silver and gold from {{yo}}, Ammon, the Philistines, and Amalek. {{de}}; {{he}}. The tribute was dedicated, not pocketed.`,
    ['dedicate all dem gifts','dedicated all those gifts'], ['ilẹ̀ Edomu àti Moabu','the lands of Edom and Moab'], ['Silber und Gold geweiht','silver and gold dedicated'], ['leAdonai hikdish David otam','David dedicated them to the LORD']),
  r(`Abishai, Zeruiah's son, {{pcm}} in the Valley of Salt. The loss was {{yo}}; {{de}}. {{he}}.`,
    ['strike dem Edomites down','struck down the Edomites'], ['ẹgbẹ̀rún méjìdínlógún àwọn ará Edomu','eighteen thousand Edomites'], ['achtzehntausend Mann im Salztal','eighteen thousand men in the Valley of Salt'], ['Avishai ben Tzeruyah hikah','Abishai son of Zeruiah struck']),
  r(`David placed {{de}}, and {{pcm}}. {{yo}}; {{he}}. The LORD kept David safe wherever he went.`,
    ['dem Edomites serve am','the Edomites served him'], ['Olúwa dá a sí','the LORD preserved him'], ['Besatzungen im Land Edom','garrisons in the land of Edom'], ['Adonai hoshia et David','the LORD delivered David']),
  r(`David ruled {{yo}} and {{pcm}} for all his people. {{de}}; {{he}}. This was kingdom leadership with justice in view, for real.`,
    ['judge dem people fair','judged the people fairly'], ['gbogbo ilẹ̀ àwọn Ísírẹ́lì','all the land of Israel'], ['Recht und Gerechtigkeit geübt','practiced judgment and justice'], ['David malakh al Yisrael','David reigned over Israel']),
  r(`The command structure was clear: {{pcm}} the army, and {{yo}}. {{de}}; {{he}}.`,
    ['Joab Zeruiah pikin lead','Joab son of Zeruiah led'], ['Jehoshafati ọmọ Ahiludi ni akọ̀wé','Jehoshaphat son of Ahilud was recorder'], ['über das Heer gesetzt','set over the army'], ['Yehoshafat ben Achilud mazkir','Jehoshaphat son of Ahilud was recorder']),
  r(`{{yo}}, alongside Abimelech son of Abiathar. {{pcm}}; {{de}}. {{he}}.`,
    ['Shavsha na di scribe','Shavsha was the scribe'], ['Sadoku ọmọ Ahitubu ni àlùfáà','Zadok son of Ahitub was priest'], ['beide dienten als Priester','both served as priests'], ['Avimelekh ben Eviatar kohen','Abimelech son of Abiathar was priest']),
  r(`Benaiah, son of Jehoiada, {{pcm}}: the Cherethites and Pelethites. David's sons {{yo}}; {{de}}. {{he}}.`,
    ['dey command dem guards','commanded those guards'], ['jẹ́ olórí lẹ́gbẹ̀ẹ́ ọba','were chief near the king'], ['bei dem König vorn standen','stood foremost near the king'], ['Benayahu ben Yehoyada al hakreti','Benaiah son of Jehoiada led the Cherethites']),
];
if (rows.length !== 17) throw new Error(`1 Chronicles 18 draft incomplete: ${rows.length}/17 verses`);
const extras = {
  1:['fr','Gath et ses villes furent prises','Gath and its towns were taken'],
  2:['ig','Moab wetara onyinye nye Devid','Moab brought gifts to David'],
  3:['ha','Dauda ya doke Hadarezer','David defeated Hadarezer'],
  4:['jam','a hundred chariot stay','a hundred chariots remained'],
  5:['fr','vingt-deux mille Syriens tombèrent','twenty-two thousand Syrians fell'],
  6:['ig','Onyenweanyị chebere Devid ebe niile','the LORD protected David everywhere'],
  7:['ha','garkuwan zinariya zuwa Urushalima','gold shields to Jerusalem'],
  8:['jam','Solomon mek di bronze sea','Solomon made the bronze sea'],
  9:['fr','Tou apprit la défaite','Tou learned of the defeat'],
  10:['ig','Hadoram keleere eze Devid','Hadoram congratulated King David'],
  11:['ha','ya keɓe kyautai ga Ubangiji','he dedicated gifts to the LORD'],
  12:['jam','eighteen thousand Edomites fall','eighteen thousand Edomites fell'],
  13:['fr','le Seigneur protégeait David','the LORD protected David'],
  14:['ig','ikpe ziri ezi n’Izrel','just judgment in Israel'],
  15:['ha','Yowab ya jagoranci runduna','Joab led the army'],
  16:['jam','Shavsha write di record','Shavsha wrote the record'],
  17:['es','los hijos de David eran jefes','David’s sons were chiefs'],
};
const withExtras = rows.map((row, index) => {
  const extra = extras[index + 1];
  if (!extra) return row;
  const injected = row[0].replace(/([.!?])([’'”"]*)$/, `—{{${extra[0]}}}$1$2`);
  if (injected === row[0]) throw new Error(`1 Chronicles 18 verse ${index + 1}: extra switch not inserted`);
  return [injected, ...row.slice(1), extra];
});
// Swahili joins the Spanish switch in the last verse, completing the rotating pair.
withExtras[16] = [withExtras[16][0].replace(/([.!?])$/, '—{{sw}}$1'), ...withExtras[16].slice(1), ['sw','wana wa Daudi walikuwa wakuu','David’s sons were chiefs']];
export default withExtras;
