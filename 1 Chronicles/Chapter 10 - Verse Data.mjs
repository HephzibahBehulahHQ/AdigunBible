// Provisional local editorial draft from saved bible.zip/bible/1 Chronicles/Chapter 10.txt.
// Saul's death and the LORD's judgment require solemn source and language review.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const rows = [
  r(`The Philistines {{pcm}} Israel; Israel's men {{yo}}, while {{de}} on Mount Gilboa. {{he}}; {{fr}}; {{es}}. The battlefield turned into a place of mourning.`,
    ['come fight war against','fought against'], ['sá lọ kúrò níwájú wọn','fled from before them'], ['viele fielen dort erschlagen','many fell slain there'], ['behar Gilboa naflu hem','they fell on Mount Gilboa']),
  r(`The Philistines {{pcm}}; {{yo}}—Jonathan, Abinadab, and Malchishua. {{de}}; {{he}}; {{ig}}; {{sw}}. Three sons gone in one pursuit. That's heavy.`,
    ['come pursue Saul and sons','pursued Saul and his sons'], ['wọ́n pa àwọn ọmọ rẹ̀','they killed his sons'], ['die Verfolgung traf seine Familie','the pursuit struck his family'], ['bnei Shaul nehergu sham','Saul’s sons were killed there']),
  r(`The battle {{pcm}} Saul; {{yo}}, leaving him {{de}}. {{he}}; {{ha}}. The fight closed in on the king.`,
    ['come turn heavy against','turned hard against'], ['àwọn tafàtafà sì kọlù ú','and the archers struck him'], ['von Pfeilen schwer verwundet','badly wounded by arrows'], ['haqashatim paga-u bo sham','the archers hit him there']),
  r(`Saul told his armor-bearer, “{{pcm}} and run me through; {{yo}} and abuse me.” But the bearer {{de}}. Saul took a sword; then {{he}}; {{jam}}. The refusal left Saul to act alone.`,
    ['Draw your sword now','draw your sword now'], ['kí àwọn aláìkọlà má bàa dé','lest the uncircumcised come'], ['wagte es aus großer Furcht nicht','did not dare because of great fear'], ['Shaul nafal al charbo','Saul fell on his sword']),
  r(`The armor-bearer {{pcm}}; {{yo}}. {{de}}; {{he}}; {{fr}}. The loss did not stop with Saul.`,
    ['come see Saul don die','saw Saul had died'], ['ó sì ṣubú lé idà','and he fell on the sword'], ['auch er starb dabei','he too died there'], ['gam hu nafal al charbo','he too fell on his sword']),
  r(`So Saul {{pcm}} with his three sons; {{yo}}. {{de}}; {{he}}; {{ig}}. His whole house fell together.`,
    ['come die right there','died right there'], ['àwọn ọmọ rẹ̀ mẹ́ta pẹ̀lú','with his three sons'], ['sein ganzes Haus fiel zusammen','his whole house fell together'], ['beit Shaul tam yachdav','Saul’s house ended together']),
  r(`Israel's men in the valley {{pcm}} Saul and his sons dead; {{yo}}. {{de}}; {{he}}; {{ha}}. Their home towns changed hands.`,
    ['come see di disaster','saw the disaster'], ['wọ́n fi àwọn ìlú sílẹ̀','they abandoned the towns'], ['die Philister wohnten danach dort','the Philistines then lived there'], ['bnei Yisrael nasu sham','Israel’s people fled there']),
  r(`Next day the Philistines {{pcm}}; {{yo}} {{de}}. {{he}}; {{jam}}. The king and his sons lay on that mountain.`,
    ['come strip di fallen','stripped the fallen'], ['wọ́n rí Sóọ̀lù àti àwọn ọmọ rẹ̀','they found Saul and his sons'], ['auf dem Berg Gilboa gefallen','fallen on Mount Gilboa'], ['lemochorat matzu otam sham','the next day they found them there']),
  r(`They {{pcm}}; took {{yo}}. Then they {{de}} through Philistine land {{he}}; {{fr}}. The message was carried before idols and people.`,
    ['come strip Saul bare','stripped Saul'], ['orí rẹ̀ àti ihamọra rẹ̀','his head and armor'], ['sandten die Nachricht umher','sent the news around'], ['leatzabeihem ulam nosdu habesorah','the news was told to their idols and people']),
  r(`{{pcm}} in the house of their gods; {{yo}} in Dagon's temple. {{de}}; {{he}}; {{ig}}. The enemies put both trophies on display.`,
    ['Dem place im armor','they placed his armor'], ['wọ́n fi orí rẹ̀ mọ́','they fastened his head'], ['im Tempel Dagons befestigt','fastened in Dagon’s temple'], ['klei milchamto beit eloheihem','his war gear was in their gods’ house']),
  r(`Jabesh-gilead {{pcm}} of what the Philistines had done to Saul; {{yo}}. {{de}}; {{he}}; {{ha}}. Word of it spread through the town.`,
    ['come hear di news','heard the news'], ['wọ́n gbọ́ gbogbo ohun náà','they heard the whole matter'], ['die Taten der Philister erfahren','learned of the Philistines’ deeds'], ['Yavesh Gilad shamu hakol','Jabesh-gilead heard everything']),
  r(`Its valiant men {{pcm}} and his sons' bodies to Jabesh; {{yo}} under the oak there, {{de}}. {{he}}; {{jam}}. Their mourning lasted seven days.`,
    ['come carry Saul body','carried Saul’s body'], ['wọ́n sin egungun wọn','they buried their bones'], ['sieben Tage lang gefastet','fasted for seven days'], ['taḥat haelah beYavesh qavru','they buried them beneath the oak in Jabesh']),
  r(`Saul died {{pcm}}: {{yo}}; he also {{de}}. {{he}}; {{fr}}; {{ig}}. He had crossed the LORD's word and sought a spirit-medium.`,
    ['because im disobey God','because he disobeyed God'], ['kò pa ọ̀rọ̀ rẹ̀ mọ́','he did not keep his word'], ['suchte Rat bei einem Totenbeschwörer','sought counsel from a medium'], ['maalo baAdonai asher maal','his unfaithfulness against the LORD that he committed']),
  r(`He {{pcm}}. So {{yo}}; {{de}} David, Jesse's son. {{he}}; {{ha}}; {{jam}}. Under God's judgment, the kingdom moved to David.`,
    ['no ask God at all','did not inquire of God'], ['Olúwa sì pa á','the LORD killed him'], ['das Königtum ging an','the kingdom passed to'], ['mamlakha leDavid ben Yishai','the kingdom went to David son of Jesse']),
];
if (rows.length !== 14) throw new Error(`1 Chronicles 10 draft incomplete: ${rows.length}/14 verses`);
const extras = {
  1:['fr','des hommes tombèrent au combat','men fell in battle'],
  2:['ig','ụmụ ya atọ nwụrụ','his three sons died'],
  3:['ha','kibau sun same shi','arrows struck him'],
  4:['jam','di bearer did fraid','the bearer was afraid'],
  5:['fr','son serviteur mourut aussi','his servant also died'],
  6:['ig','ụlọ ya dum dara','his whole house fell'],
  7:['ha','mutanen suka bar garuruwa','the people left the towns'],
  8:['jam','dem find di body','they found the body'],
  9:['fr','la nouvelle fut envoyée','the news was sent'],
  10:['ig','ha kpọgidere isi ya','they fastened his head'],
  11:['ha','labari ya isa gare su','the news reached them'],
  12:['jam','dem bury di bones','they buried the bones'],
  13:['fr','il désobéit à la parole','he disobeyed the word'],
  14:['ha','mulkin ya koma ga Dauda','the kingdom passed to David'],
};
const secondExtras = {
  13:['ig','ọ jụrụ onye mgbaasị ase','he consulted a spirit-medium'],
  14:['jam','him never ask di Lord','he never sought the LORD'],
};
const rotations = {
  1:['es','huyeron ante los filisteos','they fled before the Philistines'],
  2:['sw','wana watatu waliuawa','three sons were killed'],
};
export default rows.map((row, index) => [
  row[0], ...row.slice(1),
  ...[extras[index + 1], secondExtras[index + 1], rotations[index + 1]].filter(Boolean),
]);
