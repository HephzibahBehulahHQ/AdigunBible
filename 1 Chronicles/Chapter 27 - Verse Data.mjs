// Provisional original AdigunBible draft from saved bible.zip/bible/1 Chronicles/Chapter 27.txt.
// Preserve all monthly captains, tribal leaders, property stewards, and counts in order.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const lead = [
  r(`Israel's family chiefs, thousand- and hundred-commanders, and officers {{pcm}} by month all year. Each course held {{yo}}; {{de}}. {{he}}.`,
    ['rotate to serve king','rotated to serve the king'], ['ẹgbẹ̀rún mẹ́rìnlélógún ọmọ ogun','twenty-four thousand soldiers'], ['jeden Monat eine Abteilung','one division each month'], ['esrim vearbaah elef lamishmar','twenty-four thousand per course']),
  r(`In the first month, {{pcm}}—Zabdiel's son. His course had {{yo}}; {{de}}. {{he}}.`,
    ['Jashobeam lead di men','Jashobeam led the men'], ['ẹgbẹ̀rún mẹ́rìnlélógún ọmọ ogun','twenty-four thousand soldiers'], ['im ersten Monat eingesetzt','assigned in the first month'], ['Yashovam ben Zavdiel rishon','Jashobeam son of Zabdiel first']),
  r(`This first-month commander came from {{pcm}}. He was {{yo}}; {{de}}. {{he}}.`,
    ['Perez own family line','Perez’s own family line'], ['olórí àwọn ọ̀gágun gbogbo','chief over all army captains'], ['im ersten Monat führend','leading in the first month'], ['benei Peretz rosh hakatzinim','Perez’s descendants chief of commanders']),
  r(`For month two, {{pcm}}, with Mikloth also ruling in his course. {{yo}} served there; {{de}}. {{he}}.`,
    ['Dodai Ahohite take command','Dodai the Ahohite took command'], ['ẹgbẹ̀rún mẹ́rìnlélógún ọmọ ogun','twenty-four thousand soldiers'], ['Miklot ebenfalls als Führer','Mikloth also as leader'], ['Dodai haAchochi bachodesh hasheni','Dodai the Ahohite in the second month']),
  r(`{{pcm}}—son of Jehoiada, a chief priest. {{yo}} served under him; {{de}}. {{he}}.`,
    ['Benaiah lead di third','Benaiah led the third'], ['ẹgbẹ̀rún mẹ́rìnlélógún ọmọ ogun','twenty-four thousand soldiers'], ['im dritten Monat kommandiert','commanded in the third month'], ['Benayahu ben Yehoyada hashlishi','Benaiah son of Jehoiada third']),
  r(`This Benaiah was {{pcm}} and over the Thirty. His son {{yo}} served within his course; {{de}}. {{he}}.`,
    ['strong among di Thirty','mighty among the Thirty'], ['Amisabadi ọmọ rẹ̀ náà','Ammizabad his son too'], ['über den Dreißig stehend','standing over the Thirty'], ['Amizavad beno bemachlakto hayah','Ammizabad his son was in his course']),
  r(`{{pcm}}—Joab's brother—was fourth-month captain, then his son Zebadiah after him. {{yo}} filled the course; {{de}}. {{he}}.`,
    ['Asahel for month four','Asahel for month four'], ['ẹgbẹ̀rún mẹ́rìnlélógún ọmọ ogun','twenty-four thousand soldiers'], ['Sebadja sein Sohn danach','Zebadiah his son afterward'], ['Asahel achi Yoav revii','Asahel brother of Joab fourth']),
];
const monthData = [
  ['fifth','Shamhuth','the Izrahite','karùnún','fünften','chamishi'],
  ['sixth','Ira','son of Ikkesh the Tekoite','kẹfà','sechsten','shishi'],
  ['seventh','Helez','the Pelonite of Ephraim','keje','siebten','shevii'],
  ['eighth','Sibbecai','the Hushathite of the Zarhites','kẹjọ','achten','shmini'],
  ['ninth','Abiezer','the Anetothite of Benjamin','kẹsànán','neunten','tshii'],
  ['tenth','Maharai','the Netophathite of the Zarhites','kẹwàá','zehnten','asiri'],
  ['eleventh','Benaiah','the Pirathonite of Ephraim','kọkànlá','elften','achad asar'],
  ['twelfth','Heldai','the Netophathite of Othniel','kejìlá','zwölften','shneim asar'],
];
const months = monthData.map(([ordinal, name, family, yoOrdinal, deOrdinal, heOrdinal]) => r(
  `{{pcm}}—${family}. {{yo}} were in his course; {{de}}. {{he}}.`,
  [`${name} lead di ${ordinal} month`,`${name} led the ${ordinal} month`],
  [`ẹgbẹ̀rún mẹ́rìnlélógún lábẹ́ ${name}`,`twenty-four thousand under ${name}`],
  [`im ${deOrdinal} Monat geführt`,`led in the ${ordinal} month`],
  [`${name} rosh bachodesh ${heOrdinal}`,`${name} chief in the ${ordinal} month`],
));
const tail = [
  r(`The tribal leadership roll starts: Reuben had {{pcm}}, Zichri's son; for Simeon, {{yo}}. {{de}}; {{he}}.`,
    ['Eliezer for dis tribe','Eliezer for this tribe'], ['Ṣefataya ọmọ Maaka ni','Shephatiah son of Maachah'], ['zwei Stammesführer hier genannt','two tribal leaders named here'], ['Eliezer ben Zichri liReuven','Eliezer son of Zichri for Reuben']),
  r(`For the Levites, {{pcm}}—Kemuel's son; for Aaron's descendants, {{yo}}. {{de}}; {{he}}.`,
    ['Hashabiah lead di Levites','Hashabiah led the Levites'], ['Sadoku fún ìdílé Aaroni','Zadok for Aaron’s line'], ['Kemuel war sein Vater','Kemuel was his father'], ['Chashavyah ben Kemuel Levi','Hashabiah son of Kemuel for Levi']),
  r(`Judah had {{pcm}}, a brother of David; for Issachar, {{yo}}. {{de}}; {{he}}.`,
    ['Elihu for Judah tribe','Elihu for Judah’s tribe'], ['Omri ọmọ Mikaeli ni','Omri son of Michael'], ['Davids Bruder aus Juda','David’s brother from Judah'], ['Omri ben Mikhael liYissachar','Omri son of Michael for Issachar']),
  r(`For Zebulun, {{pcm}}—Obadiah's son; for Naphtali, {{yo}}. {{de}}; {{he}}.`,
    ['Ishmaiah lead Zebulun people','Ishmaiah led Zebulun’s people'], ['Jerimoti ọmọ Asirieli ni','Jerimoth son of Azriel'], ['zwei Stämme mit Vorstehern','two tribes with leaders'], ['Yirmot ben Azriel leNaftali','Jerimoth son of Azriel for Naphtali']),
  r(`For Ephraim, {{pcm}}—Azaziah's son; for Manasseh's half, {{yo}}. {{de}}; {{he}}.`,
    ['Hoshea lead Ephraim people','Hoshea led Ephraim’s people'], ['Joeli ọmọ Pedaya ni','Joel son of Pedaiah'], ['Manasses halber Stamm dabei','Manasseh’s half tribe included'], ['Hoshea ben Azazyahu leEfrayim','Hoshea son of Azaziah for Ephraim']),
  r(`For Manasseh's half in Gilead, {{pcm}}—Zechariah's son; for Benjamin, {{yo}}. {{de}}; {{he}}.`,
    ['Iddo for Gilead side','Iddo for the Gilead side'], ['Jaasiẹli ọmọ Abineri ni','Jaasiel son of Abner'], ['halber Stamm in Gilead','the half tribe in Gilead'], ['Ido ben Zekharyah leGilead','Iddo son of Zechariah for Gilead']),
  r(`For Dan, {{pcm}}—Jeroham's son. {{yo}} closes the tribal roll; {{de}}. {{he}}.`,
    ['Azareel lead Dan tribe','Azareel led Dan’s tribe'], ['àwọn olórí ẹ̀yà Ísírẹ́lì','the leaders of Israel’s tribes'], ['Jeroham war sein Vater','Jeroham was his father'], ['Azarel ben Yerocham leDan','Azareel son of Jeroham for Dan']),
  r(`David did not count {{pcm}}. The LORD had promised to make Israel {{yo}}; {{de}}. {{he}}. He left that younger group out.`,
    ['people twenty and under','people aged twenty and under'], ['bí ìràwọ̀ ojú ọ̀run','like stars in the heavens'], ['unzählbar wie die Himmelssterne','uncountable like heaven’s stars'], ['lo safar ben esrim umatah','he did not count those twenty and under']),
  r(`Joab, Zeruiah's son, began {{pcm}} but never finished. Wrath struck Israel, and the count {{yo}} in David's royal chronicle; {{de}}. {{he}}.`,
    ['to count dem people','to count the people'], ['kò wọ inú ìwé','did not enter the book'], ['Zählung nicht zu Ende geführt','census not carried to completion'], ['charon al Yisrael ba','wrath came upon Israel']),
  r(`Azmaveth, Adiel's son, handled {{pcm}}; Jehonathan, Uzziah's son, managed storehouses in fields, cities, villages, and forts. {{yo}} were spread across the land; {{de}}. {{he}}.`,
    ['di king own treasury','the king’s own treasury'], ['àwọn ilé ìṣúra ní gbogbo ibi','storehouses in every place'], ['auf Feldern und Städten','in fields and cities'], ['Azmavet ben Adiel al haotzrot','Azmaveth son of Adiel over the treasuries']),
  r(`Ezri, Chelub's son, {{pcm}} who tilled the land. {{yo}} were his charge; {{de}}. {{he}}.`,
    ['lead di field workers','led the field workers'], ['àwọn alágbẹ̀ ilẹ̀ náà','the cultivators of the land'], ['Arbeiter beim Ackerbau beaufsichtigt','supervised workers in farming'], ['Ezri ben Keluv al haovdim','Ezri son of Chelub over workers']),
  r(`Shimei the Ramathite oversaw {{pcm}}. Zabdi the Shiphmite handled {{yo}}; {{de}}. {{he}}.`,
    ['all dem vineyard vines','all those vineyard vines'], ['èso àjàrà fún ọtí-wáìnì','grapes for wine'], ['Erträge für die Weinkeller','produce for the wine cellars'], ['Shimi haRamati al hakeramim','Shimei the Ramathite over vineyards']),
  r(`Baal-hanan the Gederite watched {{pcm}} in the lowlands; Joash managed {{yo}}. {{de}}; {{he}}.`,
    ['olive and sycamore trees','olive and sycamore trees'], ['àwọn ilé ìṣúra òróró','the oil storehouses'], ['in der Niederung gewachsen','grown in the lowland'], ['Yoash al otzrot hashemen','Joash over the oil stores']),
  r(`Shitrai the Sharonite oversaw {{pcm}} in Sharon; Shaphat, Adlai's son, managed {{yo}}. {{de}}; {{he}}.`,
    ['di cattle grazing there','the cattle grazing there'], ['agbo màlúù inú àfonífojì','herds of cattle in the valleys'], ['Herden in den Tälern','herds in the valleys'], ['Shitrai haSharoni al habakar','Shitrai the Sharonite over cattle']),
  r(`Obil the Ishmaelite handled {{pcm}}; Jehdeiah the Meronothite handled {{yo}}. {{de}}; {{he}}.`,
    ['all dem camel herds','all those camel herds'], ['àwọn kẹ́tẹ́kẹ́tẹ́ ọba náà','the king’s donkeys'], ['Esel unter Jehdejas Aufsicht','donkeys under Jehdeiah’s care'], ['Ovil haYishmaeli al hagemalim','Obil the Ishmaelite over camels']),
  r(`Jaziz the Hagerite oversaw {{pcm}}. All these men {{yo}} of David; {{de}}. {{he}}.`,
    ['di king own flocks','the king’s own flocks'], ['ṣàkóso gbogbo ohun ìní','managed all the possessions'], ['Verwalter von Davids Besitz','stewards of David’s property'], ['Yaziz haHagri al hatzon','Jaziz the Hagerite over the flocks']),
  r(`Jonathan, David's uncle, was {{pcm}} and a scribe; Jehiel, Hachmoni's son, attended {{yo}}. {{de}}; {{he}}.`,
    ['one wise royal counselor','a wise royal counselor'], ['àwọn ọmọ ọba náà','the king’s sons'], ['mit den Königssöhnen betraut','entrusted with the king’s sons'], ['Yonatan dod David yoetz','Jonathan David’s uncle was counselor']),
  r(`Ahithophel served as {{pcm}}; Hushai the Archite was {{yo}}. {{de}}; {{he}}.`,
    ['di king own adviser','the king’s own adviser'], ['ọ̀rẹ́ tímọ́tímọ́ ti ọba','the king’s close companion'], ['Huschai aus Archi stammte','Hushai came from Archi'], ['Achitofel yoetz Chushai rea','Ahithophel counselor, Hushai companion']),
  r(`After Ahithophel, {{pcm}}, Benaiah's son, and Abiathar advised. The army commander was {{yo}}; {{de}}. {{he}}.`,
    ['Jehoiada for counsel next','Jehoiada next in counsel'], ['Joabu olórí àwọn ọmọ ogun','Joab commander of the army'], ['Abiatar ebenfalls danach genannt','Abiathar also named afterward'], ['Yoav sar tzeva hamelekh','Joab commander of the king’s army']),
];
const rows = [...lead, ...months, ...tail];
if (rows.length !== 34) throw new Error(`1 Chronicles 27 draft incomplete: ${rows.length}/34 verses`);
const extras = {
  1:['fr','chaque mois comptait vingt-quatre mille','each month counted twenty-four thousand'],
  2:['ig','Jashobeam duuru n’ọnwa mbụ','Jashobeam served in the first month'],
  3:['ha','zuriyar Perez ta jagoranta','Perez’s descendants led'],
  4:['jam','Dodai lead di second month','Dodai led the second month'],
  5:['fr','Benaja commanda le troisième','Benaiah commanded the third'],
  6:['ig','Ammizabad bụ nwa Benaya','Ammizabad was Benaiah’s son'],
  7:['ha','Asahel ya jagoranci na huɗu','Asahel led the fourth'],
  8:['jam','Shamhuth take fifth turn','Shamhuth took the fifth turn'],
  9:['fr','Ira dirigea le sixième','Ira led the sixth'],
  10:['ig','Helez nwetara ọnwa nke asaa','Helez received the seventh month'],
  11:['ha','Sibbekai ya jagoranci na takwas','Sibbecai led the eighth'],
  12:['jam','Abiezer take ninth turn','Abiezer took the ninth turn'],
  13:['fr','Maharai dirigea le dixième','Maharai led the tenth'],
  14:['ig','Benaya nwetara ọnwa nke iri na otu','Benaiah received the eleventh month'],
  15:['ha','Heldai ya jagoranci na goma sha biyu','Heldai led the twelfth'],
  16:['jam','Eliezer an Shephatiah lead','Eliezer and Shephatiah led'],
  17:['es','Sadoc dirigía a los aronitas','Zadok led the Aaronites'],
  18:['sw','Omri aliongoza kabila la Isakari','Omri led the tribe of Issachar'],
};
export default rows.map((row, index) => {
  const extra = extras[index + 1];
  if (!extra) return row;
  const injected = row[0].replace(/([.!?])([’'”"]*)$/, `—{{${extra[0]}}}$1$2`);
  if (injected === row[0]) throw new Error(`1 Chronicles 27 verse ${index + 1}: extra switch not inserted`);
  return [injected, ...row.slice(1), extra];
});
