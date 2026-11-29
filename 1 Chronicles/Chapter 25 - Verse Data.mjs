// Provisional original AdigunBible draft from saved bible.zip/bible/1 Chronicles/Chapter 25.txt.
// Preserve musician names, the twenty-four lot order, and twelve-person groups precisely.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const lead = [
  r(`David and the army captains {{pcm}} from Asaph, Heman, and Jeduthun's sons for temple music. They would {{yo}} with harps, psalteries, and cymbals; {{de}}. {{he}}.`,
    ['set some people apart','set some people apart'], ['sọ àsọtẹ́lẹ̀ pẹ̀lú orin','prophesy with music'], ['Harfen Psalter und Becken','harps, psalteries, and cymbals'], ['Asaf Heman Yedutun laavodah','Asaph, Heman, Jeduthun for service']),
  r(`Under Asaph's direction, {{pcm}}, followed by Joseph, Nethaniah, and Asarelah. They {{yo}} by the king's order; {{de}}. {{he}}.`,
    ['Zaccur start di list','Zaccur began the list'], ['sọ àsọtẹ́lẹ̀ lábẹ́ Àsáfù','prophesied under Asaph'], ['nach des Königs Befehl','by the king’s command'], ['benei Asaf Zakkur Yosef Netanyah Asarelah','Asaph’s sons Zaccur, Joseph, Nethaniah, Asarelah']),
  r(`Jeduthun's line names Gedaliah, Zeri, Jeshaiah, Hashabiah, and Mattithiah; the stated count is six. Under their father, they {{pcm}} to {{yo}} the LORD; {{de}}. {{he}}.`,
    ['prophesy wit di harp','prophesied with the harp'], ['dúpẹ́ kí wọn sì yìn','give thanks and praise'], ['unter ihrem Vater Jedutun','under their father Jeduthun'], ['Yedutun hoda vehallel Adonai','Jeduthun gave thanks and praised the LORD']),
  r(`Heman's sons are named in a long roll: Bukkiah, Mattaniah, Uzziel, Shebuel, Jerimoth, Hananiah, Hanani, Eliathah, Giddalti, Romamtiezer, Joshbekashah, Mallothi, Hothir, and Mahazioth. {{pcm}}; {{yo}}. {{de}}; {{he}}.`,
    ['all dem names dey here','all those names are here'], ['ọmọ Hemani mẹ́rìnlá ni','Heman had fourteen sons'], ['vierzehn Söhne namentlich genannt','fourteen sons named individually'], ['benei Heman arbaah asar','Heman’s sons were fourteen']),
  r(`Those were the sons of Heman, the king's seer for God's words, to {{pcm}}. God gave him {{yo}} and three daughters; {{de}}. {{he}}.`,
    ['lift di horn high','lift up the horn'], ['ọmọkùnrin mẹ́rìnlá ni gan-an','fourteen sons indeed'], ['drei Töchter dazu geschenkt','three daughters also given'], ['Heman chozeh hamelekh bedivrei Elohim','Heman the king’s seer in God’s words']),
  r(`Their father directed them in {{pcm}}, using cymbals, psalteries, and harps in the LORD's house. Asaph, Jeduthun, and Heman followed {{yo}}; {{de}}. {{he}}.`,
    ['song for God house','song for God’s house'], ['àṣẹ ọba nípa orin','the king’s order for music'], ['Becken Psalter und Harfen','cymbals, psalteries, and harps'], ['Asaf Yedutun Heman al hashirim','Asaph, Jeduthun, Heman over the songs']),
  r(`The trained and skilled singers, including their brothers, numbered {{pcm}}. {{yo}} knew the LORD's songs; {{de}}. {{he}}.`,
    ['two hundred eighty eight','two hundred eighty-eight'], ['àwọn tí a kọ́ ní orin','those trained in song'], ['kundige Sänger des Herrn','skilled singers of the LORD'], ['matayim ushmonim ushmonah melummadim','two hundred eighty-eight trained ones']),
  r(`They cast lots for each duty: {{pcm}} together, {{yo}} together. {{de}}; {{he}}. Rank did not bypass the draw.`,
    ['di small and big','the small and the great'], ['akẹ́kọ̀ọ́ pẹ̀lú olùkọ́ náà','student alongside teacher'], ['Lose für jeden Dienst','lots for every duty'], ['goral katan kegadol nafal','the lot fell for small and great']),
  r(`The first lot went to {{pcm}}; {{yo}}, and his sons and brothers numbered twelve. {{de}}; {{he}}.`,
    ['Joseph from Asaph line','Joseph from Asaph’s line'], ['Gedalaya gba ìpín kejì','Gedaliah received the second lot'], ['zwölf in Gedaljas Gruppe','twelve in Gedaliah’s group'], ['goral rishon leYosef sheni leGedalyah','first lot Joseph, second Gedaliah']),
];
const lotData = [
  ['third','Zaccur','ẹ̀kẹta','shlishi'], ['fourth','Izri','ẹ̀kẹrin','revii'],
  ['fifth','Nethaniah','ẹ̀karùnún','chamishi'], ['sixth','Bukkiah','ẹ̀kẹfà','shishi'],
  ['seventh','Jesharelah','ẹ̀keje','shevii'], ['eighth','Jeshaiah','ẹ̀kẹjọ','shmini'],
  ['ninth','Mattaniah','ẹ̀kẹsànán','tshii'], ['tenth','Shimei','ẹ̀kẹwàá','asiri'],
  ['eleventh','Azareel','kọkànlá','achad asar'], ['twelfth','Hashabiah','kejìlá','shneim asar'],
  ['thirteenth','Shubael','kẹtàlá','shloshah asar'], ['fourteenth','Mattithiah','kẹrìnlá','arbaah asar'],
  ['fifteenth','Jeremoth','kẹẹ̀ẹ́dógún','chamishah asar'], ['sixteenth','Hananiah','kẹrìndínlógún','shishah asar'],
  ['seventeenth','Joshbekashah','kẹtàdínlógún','shivah asar'], ['eighteenth','Hanani','kejìdínlógún','shmonah asar'],
  ['nineteenth','Mallothi','kọkàndínlógún','tishah asar'], ['twentieth','Eliathah','ogún','esrim'],
  ['twenty-first','Hothir','kọkànlélógún','esrim veechad'], ['twenty-second','Giddalti','kejìlélógún','esrim ushnayim'],
  ['twenty-third','Mahazioth','kẹtàlélógún','esrim ushloshah'], ['twenty-fourth','Romamtiezer','kẹrìnlélógún','esrim vearbaah'],
];
const lots = lotData.map(([ordinal, name, yoOrdinal, heOrdinal]) => r(
  `Next turn: {{pcm}}; {{yo}}. {{de}}; {{he}}. His sons and brothers made twelve in this group.`,
  [`${ordinal} draw pick ${name}`,`the ${ordinal} draw chose ${name}`],
  [`ìpín ${yoOrdinal} jẹ́ ti ${name}`,`the ${ordinal} portion belonged to ${name}`],
  [`${name} mit Söhnen und Brüdern`,`${name} with sons and brothers`],
  [`goral ${heOrdinal} le${name} nafal`,`the ${ordinal} lot fell to ${name}`],
));
const rows = [...lead, ...lots];
if (rows.length !== 31) throw new Error(`1 Chronicles 25 draft incomplete: ${rows.length}/31 verses`);
const extras = {
  1:['fr','les musiciens furent consacrés','the musicians were set apart'],
  2:['ig','ụmụ Asaf buru amụma','Asaph’s sons prophesied'],
  3:['ha','Jedutun ya yaba Ubangiji','Jeduthun praised the LORD'],
  4:['jam','Heman get fourteen sons','Heman had fourteen sons'],
  5:['fr','trois filles furent données','three daughters were given'],
  6:['ig','abụ dị n’ụlọ Onyenweanyị','song in the LORD’s house'],
  7:['ha','mawaƙa ɗari biyu da tamanin da takwas','two hundred eighty-eight singers'],
  8:['jam','teacher an student draw lots','teacher and student drew lots'],
  9:['fr','Joseph ouvrit les tours','Joseph opened the turns'],
  10:['ig','Zakọ nwetara nke atọ','Zaccur received the third'],
  11:['ha','Izri ya samu na huɗu','Izri received the fourth'],
  12:['jam','Nethaniah get fifth turn','Nethaniah got the fifth turn'],
  13:['fr','Bukkija reçut le sixième','Bukkiah received the sixth'],
  14:['ig','Jesharela nwetara nke asaa','Jesharelah received the seventh'],
  15:['ha','Yeshaya ya samu na takwas','Jeshaiah received the eighth'],
  16:['jam','Mattaniah get ninth turn','Mattaniah got the ninth turn'],
  17:['es','Simei recibió el décimo turno','Shimei received the tenth turn'],
  18:['sw','Azareeli alipata zamu ya kumi na moja','Azareel received the eleventh turn'],
};
export default rows.map((row, index) => {
  const extra = extras[index + 1];
  if (!extra) return row;
  const injected = row[0].replace(/([.!?])([’'”"]*)$/, `—{{${extra[0]}}}$1$2`);
  if (injected === row[0]) throw new Error(`1 Chronicles 25 verse ${index + 1}: extra switch not inserted`);
  return [injected, ...row.slice(1), extra];
});
