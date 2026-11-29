// Original local draft from the owner's saved 2 Kings 2 source.
import revisions from './Chapter 2 - Woven Revision.mjs';
import { core as previous } from './Chapter 1 - Verse Data.mjs';
const core = {
  ...previous,
  journey: [
    ['pcm','Elijah and Elisha waka together','Elijah and Elisha traveled together'],
    ['yo','Èlíjà àti Èlíṣà rìn pọ̀','Elijah and Elisha walked together'],
    ['de','Elia und Elisa gingen zusammen','Elijah and Elisha went together'],
    ['he','Eliyahu veElisha halekhu yachdav baderekh','Elijah and Elisha walked together on the road'],
  ],
  promise: [
    ['pcm','Elisha no go leave Elijah','Elisha would not leave Elijah'],
    ['yo','Èlíṣà kò ní fi Èlíjà sílẹ̀','Elisha would not leave Elijah'],
    ['de','Elisa verließ Elia nicht','Elisha did not leave Elijah'],
    ['he','Elisha lo azav et Eliyahu','Elisha did not leave Elijah'],
  ],
  prophets: [
    ['pcm','Prophets know Elijah go leave','the prophets knew Elijah would depart'],
    ['yo','Àwọn wòlíì mọ̀ pé Èlíjà yóò lọ','the prophets knew Elijah would leave'],
    ['de','Die Propheten wussten von Elias Abschied','the prophets knew of Elijah’s departure'],
    ['he','bnei haneviim yadeu ki Eliyahu yelekh','the prophets’ sons knew Elijah would go'],
  ],
  jordan: [
    ['pcm','Dem stand for Jordan river bank','they stood at the Jordan riverbank'],
    ['yo','Wọ́n dúró létí odò Jọ́dánì','they stood at the Jordan riverbank'],
    ['de','Sie standen am Ufer des Jordan','they stood on the Jordan’s bank'],
    ['he','vayaamdu al sfar haYarden','they stood on the bank of the Jordan'],
  ],
  mantle: [
    ['pcm','Elijah mantle touch Jordan water','Elijah’s mantle touched the Jordan’s water'],
    ['yo','Aṣọ Èlíjà kan omi Jọ́dánì','Elijah’s cloak touched the Jordan’s water'],
    ['de','Elias Mantel traf das Jordanwasser','Elijah’s mantle struck the Jordan water'],
    ['he','aderet Eliyahu hikkah et mei haYarden','Elijah’s mantle struck the Jordan’s waters'],
  ],
  ascension: [
    ['pcm','God carry Elijah go heaven','God took Elijah up to heaven'],
    ['yo','Olúwa gbé Èlíjà lọ sí ọ̀run','the LORD took Elijah to heaven'],
    ['de','Gott nahm Elia zum Himmel','God took Elijah to heaven'],
    ['he','Eliyahu alah hashamayim basearah','Elijah went up to heaven in the whirlwind'],
  ],
  search: [
    ['pcm','Fifty men search for Elijah','fifty men searched for Elijah'],
    ['yo','Àádọ́ta ọkùnrin wá Èlíjà kiri','fifty men searched for Elijah'],
    ['de','Fünfzig Männer suchten nach Elia','fifty men searched for Elijah'],
    ['he','chamishim anashim bikshu et Eliyahu','fifty men searched for Elijah'],
  ],
  request: [
    ['pcm','Dem wan search for Elijah','they wanted to search for Elijah'],
    ['yo','Wọ́n fẹ́ wá Èlíjà kiri','they wanted to search for Elijah'],
    ['de','Sie wollten nach Elia suchen','they wanted to search for Elijah'],
    ['he','hem ratsu levakesh et Eliyahu','they wanted to search for Elijah'],
  ],
  waterproblem: [
    ['pcm','City water bad for people','the city water was bad for people'],
    ['yo','Omi ìlú náà kò dára','the city’s water was not good'],
    ['de','Das Wasser der Stadt war schlecht','the city’s water was bad'],
    ['he','mei hair lo hayu tovim','the city’s waters were not good'],
  ],
  water: [
    ['pcm','Elisha heal water for city','Elisha healed the city’s water'],
    ['yo','Èlíṣà wo omi ìlú náà sàn','Elisha healed the city’s water'],
    ['de','Elisa heilte das Wasser der Stadt','Elisha healed the city’s water'],
    ['he','Elisha rippa et mei hair','Elisha healed the city’s water'],
  ],
  bethel: [
    ['pcm','Elisha dey road go Bethel','Elisha was on the road to Bethel'],
    ['yo','Èlíṣà ń lọ sí Bẹ́tẹ́lì','Elisha was going to Bethel'],
    ['de','Elisa ging nach Bethel hinauf','Elisha went up to Bethel'],
    ['he','Elisha alah baderekh el Beit El','Elisha went up on the road to Bethel'],
  ],
  route: [
    ['pcm','Elisha go Carmel then Samaria','Elisha went to Carmel then Samaria'],
    ['yo','Èlíṣà lọ sí Kámẹ́lì àti Samáríà','Elisha went to Carmel and Samaria'],
    ['de','Elisa ging nach Karmel und Samaria','Elisha went to Carmel and Samaria'],
    ['he','Elisha halakh el Karmel veShomron','Elisha went to Carmel and Samaria'],
  ],
};
const extra = {
  1:['fr','Élie allait monter au ciel','Elijah was going up to heaven'],
  2:['ig','agaghị m ahapụ gị','I will not leave you'],
  3:['ha','za a ɗauke maigidan yau','the master will be taken today'],
  4:['jam','mi nah leave yuh side','I will not leave your side'],
  5:['es','lo sé guardad silencio','I know it; be silent'],
  6:['sw','sitakuacha njiani hapa','I will not leave you here on the road'],
  7:['fr','cinquante hommes regardaient de loin','fifty men watched from afar'],
  8:['ig','mmiri kewara n’akụkụ abụọ','the water parted in two directions'],
  9:['ha','rabo biyu na ruhunka','a double portion of your spirit'],
  10:['jam','if yuh see mi go','if you see me go'],
  11:['fr','un char de feu apparut','a chariot of fire appeared'],
  12:['ig','ọ dọwara uwe ya abụọ','he tore his clothes in two'],
  13:['ha','ya ɗauki mayafin Iliya','he picked up Elijah’s mantle'],
  14:['jam','weh di God a Elijah deh','where is Elijah’s God'],
  15:['fr','les prophètes se prosternèrent','the prophets bowed down'],
  16:['ig','zipụ mmadụ iri ise chọọ ya','send fifty men to seek him'],
  17:['ha','sun nemo shi kwana uku','they searched for him three days'],
  18:['jam','mi tell unu nuh go','I told you not to go'],
};
const verses = [
  ['When the LORD was about to take Elijah to heaven in a whirlwind, Elijah and Elisha set out from Gilgal. Hold up, this was their last road together.', 'journey'],
  ['Elijah told Elisha to stay while the LORD sent him to Bethel. Elisha swore by the living LORD and Elijah’s life that he would not leave; they went on to Bethel. No cap, he stayed close.', 'promise'],
  ['Bethel’s prophets’ sons told Elisha the LORD would take his master that day. Elisha said he knew and asked them to be quiet. Seriously, he was carrying that knowledge already.', 'prophets'],
  ['Elijah again asked Elisha to stay, this time before Jericho. Elisha repeated his oath not to leave him, so they went there together. For real, he kept walking beside him.', 'promise'],
  ['Jericho’s prophets’ sons repeated that the LORD would take Elijah that day. Elisha answered that he knew and told them to be quiet. No cap, the warning was not new to him.', 'prophets'],
  ['Elijah asked him to stay once more, now because the LORD was sending him to the Jordan. Elisha refused to leave, and the two continued. For real, he would see the journey through.', 'promise'],
  ['Fifty of the prophets’ sons watched from a distance while Elijah and Elisha stood by the Jordan. Hold up, others saw them reach the river.', 'jordan'],
  ['Elijah rolled his mantle and struck the water. It split to both sides, and the two crossed on dry ground. No cap, the river opened under their feet.', 'mantle'],
  ['Across the river Elijah asked what he could do for Elisha before being taken. Elisha asked for a double share of his spirit. For real, he sought the prophetic inheritance.', 'journey'],
  ['Elijah called the request hard: if Elisha saw him being taken, it would be granted; if not, it would not. No cap, the sign was seeing the departure.', 'journey'],
  ['As they walked and talked, a fiery chariot and fiery horses came between them. Elijah rose in a whirlwind into heaven. Hold up, the separation came suddenly.', 'ascension'],
  ['Elisha saw it and cried, “My father! My father! Israel’s chariot and horsemen!” Then Elijah was gone from his sight, and Elisha tore his own clothes in two. Seriously, grief and awe hit together.', 'ascension'],
  ['Elisha picked up the mantle that had fallen from Elijah and returned to the Jordan’s bank. For real, he carried the sign back.', 'mantle'],
  ['He struck the Jordan with Elijah’s mantle and asked, “Where is the LORD, Elijah’s God?” The water split, and Elisha crossed. No cap, the LORD answered at the river.', 'mantle'],
  ['The prophets’ sons at Jericho saw him and said Elijah’s spirit rested on Elisha. They met him and bowed to the ground. For real, they recognized the succession.', 'prophets'],
  ['They offered fifty strong men to search for Elijah, thinking the LORD’s Spirit might have dropped him on a mountain or in a valley. Elisha said not to send them. Hold up, they still wanted to look.', 'request'],
  ['They pressed Elisha until he gave in. Fifty men searched three days and found no Elijah. No cap, the search came up empty.', 'search'],
  ['Back at Jericho, they reported to Elisha. He answered, “Did I not tell you not to go?” For real, he had warned them.', 'search'],
  ['The city’s men told Elisha the place was pleasant, but its water was bad and the land unfruitful. Seriously, the location looked good while life there suffered.', 'waterproblem'],
  ['Elisha asked for a new bowl with salt in it, and they brought it. For real, the action began with a simple vessel.', 'waterproblem'],
  ['At the spring, Elisha threw in the salt and declared the LORD’s word: the water was healed and would no longer bring death or barrenness. No cap, God made the water safe.', 'water'],
  ['The water stayed healed from then on, just as Elisha had said. For real, the change lasted.', 'water'],
  ['On the road up to Bethel, some youths came from the city and mocked Elisha, calling, “Go up, baldhead!” again and again. Seriously, they jeered at him on his way.', 'bethel'],
  ['Elisha turned, looked at them, and cursed them in the LORD’s name. Two female bears came from the woods and mauled forty-two of the youths. Seriously, the account leaves the harm stark.', 'bethel'],
  ['Elisha went from there to Mount Carmel and then back to Samaria. For real, his route continued after Bethel.', 'route'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 2 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
