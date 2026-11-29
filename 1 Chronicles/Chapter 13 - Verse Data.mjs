// Provisional local draft from saved bible.zip/bible/1 Chronicles/Chapter 13.txt.
// The ark narrative and Uzza's death require solemn source, voice, language, and reader review.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const rows = [
  r(`David {{pcm}} the commanders of thousands and hundreds, {{yo}}. {{de}}; {{he}}; {{fr}}; {{es}}. The plan began with counsel, for real.`,
    ['come reason wit all','consulted with all'], ['àwọn olórí gbogbo wọn náà','all their leaders too'], ['mit den Befehlshabern gesprochen','spoke with the commanders'], ['David noatz im hasarim','David consulted with the leaders']),
  r(`David told Israel's assembly, “If {{pcm}} and {{yo}}, let's call our kin across Israel, plus priests and Levites {{de}}; {{he}}.” {{ig}}; {{sw}}. He wanted them gathered together, for real.`,
    ['una think am good','you think it good'], ['Olúwa Ọlọ́run wa fọwọ́ sí i','the LORD our God approves it'], ['in ihren Städten und Vororten','in their towns and suburbs'], ['achenu bechol eretz Yisrael','our kin throughout Israel’s land']),
  r(`“Then {{pcm}} God's ark to us; {{yo}} in Saul's days.” {{de}}; {{he}}; {{ha}}. David named the neglected inquiry, for real.`,
    ['make we bring back','let us bring back'], ['a kò béèrè lọ́dọ̀ rẹ̀','we did not inquire at it'], ['die Lade unseres Gottes','the ark of our God'], ['bimei Shaul lo derashnu','in Saul’s days we did not seek it']),
  r(`The assembly {{pcm}} together: {{yo}}. {{de}}; {{he}}; {{jam}}. All the people judged the plan right, for real.`,
    ['come agree say yes','agreed and said yes'], ['ó tọ́ lójú gbogbo ènìyàn','it was right in everyone’s eyes'], ['das ganze Volk stimmte zu','all the people agreed'], ['kol hakahal amru ken','the whole assembly said yes']),
  r(`David {{pcm}} from Shihor by Egypt {{yo}} Hamath, to bring God's ark {{de}}. {{he}}; {{fr}}. The gathering stretched across the land, for real.`,
    ['come gather all Israel','gathered all Israel'], ['títí dé ẹnu ọ̀nà','as far as the entrance to'], ['aus Kirjat Jearim zurück','back from Kirjath-jearim'], ['miShichor ad Chamat hem','from Shihor to Hamath']),
  r(`David and Israel {{pcm}} Baalah, that is Kirjath-jearim in Judah, for {{yo}}. The LORD {{de}}; {{he}}; {{ig}}. His name was called over it, for real.`,
    ['come go up to','went up to'], ['mú àpótí Ọlọ́run wá','bring the ark of God'], ['thront zwischen den Cherubim','is enthroned between the cherubim'], ['shem Adonai nikra aleha','the LORD’s name is called over it']),
  r(`They {{pcm}} a new cart out of Abinadab's house; {{yo}}. {{de}}; {{he}}; {{ha}}. Uzza and Ahio drove, for real.`,
    ['come put di ark of God pon','put God’s ark on'], ['àwọn méjì náà ń darí','the two men drove it'], ['ein neuer Wagen war','it was a new cart'], ['Uzza veAchyo nahagu bah','Uzza and Ahio drove it']),
  r(`David and all Israel {{pcm}} before God {{yo}}. Harps, lyres, hand drums, cymbals, and trumpets {{de}}; {{he}}; {{jam}}. They played with full strength, for real.`,
    ['come play wit strength','played with strength'], ['pẹ̀lú orin ìyìn ńlá','with great praise-song'], ['alle Instrumente erklangen zusammen','all instruments sounded together'], ['lifnei haElohim nigenu hem','they played before God']),
  r(`At Chidon's threshing floor, {{pcm}}; Uzza {{yo}} to steady the ark. {{de}}; {{he}}; {{fr}}. The stumble set off a fearful moment.`,
    ['di oxen come stumble','the oxen stumbled'], ['na ọwọ́ rẹ̀ sí i','extended his hand toward it'], ['an der Tenne Chidons','at Chidon’s threshing floor'], ['Uzza shalach yado laaron','Uzza reached his hand toward the ark']),
  r(`The LORD's anger {{pcm}} because his hand touched the ark; {{yo}} before God. {{de}}; {{he}}; {{ig}}. This death is reported without softening it.`,
    ['come blaze against Uzza','blazed against Uzza'], ['ó sì kú níbẹ̀','and he died there'], ['wegen der Berührung geschlagen','struck because of the touch'], ['Adonai hikkah et Uzza','the LORD struck Uzza']),
  r(`David {{pcm}} at the LORD's breach against Uzza; {{yo}} Perez-uzza. {{de}}; {{he}}; {{ha}}. That place kept the name, for real.`,
    ['come feel real vex','felt deeply displeased'], ['wọ́n pe ibi náà ní','they called that place'], ['wegen des göttlichen Einbruchs','because of the divine breach'], ['Peretz Uzza shemo ad hayom','Perez-uzza is its name to this day']),
  r(`David {{pcm}} that day and asked, “{{yo}} God's ark home to me?” {{de}}; {{he}}; {{jam}}. His fear stopped the procession.`,
    ['come fear God deeply','feared God deeply'], ['báwo ni mo ṣe mú','how shall I bring'], ['die Lade nach Hause bringen','bring the ark home'], ['eich avi aron haElohim','how shall I bring God’s ark']),
  r(`So David {{pcm}} into his own city; {{yo}} Obed-edom's house instead. {{de}}; {{he}}; {{fr}}; {{ig}}. Obed-edom was a Gittite, for real.`,
    ['no carry di ark home','did not carry the ark home'], ['ó yí i sí ilé','he turned it toward the house'], ['nicht in Davids Stadt','not into David’s city'], ['beit Oved Edom haGitti','the house of Obed-edom the Gittite']),
  r(`God's ark {{pcm}} with Obed-edom's household; {{yo}} his house and {{de}}. {{he}}; {{ha}}; {{jam}}. The LORD blessed all he had, for real.`,
    ['come stay three months','stayed three months'], ['Olúwa sì bù kún','and the LORD blessed'], ['alles was ihm gehörte','everything he possessed'], ['shloshah chodashim bevet Oved','three months in Obed-edom’s house']),
];
if (rows.length !== 14) throw new Error(`1 Chronicles 13 draft incomplete: ${rows.length}/14 verses`);
const extras = {
  1:['fr','les chefs furent consultés','the leaders were consulted'],
  2:['ig','ka ha zukọta ọnụ','let them gather together'],
  3:['ha','ba mu nemi akwatin ba','we did not seek the ark'],
  4:['jam','di people dem agree','the people agreed'],
  5:['fr','de Schihor à Hamath','from Shihor to Hamath'],
  6:['ig','aha Onyenweanyị dị n’elu ya','the LORD’s name is over it'],
  7:['ha','suna tuƙa sabuwar keken','they drove the new cart'],
  8:['jam','dem play before God','they played before God'],
  9:['fr','les bœufs trébuchèrent là','the oxen stumbled there'],
  10:['ig','Onyenweanyị tiri Uzza ihe','the LORD struck Uzza'],
  11:['ha','an kira wurin Perez Uzza','the place was called Perez-uzza'],
  12:['jam','David did fraid deh','David was afraid there'],
  13:['fr','chez Obed Édom le Guitthien','at Obed-edom the Gittite'],
  14:['ha','albarka ta zo gidan','blessing came to the house'],
};
const secondExtras = {
  13:['ig','ha tụgharịrị gaa n’ụlọ','they turned toward the house'],
  14:['jam','di blessing reach everything','the blessing reached everything'],
};
const rotations = {
  1:['es','los jefes dieron consejo','the chiefs gave counsel'],
  2:['sw','wakusanyike pamoja hapa','let them gather together here'],
};
export default rows.map((row, index) => [
  row[0], ...row.slice(1),
  ...[extras[index + 1], secondExtras[index + 1], rotations[index + 1]].filter(Boolean),
]);
