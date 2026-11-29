// Original local draft from the owner's saved 2 Kings 6 source.
import revisions from './Chapter 6 - Woven Revision.mjs';
const core = {
  building:[
    ['pcm','Prophet students need bigger place','the prophets’ students needed a larger place'],
    ['yo','Àwọn ọmọ wòlíì nílò ilé tó tóbi','the prophets’ sons needed a larger house'],
    ['de','Die Prophetenschüler brauchten mehr Raum','the prophets’ students needed more room'],
    ['he','bnei haneviim hayu tsrikhim makom gadol','the prophets’ sons needed a larger place'],
  ],
  warning:[
    ['pcm','Syria king plan against Israel','Syria’s king plotted against Israel'],
    ['yo','Ọba Síríà pète sí Ísírẹ́lì','Syria’s king plotted against Israel'],
    ['de','Syriens König plante gegen Israel','Syria’s king plotted against Israel'],
    ['he','melekh Aram chashav al Yisrael','Syria’s king plotted against Israel'],
  ],
  dothan:[
    ['pcm','Syria army surround Dothan for Elisha','Syria’s army surrounded Dothan for Elisha'],
    ['yo','Ogun Síríà yí Dótánì ká fún Èlíṣà','Syria’s army surrounded Dothan for Elisha'],
    ['de','Syriens Heer umzingelte Elisa in Dotan','Syria’s army surrounded Elisha at Dothan'],
    ['he','tseva Aram savav et Dotan livakesh Elisha','Syria’s army surrounded Dothan to seek Elisha'],
  ],
  guidance:[
    ['pcm','Elisha lead Syria men go Samaria','Elisha led the Syrians to Samaria'],
    ['yo','Èlíṣà darí àwọn Síríà sí Samáríà','Elisha led the Syrians to Samaria'],
    ['de','Elisa führte Syrer nach Samaria','Elisha led Syrians to Samaria'],
    ['he','Elisha holikh et anshei Aram leShomron','Elisha led the Syrians to Samaria'],
  ],
  siege:[
    ['pcm','Syria army surround Samaria city','Syria’s army surrounded Samaria'],
    ['yo','Ogun Síríà yí Samáríà ká','Syria’s army surrounded Samaria'],
    ['de','Syriens Heer belagerte die Stadt Samaria','Syria’s army besieged Samaria'],
    ['he','tseva Aram tsar al Shomron','Syria’s army besieged Samaria'],
  ],
  famine:[
    ['pcm','Samaria people suffer hunger badly','Samaria’s people suffered severe hunger'],
    ['yo','Ebi ń pa àwọn ènìyàn Samáríà','hunger struck Samaria’s people'],
    ['de','Die Menschen Samarias litten großen Hunger','Samaria’s people suffered great hunger'],
    ['he','anshei Shomron saflu raav gadol','Samaria’s people suffered great famine'],
  ],
};
const extra = {
  1:['fr','notre logement est trop petit','our lodging is too small'],
  2:['ig','ka anyị gaa n’osimiri Jọdan','let us go to Jordan river'],
  3:['ha','ka zo tare da mu','come along with us'],
  4:['jam','dem chop wood by di river','they cut wood by the river'],
  5:['es','el hacha era prestada','the axe was borrowed'],
  6:['sw','chuma kikaelea juu ya maji','the iron floated on the water'],
  7:['fr','reprends le fer maintenant','take the iron now'],
  8:['ig','eze Siria kpara atụmatụ agha','Syria’s king planned war'],
  9:['ha','kada ka bi wannan hanya','do not pass that way'],
  10:['jam','im dodge dem more dan once','he avoided them more than once'],
  11:['fr','qui parmi nous trahit','who among us betrays us'],
  12:['ig','Elisha maara okwu gị','Elisha knows your words'],
  13:['ha','yana cikin garin Dotan','he is in the city of Dothan'],
  14:['jam','horse an chariot circle di town','horses and chariots circled the town'],
  15:['fr','que ferons-nous maintenant','what shall we do now'],
  16:['ig','ndị nọnyere anyị karịrị ha','those with us outnumber them'],
  17:['ha','ka buɗe idanunsa ya gani','open his eyes so he sees'],
  18:['jam','strike dem wid blindness now','strike them with blindness now'],
};
const verses = [
  ['The prophets’ sons told Elisha their shared place had become too small. For real, they had outgrown it.', 'building'],
  ['They asked to go to the Jordan, each cut a beam, and build a larger place to live. Elisha told them to go. No cap, they had a practical plan.', 'building'],
  ['One asked Elisha to come with them; he said he would. For real, he joined their workday.', 'building'],
  ['They reached the Jordan and began cutting wood. Hold up, the building project started at the river.', 'building'],
  ['While one man chopped a beam, the iron axe head fell into the water. “Oh, master, it was borrowed!” he cried. Seriously, he could not just replace it.', 'building'],
  ['Elisha asked where it fell. The man showed him; Elisha cut a stick and threw it there, and the iron floated. Hold up, a heavy head rose to the surface.', 'building'],
  ['Elisha told him to pick it up, and the man reached out and took it. For real, the borrowed tool was back in his hand.', 'building'],
  ['Syria’s king was at war with Israel and planned with his officers where to set his camp. No cap, the ambush sites were being chosen.', 'warning'],
  ['Elisha warned Israel’s king not to pass a certain place because Syrians had moved there. For real, the prophet exposed the trap.', 'warning'],
  ['Israel’s king checked the place Elisha named and avoided danger there, more than once. Hold up, the warning kept working.', 'warning'],
  ['Syria’s king was shaken and asked his officers which of them was leaking plans to Israel’s king. No cap, he suspected a traitor.', 'warning'],
  ['An officer replied that none of them was to blame: Elisha in Israel told Israel’s king even the words spoken in Syria’s king’s bedroom. For real, secrecy had failed.', 'warning'],
  ['Syria’s king ordered a search so he could capture Elisha; the report came back that he was in Dothan. Hold up, the prophet became the target.', 'warning'],
  ['The king sent horses, chariots, and a large force by night to surround Dothan. No cap, they came for one prophet with an army.', 'dothan'],
  ['At dawn Elisha’s servant saw the army and chariots around the city and cried, “Master, what do we do?” Seriously, the danger was visible everywhere.', 'dothan'],
  ['Elisha answered, “Do not fear; more are with us than with them.” For real, his confidence rested on what the servant had not seen.', 'dothan'],
  ['Elisha prayed for the LORD to open the servant’s eyes. The LORD did, and he saw the mountain around Elisha filled with fiery horses and chariots. Hold up, the hidden defense came into view.', 'dothan'],
  ['As Syrians came down toward him, Elisha asked the LORD to strike them with blindness. The LORD did as Elisha asked. No cap, their attack lost its sight.', 'dothan'],
  ['Elisha told the blinded men they had the wrong road and city, then offered to lead them to the man they sought. He led them to Samaria. Hold up, the pursuers followed their own target.', 'guidance'],
  ['Inside Samaria Elisha prayed for the LORD to open their eyes. They saw they were standing in the heart of Samaria. For real, the trap had flipped.', 'guidance'],
  ['Seeing them, Israel’s king asked Elisha twice whether he should strike them down. Seriously, the captured force was suddenly at his mercy.', 'guidance'],
  ['Elisha said no: even prisoners taken by sword and bow were not to be struck. He told the king to feed them bread and water, then send them to their master. No cap, mercy was the order.', 'guidance'],
  ['The king spread a generous meal, let them eat and drink, then sent them home. After that, Syrian raiding bands stopped entering Israel’s land. For real, a meal ended those raids.', 'guidance'],
  ['Later Ben-hadad king of Syria assembled his whole army and besieged Samaria. Hold up, a full siege followed the earlier raids.', 'siege'],
  ['The siege brought terrible famine: a donkey’s head cost eighty silver pieces, and a quarter-cab of dove’s dung cost five. Seriously, even desperate food carried crushing prices.', 'famine'],
  ['As Israel’s king walked the wall, a woman cried to him, “Help me, my lord the king!” For real, the plea came from the starving city.', 'famine'],
  ['He replied, “If the LORD does not help you, where can I find help, from grain floor or winepress?” Seriously, neither store could answer the hunger.', 'famine'],
  ['He then asked what troubled her. She said another woman had proposed they eat her son today and the other woman’s son tomorrow. Seriously, famine had reached horror.', 'famine'],
  ['She said they had boiled and eaten her son, but when she asked for the other child the next day, the woman had hidden him. Seriously, the testimony was unbearable.', 'famine'],
  ['The king tore his clothes as he heard her. From the wall the people saw sackcloth beneath his robe against his skin. For real, grief and desperation were already under the royal clothing.', 'famine'],
  ['He swore that Elisha son of Shaphat would lose his head that day. Hold up, the king turned his fury toward the prophet.', 'siege'],
  ['Elisha was at home with elders when the king sent a man. Before the messenger arrived, Elisha warned them the king had sent someone to behead him; they were to bar the door, because the king was close behind. Seriously, the threat reached his house.', 'siege'],
  ['While Elisha spoke, the messenger arrived. A voice said this disaster came from the LORD and asked why anyone should wait for the LORD any longer. Seriously, the chapter closes in accusation and despair.', 'siege'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 6 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
