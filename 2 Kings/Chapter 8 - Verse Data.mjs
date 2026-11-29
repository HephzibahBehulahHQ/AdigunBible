// Original local draft from the owner's saved 2 Kings 8 source.
import revisions from './Chapter 8 - Woven Revision.mjs';
const core = {
  woman:[
    ['pcm','Woman wey Elisha son revive','the woman whose son Elisha revived'],
    ['yo','Obìnrin tí Èlíṣà jí ọmọ rẹ̀','the woman whose son Elisha raised'],
    ['de','Die Frau deren Sohn Elisa belebte','the woman whose son Elisha revived'],
    ['he','haishah asher Elisha hecheyah et benah','the woman whose son Elisha restored to life'],
  ],
  illness:[
    ['pcm','Benhadad sick for Damascus palace','Ben-hadad was sick in Damascus'],
    ['yo','Bẹ́n-hádádì ṣàìsàn ní Damásíkù','Ben-hadad was ill in Damascus'],
    ['de','Ben-Hadad lag krank in Damaskus','Ben-hadad lay ill in Damascus'],
    ['he','Ben Hadad chalah beDamesek','Ben-hadad was sick in Damascus'],
  ],
  hazael:[
    ['pcm','Elisha see Hazael future rule','Elisha saw Hazael’s future rule'],
    ['yo','Èlíṣà rí ìjọba Hásáẹ́lì tó ń bọ̀','Elisha saw Hazael’s coming reign'],
    ['de','Elisa sah Hasaels künftige Herrschaft','Elisha saw Hazael’s future rule'],
    ['he','Elisha raah ki Chazael yimlokh','Elisha saw that Hazael would reign'],
  ],
  murder:[
    ['pcm','Hazael kill Benhadad take throne','Hazael killed Ben-hadad and took the throne'],
    ['yo','Hásáẹ́lì pa Bẹ́n-hádádì gba ìtẹ́','Hazael killed Ben-hadad and took the throne'],
    ['de','Hasael tötete Ben-Hadad und regierte','Hazael killed Ben-hadad and ruled'],
    ['he','Chazael hemit et Ben Hadad vayimlokh','Hazael killed Ben-hadad and ruled'],
  ],
  jehoram:[
    ['pcm','Jehoram rule Judah for Jerusalem','Jehoram ruled Judah in Jerusalem'],
    ['yo','Jèhórámù jọba ní Júdà láti Jerúsálẹ́mù','Jehoram ruled Judah from Jerusalem'],
    ['de','Joram regierte Juda in Jerusalem','Jehoram ruled Judah in Jerusalem'],
    ['he','Yehoram malakh al Yehudah biYerushalayim','Jehoram ruled Judah in Jerusalem'],
  ],
  edom:[
    ['pcm','Edom break away from Judah','Edom broke away from Judah'],
    ['yo','Édómù yà kúrò lọ́dọ̀ Júdà','Edom separated from Judah'],
    ['de','Edom löste sich von Juda','Edom broke away from Judah'],
    ['he','Edom pasha mitachat yad Yehudah','Edom rebelled from under Judah’s hand'],
  ],
  ahaziah:[
    ['pcm','Ahaziah rule Judah after Jehoram','Ahaziah ruled Judah after Jehoram'],
    ['yo','Ahásíà jọba ní Júdà lẹ́yìn Jèhórámù','Ahaziah ruled Judah after Jehoram'],
    ['de','Ahasja regierte Juda nach Joram','Ahaziah ruled Judah after Jehoram'],
    ['he','Achazyahu malakh al Yehudah acharei Yehoram','Ahaziah ruled Judah after Jehoram'],
  ],
};
const extra = {
  1:['fr','sept ans de famine viennent','seven years of famine are coming'],
  2:['ig','o biri n’ala ndị Filistia','she lived in Philistine land'],
  3:['ha','ta nemi gidanta da gonarta','she sought her house and field'],
  4:['jam','tell mi Elisha great deeds','tell me Elisha’s great deeds'],
  5:['es','aquí están madre e hijo','here are mother and son'],
  6:['sw','rudisheni shamba lake lote','return all her land'],
  7:['fr','Ben-Hadad était malade à Damas','Ben-hadad was sick in Damascus'],
  8:['ig','jụọ ma ọ ga-agwọ','ask whether he will recover'],
  9:['ha','rakuma arba’in cike da kyauta','forty camels loaded with gifts'],
  10:['jam','im may heal yet him dead','he may recover yet he will die'],
  11:['fr','le prophète se mit à pleurer','the prophet began to weep'],
  12:['ig','ị ga-emerụ ụmụ Izrel','you will harm Israel’s children'],
  13:['ha','za ka zama sarkin Siriya','you will become Syria’s king'],
  14:['jam','im tell di king heal','he told the king he would recover'],
  15:['fr','le linge mouillé étouffa le roi','the wet cloth smothered the king'],
  16:['ig','Jehoram malitere ịchị Juda','Jehoram began to rule Judah'],
  17:['ha','ya yi mulki shekara takwas','he ruled eight years'],
  18:['jam','im follow Ahab family ways','he followed Ahab’s family ways'],
};
const verses = [
  ['Elisha warned the woman whose son he had revived: take her household and live elsewhere, because the LORD had called a seven-year famine over the land. Seriously, she needed to leave before it hit.', 'woman'],
  ['She followed the man of God’s word and lived with her household in Philistine territory for seven years. For real, she made the long move.', 'woman'],
  ['When the seven years ended, she returned and appealed to the king for her house and land. No cap, she came back to reclaim what was hers.', 'woman'],
  ['At that very time, the king was asking Gehazi, Elisha’s servant, to tell him about Elisha’s great deeds. Hold up, the conversation set the stage.', 'woman'],
  ['Gehazi was describing how Elisha raised a dead child when the child’s mother arrived to plead for her property. “That is the woman, and that is her son,” he told the king. For real, the witness walked in.', 'woman'],
  ['The king asked her to confirm the story. Then he ordered an officer to restore her house, land, and all the produce from the years she was away. No cap, her claim reached the throne and was granted.', 'woman'],
  ['Elisha came to Damascus while Syria’s king Ben-hadad lay sick. Word reached the king that the man of God had arrived. For real, the prophet was now in his city.', 'illness'],
  ['Ben-hadad told Hazael to take a gift to Elisha and ask the LORD whether he would recover. Hold up, Syria’s king sought an answer through Israel’s prophet.', 'illness'],
  ['Hazael brought the best of Damascus on forty camels and asked Elisha on Ben-hadad’s behalf whether the king would recover. No cap, the question came with a massive gift.', 'illness'],
  ['Elisha told Hazael to say Ben-hadad could recover from the illness, yet the LORD had shown him the king would certainly die. Seriously, recovery from disease would not save his life.', 'hazael'],
  ['A long, fixed gaze left Hazael uncomfortable; then Elisha, the man of God, wept. For real, he saw pain ahead.', 'hazael'],
  ['Hazael asked why Elisha was crying. Elisha named the atrocities Hazael would inflict on Israel: burning fortresses, killing young men, killing children, and cutting open pregnant women. Seriously, the vision was brutal.', 'hazael'],
  ['Hazael protested, “Is your servant a dog, to do such a terrible thing?” Elisha answered that the LORD had shown him Hazael would rule Syria. For real, the throne was in the vision.', 'hazael'],
  ['Hazael returned to Ben-hadad. Asked what Elisha had said, he reported only that the king would recover. Hold up, he left out the death warning.', 'hazael'],
  ['The next day Hazael soaked a thick cloth, pressed it over Ben-hadad’s face until he died, and took the Syrian throne. Seriously, the predicted death came by Hazael’s hand.', 'murder'],
  ['In the fifth year of Joram son of Ahab over Israel, while Jehoshaphat ruled Judah, Jehoshaphat’s son Jehoram began ruling Judah. For real, the record aligns the two kingdoms.', 'jehoram'],
  ['Jehoram was thirty-two when he began and ruled eight years in Jerusalem. No cap, those are his reign’s numbers.', 'jehoram'],
  ['He followed Israel’s kings and Ahab’s house, married to Ahab’s daughter, and did evil in the LORD’s sight. Seriously, that marriage shaped his path.', 'jehoram'],
  ['Yet the LORD would not destroy Judah, for his servant David’s sake and his promise to keep a light for David’s descendants. For real, the covenant restrained judgment.', 'jehoram'],
  ['During Jehoram’s reign, Edom rebelled against Judah and made its own king. Hold up, Judah lost control there.', 'edom'],
  ['Joram and his chariots went to Zair. By night he struck the Edomites and chariot commanders surrounding him, while his troops fled to their tents. Seriously, the clash did not restore rule.', 'edom'],
  ['Edom remained independent of Judah, and Libnah rebelled at that time too. For real, two places broke away.', 'edom'],
  ['Jehoram’s other acts are written in Judah’s royal chronicles. No cap, the account points to more history.', 'jehoram'],
  ['Jehoram died and was buried with his ancestors in David’s city; his son Ahaziah ruled after him. For real, Judah’s throne passed on.', 'ahaziah'],
  ['Ahaziah son of Judah’s Jehoram began ruling in the twelfth year of Joram son of Ahab over Israel. Hold up, the similar royal names cross kingdoms.', 'ahaziah'],
  ['Ahaziah was twenty-two when he began and ruled one year in Jerusalem. His mother was Athaliah, daughter of Omri king of Israel. No cap, the record names his age, term, and mother.', 'ahaziah'],
  ['He followed Ahab’s house and did evil in the LORD’s sight; he was tied to that house by marriage. Seriously, the alliance carried its influence.', 'ahaziah'],
  ['Ahaziah joined Joram son of Ahab in war against Hazael king of Syria at Ramoth-gilead. Syrians wounded Joram. For real, the campaign left Israel’s king hurt.', 'ahaziah'],
  ['Joram returned to Jezreel to heal from those Syrian wounds. Ahaziah king of Judah went there to see him because he was sick. No cap, their paths met again at the sickbed.', 'ahaziah'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 8 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
