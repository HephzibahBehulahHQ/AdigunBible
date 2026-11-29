// Provisional original AdigunBible draft from saved bible.zip/bible/1 Chronicles/Chapter 20.txt.
// Verse 3 reports severe violence and must retain its gravity; giant lineage and combat names need review.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const rows = [
  r(`When the year turned to the season kings went to war, {{pcm}}. His army {{yo}} and closed in on Rabbah. {{de}}; {{he}}—Joab struck and destroyed that city.`,
    ['Joab lead di whole army','Joab led the whole army'], ['ba ilẹ̀ Ámónì jẹ́','devastated the land of Ammon'], ['David blieb in Jerusalem zurück','David remained in Jerusalem'], ['Rabbah naflah biyad Yoav','Rabbah fell by Joab’s hand']),
  r(`{{pcm}} from the Ammonite king's head. It weighed {{yo}} and was {{de}}; {{he}}. He brought a huge amount of spoil out of that city too.`,
    ['David take di crown','David took the crown'], ['taálẹ́ńtì wúrà kan ní ìwọ̀n','one talent of gold in weight'], ['mit kostbaren Steinen besetzt','set with precious stones'], ['al rosh David samuhu','they placed it on David’s head']),
  r(`David {{pcm}} from Rabbah. He {{yo}} with saws, iron harrows, and axes. {{de}}; {{he}}.`,
    ['bring dem people outside','brought the people out'], ['gé àwọn ènìyàn náà','cut those people'], ['in allen ammonitischen Städten ebenso','likewise in all Ammonite towns'], ['David vehaam shavu Yerushalayim','David and the people returned to Jerusalem']),
  r(`Then war with the Philistines flared at Gezer. {{pcm}}, {{yo}}; {{de}}. {{he}}—the Philistines were subdued.`,
    ['Sibbechai Hushathite strike Sippai','Sibbechai the Hushathite struck Sippai'], ['ọmọ ìran àwọn ará òmìrán','a descendant of the giants'], ['bei Geser gegen die Philister','at Gezer against the Philistines'], ['Pelishtim nichneu acharei zot','the Philistines were subdued afterward']),
  r(`Another fight with the Philistines followed. {{pcm}}, {{yo}}; his spear shaft was {{de}}. {{he}}.`,
    ['Elhanan Jair pikin kill Lahmi','Elhanan son of Jair killed Lahmi'], ['arákùnrin Goliati ará Gati','brother of Goliath of Gath'], ['wie ein Weberbaum geformt','shaped like a weaver’s beam'], ['Lachmi achi Golyat haGiti','Lahmi brother of Goliath the Gittite']),
  r(`At Gath, war came again. There stood {{pcm}}, a giant's son with {{yo}} altogether: six on each hand and six on each foot. {{de}}; {{he}}.`,
    ['one man tall well well','one man of great stature'], ['mẹ́rìnlélógún ìka ọwọ́ àti ẹsẹ̀','twenty-four fingers and toes'], ['sechs an jeder Hand','six on each hand'], ['shesh bechol regel veyad','six on each foot and hand']),
  r(`That man {{pcm}}, but {{yo}} killed him. Jonathan was {{de}}; {{he}}. The taunt did not go unanswered.`,
    ['come defy all Israel','came to defy all Israel'], ['Jonatani ọmọ Simea náà','Jonathan son of Shimea'], ['Davids Neffe durch Schimea','David’s nephew through Shimea'], ['Yonatan ben Shimea hikahu','Jonathan son of Shimea struck him']),
  r(`These fighters {{pcm}} in Gath. They fell {{yo}} and by his servants; {{de}}. {{he}}. The account closes on that victory, for real.`,
    ['come from giant family','came from the giant’s family'], ['ní ọwọ́ Dafidi náà','by David’s own hand'], ['durch Davids Diener gefallen','fallen by David’s servants'], ['yelidei harafa beGat naflu','the giant’s offspring in Gath fell']),
];
if (rows.length !== 8) throw new Error(`1 Chronicles 20 draft incomplete: ${rows.length}/8 verses`);
const extras = {
  1:[['fr','Joab assiégea la ville','Joab besieged the city']],
  2:[['fr','la couronne avait des pierres','the crown held stones'],['ig','eze Devid nara okpueze ahụ','King David took that crown']],
  3:[['fr','les gens subirent une violence','the people suffered violence'],['ig','ha laghachiri na Jeruselem','they returned to Jerusalem'],['ha','Dauda ya koma Urushalima','David returned to Jerusalem']],
  4:[['fr','la guerre éclata à Guézer','war broke out at Gezer'],['ig','Sibekai gburu Sipai n’ọgụ','Sibbechai killed Sippai in battle'],['ha','Sibbekai ya kashe Sippai','Sibbechai killed Sippai'],['jam','Philistine dem lose di fight','the Philistines lost the fight']],
  5:[['ig','Lahmi bụ nwanne Golaịat','Lahmi was Goliath’s brother'],['ha','Lahmi ɗan’uwan Goliath ne','Lahmi was Goliath’s brother'],['jam','Elhanan strike Lahmi down','Elhanan struck Lahmi down']],
  6:[['ha','yatsu ashirin da huɗu','twenty-four digits'],['jam','six pon each hand','six on each hand']],
  7:[['jam','Jonathan bring di giant down','Jonathan brought the giant down']],
  8:[['es','cayeron por mano de David','they fell by David’s hand'],['sw','walianguka mbele ya watumishi wake','they fell before his servants']],
};
export default rows.map((row, index) => {
  let text = row[0];
  for (const extra of extras[index + 1] ?? []) {
    const injected = text.replace(/([.!?])([’'”"]*)$/, `—{{${extra[0]}}}$1$2`);
    if (injected === text) throw new Error(`1 Chronicles 20 verse ${index + 1}: extra switch not inserted`);
    text = injected;
  }
  return [text, ...row.slice(1), ...(extras[index + 1] ?? [])];
});
