// Provisional original AdigunBible draft from saved bible.zip/bible/1 Chronicles/Chapter 19.txt.
// Preserve the messengers' shame, Ammonite suspicion, battle positions, and exact casualty counts.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const rows = [
  r(`After that, {{pcm}} in Ammon. His son {{yo}}; {{de}}. {{he}}—the crown changed hands.`,
    ['King Nahash don die','King Nahash had died'], ['jókòó lórí ìtẹ́ baba rẹ̀','sat on his father’s throne'], ['sein Sohn wurde König','his son became king'], ['beno malakh tachtav baAmmon','his son reigned instead in Ammon']),
  r(`David remembered that Nahash had {{yo}}, so he said, “{{pcm}} to his son Hanun.” He sent messengers {{de}} over his father's death; {{he}}.`,
    ['We go show am kindness','we will show him kindness'], ['ṣe rere sí mi tẹ́lẹ̀','shown kindness to me before'], ['zum Trost des Trauernden','to comfort the mourner'], ['David shalach malakhim el Chanun','David sent messengers to Hanun']),
  r(`Ammon's leaders got in Hanun's ear: “You think David's men came to honor your father? {{pcm}}! {{yo}}, then bring the land down.” {{de}}; {{he}}. Their suspicion took over.`,
    ['Dem no come comfort','they did not come to comfort'], ['wọ́n wá ṣàwárí ilẹ̀ wa','they came to spy out our land'], ['das Land auszukundschaften gekommen','come to reconnoiter the land'], ['meraglim hem baaretz hamaam','they are spies in the land of Ammon']),
  r(`Hanun seized David's servants: {{pcm}}. He shaved them, {{yo}} near their buttocks, and sent them away. {{de}}; {{he}}. The humiliation was deliberate.`,
    ['grab dem men harshly','seized the men harshly'], ['gé aṣọ wọn ní àárín','cut their garments in the middle'], ['die Bärte abscheren lassen','had their beards shaved'], ['Chanun shalach otam bevushah','Hanun sent them away in shame']),
  r(`When David heard how his men had been treated, he sent someone to meet them. {{pcm}}, so the king said, “{{yo}}; then return.” {{de}}; {{he}}.`,
    ['Dem men shame well well','the men felt deep shame'], ['ẹ dúró ní Jeriko títí irùngbọ̀n yín yóò fi dàgbà','stay in Jericho until your beards grow'], ['bis die Bärte nachwachsen','until the beards grow back'], ['shvu biYericho ad zakan','remain in Jericho until a beard grows']),
  r(`Ammon realized {{yo}}. Hanun and his people sent {{pcm}} to hire chariots and riders from Mesopotamia, Syrian Maachah, and Zobah. {{de}}; {{he}}.`,
    ['one thousand silver talents','one thousand talents of silver'], ['wọ́n di ohun ìríra sí David','they became detestable to David'], ['Streitwagen und Reiter angeworben','hired chariots and horsemen'], ['elef kikar kesef shalchu','they sent a thousand talents of silver']),
  r(`They hired {{pcm}} and the king of Maachah with his people. That force {{yo}}; Ammon's men gathered from their towns for battle. {{de}}; {{he}}.`,
    ['thirty two thousand chariots','thirty-two thousand chariots'], ['pàgọ́ sí iwájú Medeba','camped before Medeba'], ['der König von Maacha kam','the king of Maachah came'], ['bnei Ammon neesfu lamilchamah','the Ammonites gathered for battle']),
  r(`David heard the move and {{pcm}} with the entire mighty force. {{yo}} went with him; {{de}}. {{he}}.`,
    ['send Joab go face dem','sent Joab to face them'], ['àwọn jagunjagun alágbára gbogbo','all the mighty warriors'], ['das ganze tapfere Heer','the whole brave army'], ['David shalach et Yoav','David sent Joab']),
  r(`Ammon's troops {{yo}} at the city gate. The allied kings stood separately {{de}}; {{pcm}} in the open. {{he}}.`,
    ['dem kings stand afar','the kings stood apart'], ['ṣètò ogun ní ẹnu-ọ̀nà','arrayed for battle at the gate'], ['draußen auf dem Feld','out in the field'], ['malakhim levadam basadeh amdu','the kings stood alone in the field']),
  r(`Joab saw the lines {{pcm}}, front and back. He chose Israel's best and {{yo}} against the Syrians; {{de}}. {{he}}.`,
    ['dey close around am','were closing around him'], ['to wọ́n sí ìjà','arrayed them for battle'], ['gegen die Syrer aufgestellt','positioned against the Syrians'], ['Yoav bachar mibcharei Yisrael','Joab chose Israel’s elite']),
  r(`The rest went under {{yo}}. {{pcm}}; {{de}}. {{he}}.`,
    ['dem go face Ammon','they faced Ammon'], ['Abisai arákùnrin rẹ̀ ní àṣẹ','Abishai his brother’s command'], ['gegen die Ammoniter aufgestellt','arrayed against the Ammonites'], ['Avishai achiv al haam','his brother Abishai led the people']),
  r(`Joab told his brother, “If the Syrians {{pcm}}, come help me. If Ammon {{yo}}, I will help you.” {{de}}; {{he}}. They had each other's back.`,
    ['too strong for me','are too strong for me'], ['bá lágbára ju ìwọ lọ','are stronger than you'], ['dann helfe ich dir','then I will help you'], ['im chazku alekha azarti','if they overpower you, I help']),
  r(`Joab kept going: “{{pcm}}. Let us act bravely for our people and {{yo}}; the LORD will do {{de}}. {{he}}.” His courage still left the outcome with God.`,
    ['Make we stand strong','let us stand strong'], ['àwọn ìlú Ọlọ́run wa','the cities of our God'], ['was gut in seinen Augen ist','what is good in his eyes'], ['Adonai yaaseh hatov beenav','the LORD will do what is good in his sight']),
  r(`Joab and his men {{pcm}} against the Syrians. {{yo}}; {{de}}. {{he}}—the first line broke and ran.`,
    ['move in for battle','moved in for battle'], ['àwọn ará Siria sá lọ','the Syrians fled'], ['vor ihm die Flucht ergriffen','took flight before him'], ['Aram nasu mipnei Yoav','Syria fled before Joab']),
  r(`When Ammon saw the Syrians retreat, {{pcm}} from Abishai into the city. Joab {{yo}} afterward; {{de}}. {{he}}.`,
    ['dem too run away','they too ran away'], ['padà sí ìlú Jerusalẹmu','returned to the city Jerusalem'], ['zogen sich in die Stadt zurück','withdrew into the city'], ['Yoav shav el Yerushalayim','Joab returned to Jerusalem']),
  r(`The Syrians knew Israel had beaten them, so they summoned support {{de}}. {{pcm}} from beyond the river; {{yo}}. {{he}}.`,
    ['Shophach lead dem soldiers','Shophach led the soldiers'], ['ọ̀gá ogun Hadarezer ni','was Hadarezer’s army commander'], ['von jenseits des Flusses','from beyond the river'], ['Shofach sar tzeva Hadarezer','Shophach commanded Hadarezer’s army']),
  r(`When David heard, he gathered {{yo}}, crossed the Jordan, and {{pcm}} against the Syrians. {{de}}; {{he}}. They fought him there.`,
    ['set battle line sharp','set the battle line firmly'], ['gbogbo àwọn ọmọ Ísírẹ́lì','all the children of Israel'], ['über den Jordan gezogen','crossed the Jordan'], ['David arakh milchamah baAram','David arrayed battle against Syria']),
  r(`The Syrians fled. David's side struck {{pcm}} from their chariots and {{yo}}; Shophach, the commander, was killed too. {{de}}; {{he}}.`,
    ['seven thousand chariot fighters','seven thousand chariot fighters'], ['ẹgbẹ̀rún ogójì ọmọ ogun ẹlẹ́sẹ̀','forty thousand foot soldiers'], ['Schofach der Heerführer fiel','Shophach the army commander fell'], ['Shofach sar hatzava met','Shophach commander of the army died']),
  r(`Hadarezer's servants saw that Israel had won, so {{pcm}} with David and became his servants. {{yo}}; {{de}}. {{he}}.`,
    ['dem come make peace','they came to make peace'], ['àwọn ará Siria kò ràn Ámónì lọ́wọ́ mọ́','the Syrians did not help Ammon anymore'], ['keine Hilfe für Ammon mehr','no more aid for Ammon'], ['Aram lo osfu laazor Ammon','Syria did not again help Ammon']),
];
if (rows.length !== 19) throw new Error(`1 Chronicles 19 draft incomplete: ${rows.length}/19 verses`);
const extras = {
  1:['fr','le fils régna après Nahash','the son reigned after Nahash'],
  2:['ig','Devid zitere ndị ozi nkasiobi','David sent messengers of comfort'],
  3:['ha','shugabanni sun zargi jakadun','the leaders suspected the envoys'],
  4:['jam','dem shave di men beard','they shaved the men’s beards'],
  5:['fr','attendez encore à Jéricho','wait longer at Jericho'],
  6:['ig','ha goro ndị agha ọzọ','they hired additional troops'],
  7:['ha','suka kafa sansani a Medeba','they camped at Medeba'],
  8:['jam','David send Joab wid warriors','David sent Joab with warriors'],
  9:['fr','les rois restaient au champ','the kings remained in the field'],
  10:['ig','Joab họpụtara ndị agha Izrel','Joab selected Israel’s warriors'],
  11:['ha','Abishai ya jagoranci sauran','Abishai led the rest'],
  12:['jam','we help one another','we help each other'],
  13:['fr','courage pour notre peuple','courage for our people'],
  14:['ig','ndị Siria gbara ọsọ','the Syrians fled'],
  15:['ha','Ammonawa suka gudu cikin birni','the Ammonites fled into the city'],
  16:['jam','Shophach lead di river soldiers','Shophach led the soldiers beyond the river'],
  17:['es','David cruzó el Jordán','David crossed the Jordan'],
  18:['sw','askari wa miguu elfu arobaini','forty thousand foot soldiers'],
};
export default rows.map((row, index) => {
  const extra = extras[index + 1];
  if (!extra) return row;
  const injected = row[0].replace(/([.!?])([’'”"]*)$/, `—{{${extra[0]}}}$1$2`);
  if (injected === row[0]) throw new Error(`1 Chronicles 19 verse ${index + 1}: extra switch not inserted`);
  return [injected, ...row.slice(1), extra];
});
