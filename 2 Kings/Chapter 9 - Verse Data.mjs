// Original local draft from the owner's saved 2 Kings 9 source.
import revisions from './Chapter 9 - Woven Revision.mjs';
const core = {
  anoint:[
    ['pcm','God choose Jehu rule Israel','God chose Jehu to rule Israel'],
    ['yo','Olúwa yan Jéhù láti jọba Ísírẹ́lì','the LORD chose Jehu to rule Israel'],
    ['de','Gott wählte Jehu als Israels König','God chose Jehu as Israel’s king'],
    ['he','Adonai bachar Yehu limelekh al Yisrael','the LORD chose Jehu as king over Israel'],
  ],
  conspiracy:[
    ['pcm','Jehu plan against king Joram','Jehu planned against King Joram'],
    ['yo','Jéhù pète sí ọba Jórámù','Jehu plotted against King Joram'],
    ['de','Jehu plante gegen König Joram','Jehu plotted against King Joram'],
    ['he','Yehu qashar al hamelekh Yehoram','Jehu conspired against King Joram'],
  ],
  ride:[
    ['pcm','Jehu dey ride go Jezreel','Jehu rode toward Jezreel'],
    ['yo','Jéhù ń gun kẹ̀kẹ́ lọ sí Jésírẹ́lì','Jehu rode a chariot toward Jezreel'],
    ['de','Jehu fuhr nach Jesreel hin','Jehu drove to Jezreel'],
    ['he','Yehu rakav el Yizreel','Jehu rode toward Jezreel'],
  ],
  joram:[
    ['pcm','Jehu meet Joram for Naboth land','Jehu met Joram at Naboth’s land'],
    ['yo','Jéhù pàdé Jórámù ní ilẹ̀ Nábótì','Jehu met Joram on Naboth’s land'],
    ['de','Jehu traf Joram bei Nabots Feld','Jehu met Joram at Naboth’s field'],
    ['he','Yehu pagash Yehoram bechelqat Navot','Jehu met Joram on Naboth’s plot'],
  ],
  ahaziah:[
    ['pcm','Ahaziah run from Jehu attack','Ahaziah fled Jehu’s attack'],
    ['yo','Ahásíà sá fún ìkọlù Jéhù','Ahaziah fled Jehu’s attack'],
    ['de','Ahasja floh vor Jehus Angriff','Ahaziah fled Jehu’s attack'],
    ['he','Achazyahu nas mipnei Yehu','Ahaziah fled before Jehu'],
  ],
  jezebel:[
    ['pcm','Jehu confront Jezebel for Jezreel','Jehu confronted Jezebel in Jezreel'],
    ['yo','Jéhù dojú kọ Jésíbẹ́lì ní Jésírẹ́lì','Jehu confronted Jezebel in Jezreel'],
    ['de','Jehu begegnete Isebel in Jesreel','Jehu met Jezebel in Jezreel'],
    ['he','Yehu pagash Izevel beYizreel','Jehu met Jezebel in Jezreel'],
  ],
};
const extra = {
  1:['fr','prends cette fiole d’huile','take this flask of oil'],
  2:['ig','kpọpụ Jehu n’etiti ndị ọzọ','call Jehu out from the others'],
  3:['ha','ka shafa masa man sarauta','anoint him with royal oil'],
  4:['jam','di young prophet go Ramoth','the young prophet went to Ramoth'],
  5:['es','tengo un mensaje para ti','I have a message for you'],
  6:['sw','nimekutia mafuta uwe mfalme','I have anointed you as king'],
  7:['fr','venge le sang des prophètes','avenge the prophets’ blood'],
  8:['ig','ụlọ Ehab ga-ala n’iyi','Ahab’s house will perish'],
  9:['ha','kamar gidan Yerobowam da Baasha','like Jeroboam’s and Baasha’s houses'],
  10:['jam','dog dem eat Jezebel deh','dogs will eat Jezebel there'],
  11:['fr','pourquoi cet homme est venu','why did this man come'],
  12:['ig','o tere m mmanụ eze','he anointed me king'],
  13:['ha','Jehu ya zama sarki','Jehu became king'],
  14:['jam','Jehu plan against Joram now','Jehu plotted against Joram now'],
  15:['fr','ne laissez personne sortir','let no one go out'],
  16:['ig','ọ gara Jezrel n’ụgbọ agha','he went to Jezreel by chariot'],
  17:['ha','na ga runduna tana zuwa','I see a company coming'],
  18:['jam','turn yuh horse behind mi','turn your horse behind me'],
};
const verses = [
  ['Elisha summoned a young prophet, handed him a flask of oil, and sent him to Ramoth-gilead. No cap, the mission needed speed.', 'anoint'],
  ['There he was to find Jehu son of Jehoshaphat, grandson of Nimshi, call him away from the other officers, and take him to an inner room. For real, the message was for Jehu alone.', 'anoint'],
  ['The young prophet was to pour oil on Jehu’s head, announce the LORD had anointed him king over Israel, then open the door and run. Hold up, there was no time to linger.', 'anoint'],
  ['The young prophet went to Ramoth-gilead as Elisha had said. For real, he carried the commission there.', 'anoint'],
  ['He found the army captains seated and said he had a message for a captain. Jehu asked which one; the messenger said, “You.” No cap, the call singled him out.', 'anoint'],
  ['Jehu went inside with him. The messenger poured oil on his head and declared the LORD God of Israel had made him king over the LORD’s people. Seriously, the anointing carried divine authority.', 'anoint'],
  ['The command was to strike his master Ahab’s house, avenging the blood of the LORD’s prophets and servants shed by Jezebel’s hand. Seriously, the message named the crime.', 'anoint'],
  ['The entire house of Ahab would be cut off; no male in Israel belonging to that house would remain, whether bound or free. No cap, the judgment covered the dynasty.', 'anoint'],
  ['Ahab’s house would be made like Jeroboam son of Nebat’s and Baasha son of Ahijah’s. For real, the warning pointed to those earlier fallen dynasties.', 'anoint'],
  ['Dogs would eat Jezebel at Jezreel, with no one to bury her. Then the young prophet opened the door and fled. Seriously, he delivered the whole judgment and left.', 'anoint'],
  ['Jehu returned to the other officers. One asked why that man had come and insulted him as mad; Jehu first brushed it off, saying they knew such talk. Hold up, they wanted the real news.', 'anoint'],
  ['They pushed back and asked him to tell them. Jehu said the messenger had announced the LORD had anointed him king over Israel. For real, the secret reached the captains.', 'anoint'],
  ['They quickly spread their cloaks under Jehu on the steps, blew trumpets, and shouted, “Jehu is king!” Hold up, the captains made the proclamation public.', 'anoint'],
  ['Jehu, son of Jehoshaphat and grandson of Nimshi, conspired against Joram. Joram and Israel had been holding Ramoth-gilead against Hazael king of Syria. For real, a coup formed during war.', 'conspiracy'],
  ['Joram had gone back to Jezreel to recover from Syrian wounds. Jehu told the men to keep anyone from leaving Ramoth-gilead to warn Jezreel. No cap, secrecy was part of the move.', 'conspiracy'],
  ['Jehu drove his chariot to Jezreel, where Joram lay ill and Judah’s King Ahaziah had come to visit him. Hold up, both kings were there.', 'ride'],
  ['The Jezreel watchman spotted Jehu’s approaching group. Joram sent a horseman to ask whether they came in peace. For real, he wanted an answer before they arrived.', 'ride'],
  ['The rider asked Jehu on the king’s behalf, “Is it peace?” Jehu told him to fall in behind. The watchman reported the messenger had not returned. No cap, the first inquiry failed.', 'ride'],
  ['Joram sent a second horseman with the same question. Jehu again told him to fall in behind. Hold up, the second answer was just as evasive.', 'ride'],
  ['The watchman said the second rider had not returned either, and he recognized Jehu’s fierce driving. For real, the chariot style gave him away.', 'ride'],
  ['Joram ordered his chariot prepared. He and Ahaziah each rode out and met Jehu on Naboth the Jezreelite’s land. Seriously, the confrontation landed on that field.', 'joram'],
  ['Joram asked if Jehu came in peace. Jehu answered that peace was impossible while Jezebel’s sexual immorality and sorcery were so many. No cap, he rejected the question.', 'joram'],
  ['Joram turned to flee and warned Ahaziah, “Treachery!” Hold up, he knew the meeting had become an attack.', 'joram'],
  ['Jehu drew his bow with full strength. The arrow struck Joram between his shoulders, pierced his heart, and he collapsed in his chariot. Seriously, the king died there.', 'joram'],
  ['Jehu told Bidkar his officer to throw Joram’s body onto Naboth’s field. He recalled how the LORD had pronounced judgment when they once rode behind Joram’s father Ahab. For real, this place mattered.', 'joram'],
  ['The LORD had seen Naboth’s blood and his sons’ blood, and promised repayment on that plot. Jehu told Bidkar to lay the body there as the LORD had said. Seriously, the old injustice was named.', 'joram'],
  ['Ahaziah saw it and fled toward the garden house. Jehu ordered him struck in his chariot near Gur by Ibleam; Ahaziah reached Megiddo but died there. Seriously, Judah’s king fell too.', 'ahaziah'],
  ['His servants carried him by chariot to Jerusalem and buried him with his ancestors in his tomb in David’s city. For real, they brought him home for burial.', 'ahaziah'],
  ['Ahaziah had begun ruling Judah in the eleventh year of Joram son of Ahab. No cap, this verse gives that reign marker.', 'ahaziah'],
  ['When Jehu reached Jezreel, Jezebel heard. She painted her eyes, arranged her hair, and looked out the window. For real, she faced his arrival from above.', 'jezebel'],
  ['As Jehu entered the gate, she asked whether Zimri, who killed his master, had found peace. Hold up, she invoked the earlier coup to confront him.', 'jezebel'],
  ['Jehu looked up and called, “Who is with me?” Two or three eunuchs appeared at the window. No cap, he found men inside.', 'jezebel'],
  ['Jehu ordered them to throw her down. They did; her blood struck the wall and horses, and Jehu trampled her underfoot. Seriously, the violence is stark.', 'jezebel'],
  ['Jehu went in, ate and drank, then ordered them to bury the woman he called cursed, since she was a king’s daughter. For real, even he named her royal standing.', 'jezebel'],
  ['They went to bury her but found only her skull, feet, and palms. Seriously, there was almost nothing left.', 'jezebel'],
  ['They reported back. Jehu said this fulfilled the LORD’s word spoken through Elijah: dogs would eat Jezebel at Jezreel. No cap, the warning was remembered.', 'jezebel'],
  ['The prophecy said her remains would be like refuse spread across Jezreel’s field, so no one could point and say, “This is Jezebel.” Seriously, the judgment ended in erasure.', 'jezebel'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 9 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
