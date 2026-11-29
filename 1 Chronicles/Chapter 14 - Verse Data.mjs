// Provisional local draft from saved bible.zip/bible/1 Chronicles/Chapter 14.txt.
// David's inquiry and God's commands require source, voice, language, and reader review.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const rows = [
  r(`Hiram, Tyre's king, {{pcm}} David, plus cedar timber, {{yo}} and carpenters, so they could {{de}}. {{he}}; {{fr}}; {{es}}. A house for David was taking shape, for real.`,
    ['come send messengers to','sent messengers to'], ['àwọn oníṣọ̀nà òkúta pẹ̀lú','with stone masons too'], ['ihm ein Haus bauen','build him a house'], ['Chiram melech Tzor shalach','Hiram king of Tyre sent']),
  r(`David {{pcm}} LORD had confirmed him as Israel's king; {{yo}} for Israel's sake. {{de}}; {{he}}; {{ig}}; {{sw}}. The lift was for the people, for real.`,
    ['come realize say di','recognized that the'], ['a gbé ìjọba rẹ̀ ga','his kingdom was lifted high'], ['um seines Volkes willen','for his people’s sake'], ['Adonai hechin et mamlakhto','the LORD established his kingdom']),
  r(`In Jerusalem David {{pcm}} wives; {{yo}} sons and daughters. {{de}}; {{he}}; {{ha}}. His household grew, for real.`,
    ['come take some more','took some more'], ['ó tún bí àwọn','he also fathered'], ['in Jerusalem geschah dies','this happened in Jerusalem'], ['banim uvanot noldu lo','sons and daughters were born to him']),
  r(`The Jerusalem children's roll starts {{pcm}} Shammua and Shobab, {{yo}} Nathan and Solomon. {{de}}; {{he}}; {{jam}}. Four names open it, for real.`,
    ['wit di first two','with the first two'], ['àwọn méjì tó tẹ̀lé ni','the next two are'], ['vier Kinder hier genannt','four children named here'], ['bnei David biYerushalayim hem','David’s children in Jerusalem are here']),
  r(`Next in David's household: {{pcm}} Ibhar, {{yo}} Elishua, and {{de}} Elpalet. {{he}}; {{fr}}. The roll keeps each name, for real.`,
    ['di first name na','the first name is'], ['ọmọ tó tẹ̀lé ni','the child who follows is'], ['als dritter folgt hier','as third here follows'], ['shloshah shemot od kan','three more names are here']),
  r(`Then {{pcm}} Nogah, {{yo}} Nepheg, and {{de}} Japhia. {{he}}; {{ig}}. Three more children in the roll, for real.`,
    ['di next child na','the next child is'], ['ọmọ tó tẹ̀lé ni','the child who follows is'], ['als dritter folgt hier','as third here follows'], ['shloshah shemot od kan','three more names are here']),
  r(`The list closes {{pcm}} Elishama, {{yo}} Beeliada, and {{de}} Eliphalet. {{he}}; {{ha}}. The Jerusalem names stay in order, for real.`,
    ['wit di next child','with the next child'], ['ọmọ tó tẹ̀lé ni','the child who follows is'], ['als letzter folgt hier','as final here follows'], ['bnei David hem kan','David’s children are here']),
  r(`The Philistines {{pcm}} of David's anointing over all Israel and {{yo}}. David heard and {{de}}. {{he}}; {{jam}}. He went out to face the threat, for real.`,
    ['come hear di news','heard the news'], ['wọ́n jáde lọ wá a','they went out to seek him'], ['zog ihnen entgegen aus','went out against them'], ['David melech al kol Yisrael','David was king over all Israel']),
  r(`The Philistines {{pcm}} across Rephaim's valley. {{yo}}; {{de}}; {{he}}; {{fr}}. Their force spread there, for real.`,
    ['come spread dem camp','spread their camp'], ['ní àfonífojì Rẹ́fáímù náà','in Rephaim’s valley'], ['über das Tal verteilt','spread across the valley'], ['Pelishtim beEmek Refaim hem','Philistines are in Rephaim’s valley']),
  r(`David {{pcm}}: “Should I go against the Philistines? Will you give them into my hand?” The LORD answered, “{{yo}}; {{de}}.” {{he}}; {{ig}}. David asked before moving, for real.`,
    ['come ask God first','asked God first'], ['gòkè lọ bá wọn','go up against them'], ['ich gebe sie in deine Hand','I will give them into your hand'], ['Adonai amar aleh sham','the LORD said go up there']),
  r(`At Baal-perazim, David {{pcm}}. He said God {{yo}} through his hand, like water breaking out. {{de}}; {{he}}; {{ha}}. That's how the place got its name, for real.`,
    ['come strike dem down','struck them down'], ['fọ́ àwọn ọ̀tá rẹ̀ ká','broke his enemies apart'], ['wie Wasser plötzlich hervorbricht','as water suddenly breaks forth'], ['Baal Peratzim nikra sham','it was called Baal-perazim']),
  r(`The Philistines {{pcm}} there; David {{yo}} burn them. {{de}}; {{he}}; {{jam}}. The false gods went into the fire, for real.`,
    ['come leave dem gods','left their gods'], ['pa á láṣẹ pé kí wọ́n','gave the command that they'], ['im Feuer verbrannt wurden','were burned in fire'], ['et eloheihem baesh sarfu','they burned their gods in fire']),
  r(`The Philistines {{pcm}} across the valley. {{yo}}; {{de}}; {{he}}; {{fr}}. The threat returned, for real.`,
    ['come spread out again','spread out again'], ['wọn tún wà níbẹ̀','they were there again'], ['im Tal erneut aufgestellt','arrayed in the valley again'], ['Pelishtim shuvu laemek sham','the Philistines returned to the valley']),
  r(`David {{pcm}}. God told him, “{{yo}}; turn from them and {{de}}.” {{he}}; {{ig}}. The second instruction changed the route, for real.`,
    ['come ask God again','asked God again'], ['má ṣe gòkè tẹ̀lé wọn','do not go up after them'], ['bei den Maulbeerbäumen angreifen','attack by the mulberry trees'], ['sov el mul haetzim','turn toward the trees']),
  r(`God continued: “When {{pcm}} in the mulberry treetops, {{yo}}; {{de}} ahead of you to strike the Philistine host.” {{he}}; {{ha}}. The sound was their signal to move, for real.`,
    ['you hear di movement sound','you hear the sound of movement'], ['nígbà náà jáde sí ogun','then go out to battle'], ['Gott ist schon ausgezogen','God has already gone out'], ['Elohim yatza lefanekha sham','God went out before you there']),
  r(`David {{pcm}} by God; his army {{yo}} from Gibeon {{de}}. {{he}}; {{jam}}. The victory followed the instruction, for real.`,
    ['come do as told','did as told'], ['kọlù ogun àwọn Filístínì','struck the Philistine army'], ['bis hin nach Geser','as far as Gezer'], ['miGivon ad Gazer hem','from Gibeon to Gezer']),
  r(`David's name {{pcm}} across the lands; {{yo}} the nations. {{de}}; {{he}}; {{fr}}; {{ig}}. The report traveled far, for real.`,
    ['come spread far wide','spread far and wide'], ['Olúwa mú ìbẹ̀rù rẹ̀ bá','the LORD brought fear of him upon'], ['unter allen Völkern gefürchtet','feared among all nations'], ['pachad David al hagoyim','fear of David was upon the nations']),
];
if (rows.length !== 17) throw new Error(`1 Chronicles 14 draft incomplete: ${rows.length}/17 verses`);
const extras = {
  1:['fr','le bois et les artisans','the timber and artisans'],
  2:['ig','n’ihi ndị Izrel','for the sake of Israel’s people'],
  3:['ha','iyalinsa ta ƙaru','his household increased'],
  4:['jam','di children dem name','the children were named'],
  5:['fr','les noms continuent ici','the names continue here'],
  6:['ig','aha atọ ọzọ pụtara','three more names appeared'],
  7:['ha','sunaye na ƙarshe sun biyo','the final names followed'],
  8:['jam','David go face dem','David went to face them'],
  9:['fr','dans la vallée de Rephaïm','in the valley of Rephaim'],
  10:['ig','Chineke zara ya','God answered him'],
  11:['ha','Allah ya ba da nasara','God gave victory'],
  12:['jam','dem burn di idols','they burned the idols'],
  13:['fr','ils revinrent dans la vallée','they returned to the valley'],
  14:['ig','Chineke kwuru ụzọ ọzọ','God gave another route'],
  15:['ha','sauti a saman bishiyoyi','a sound in the treetops'],
  16:['jam','dem follow God word','they followed God’s word'],
  17:['fr','sa renommée se répandit','his fame spread'],
};
const secondExtras = {17:['ig','mba niile tụrụ egwu','all nations feared him']};
const rotations = {
  1:['es','los artesanos edificaron casa','the craftsmen built a house'],
  2:['sw','ufalme uliinuliwa kwa watu','the kingdom was exalted for the people'],
};
export default rows.map((row, index) => [
  row[0], ...row.slice(1),
  ...[extras[index + 1], secondExtras[index + 1], rotations[index + 1]].filter(Boolean),
]);
