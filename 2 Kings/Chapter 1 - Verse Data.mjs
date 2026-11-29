// Original local draft from the owner's saved 2 Kings 1 source.
import revisions from './Chapter 1 - Woven Revision.mjs';
export const core = {
  moab: [
    ['pcm','Moab rise against Israel after Ahab','Moab rebelled against Israel after Ahab'],
    ['yo','Móábù ṣọ̀tẹ̀ sí Ísírẹ́lì lẹ́yìn Áhábù','Moab rebelled against Israel after Ahab'],
    ['de','Moab rebellierte nach Ahabs Tod','Moab rebelled after Ahab’s death'],
    ['he','Moav pasha beYisrael acharei mot Achav','Moab rebelled against Israel after Ahab’s death'],
  ],
  illness: [
    ['pcm','Ahaziah sick after e fall','Ahaziah fell and became ill'],
    ['yo','Ahásíà ṣubú ó sì ṣàìsàn','Ahaziah fell and became ill'],
    ['de','Ahasja stürzte und wurde krank','Ahaziah fell and became ill'],
    ['he','Achazyahu nafal vayechal et chalyoh','Ahaziah fell and became ill'],
  ],
  word: [
    ['pcm','God word reach Elijah for king','God’s word reached Elijah for the king'],
    ['yo','Ọ̀rọ̀ Olúwa dé bá Èlíjà','the LORD’s word came to Elijah'],
    ['de','Das Wort des HERRN kam zu Elia','the LORD’s word came to Elijah'],
    ['he','vayehi devar Adonai el Eliyahu','the LORD’s word came to Elijah'],
  ],
  messengers: [
    ['pcm','King messengers meet Elijah for road','the king’s messengers met Elijah on the road'],
    ['yo','Àwọn aṣojú ọba pàdé Èlíjà','the king’s messengers met Elijah'],
    ['de','Die Boten des Königs trafen Elia','the king’s messengers met Elijah'],
    ['he','malakhei hamelekh pagshu et Eliyahu','the king’s messengers met Elijah'],
  ],
  soldiers: [
    ['pcm','Captain bring fifty men meet Elijah','the captain brought fifty men to Elijah'],
    ['yo','Balógun mú àádọ́ta ọkùnrin wá','the captain brought fifty men'],
    ['de','Der Hauptmann brachte fünfzig Männer','the captain brought fifty men'],
    ['he','sar hachamishim ba im chamishim ish','the captain of fifty came with fifty men'],
  ],
  fire: [
    ['pcm','Fire come down from heaven','fire came down from heaven'],
    ['yo','Iná sọ̀kalẹ̀ láti ọ̀run','fire descended from heaven'],
    ['de','Feuer fiel vom Himmel herab','fire fell from heaven'],
    ['he','vatered esh min hashamayim','fire descended from heaven'],
  ],
  mercy: [
    ['pcm','Captain beg make dem spare life','the captain pleaded that their lives be spared'],
    ['yo','Balógun bẹ̀bẹ̀ fún ẹ̀mí wọn','the captain pleaded for their lives'],
    ['de','Der Hauptmann bat um ihr Leben','the captain pleaded for their lives'],
    ['he','sar hachamishim bikeish al nafshotam','the captain of fifty pleaded for their lives'],
  ],
  death: [
    ['pcm','Ahaziah die as God talk','Ahaziah died as God said'],
    ['yo','Ahásíà kú gẹ́gẹ́ bí Olúwa sọ','Ahaziah died as the LORD said'],
    ['de','Ahasja starb nach dem Wort Gottes','Ahaziah died according to God’s word'],
    ['he','vayamat Achazyahu kidvar Adonai','Ahaziah died according to the LORD’s word'],
  ],
};
const extra = {
  1:['fr','Moab se révolta contre Israël','Moab rebelled against Israel'],
  2:['ig','ọ dara n’ọrịa mgbe ọ dara','he became sick after he fell'],
  3:['ha','malaikan Ubangiji ya yi magana','the LORD’s angel spoke'],
  4:['jam','yuh nah come offa dat bed','you will not rise from that bed'],
  5:['es','por qué regresaron tan pronto','why did you return so quickly'],
  6:['sw','mtakufa kitandani hapo','you will die on that bed'],
  7:['fr','quel homme vous a parlé','what man spoke to you'],
  8:['ig','eriri akpụkpọ dị n’úkwù ya','a leather belt was around his waist'],
  9:['ha','ka sauko daga kan dutse','come down from the hill'],
  10:['jam','fyah drop from heaven pon dem','fire fell from heaven on them'],
  11:['fr','descends vite maintenant','come down quickly now'],
  12:['ig','ọkụ si n’eluigwe daa','fire fell from heaven'],
  13:['ha','ka ji ranmu da daraja','hold our lives precious'],
  14:['jam','spare mi life an dem life','spare my life and their lives'],
  15:['fr','descends avec lui sans peur','go down with him without fear'],
  16:['ig','ị ga-anwụ n’elu akwa ahụ','you will die on that bed'],
  17:['ha','Ahaziya ya mutu babu ɗa','Ahaziah died without a son'],
  18:['jam','di res a im deeds deh','the rest of his deeds are there'],
};
const verses = [
  ['After Ahab died, Moab rebelled against Israel. Hold up, the next reign opened with a breakaway.', 'moab'],
  ['Ahaziah fell through the lattice of his upstairs room in Samaria and became ill. He sent messengers to ask Baal-zebub, Ekron’s god, whether he would recover. Seriously, he sought an idol for his prognosis.', 'illness'],
  ['The angel of the LORD told Elijah the Tishbite to meet those messengers and ask: “Is there no God in Israel, that you go to Baal-zebub of Ekron?” No cap, the question exposed their choice.', 'word'],
  ['The LORD’s answer was that Ahaziah would never leave his sickbed alive; he would die. Elijah went to deliver it. Seriously, the warning was final.', 'word'],
  ['The messengers returned early. Ahaziah asked why they had come back already. For real, he noticed the journey had stopped.', 'messengers'],
  ['They reported a man had stopped them with the LORD’s message: “Is there no God in Israel, that you seek Baal-zebub of Ekron? You will not leave your bed; you will die.” No cap, they repeated the warning to their king.', 'messengers'],
  ['Ahaziah asked what the man who met them looked like. For real, he wanted to identify the messenger.', 'messengers'],
  ['They described a hairy man with a leather belt around his waist. Ahaziah knew at once: “It is Elijah the Tishbite.” Hold up, the description gave him away.', 'messengers'],
  ['The king sent a captain with fifty men. They found Elijah sitting on a hilltop, and the captain ordered, “Man of God, the king says come down.” For real, the command came with soldiers.', 'soldiers'],
  ['Elijah answered that if he was a man of God, fire should fall from heaven and consume the captain and his fifty. Fire fell and consumed them. Seriously, the challenge met judgment.', 'fire'],
  ['The king sent another captain and fifty men. This captain ordered Elijah, “Man of God, the king says come down quickly.” No cap, he repeated the demand.', 'soldiers'],
  ['Elijah said again that if he was a man of God, fire should descend and consume them. Fire from God fell and consumed the second captain and his fifty. Seriously, the second group died too.', 'fire'],
  ['The king sent a third captain with fifty men. This captain knelt before Elijah and begged him to regard his life and the lives of his fifty as precious. For real, he approached in humility.', 'mercy'],
  ['He recalled the fire that consumed the first two captains and their men, then pleaded again for his own life. Seriously, he understood what had happened.', 'mercy'],
  ['The angel of the LORD told Elijah to go down with this captain without fear. Elijah rose and went with him to the king. No cap, God opened the way.', 'word'],
  ['Elijah told Ahaziah the LORD’s verdict: because he sought Baal-zebub of Ekron instead of Israel’s God, he would not leave his bed but would die. Seriously, the message did not change.', 'word'],
  ['Ahaziah died just as the LORD had spoken through Elijah. With no son to succeed him, Jehoram became king in the second year of Jehoram son of Jehoshaphat, Judah’s king. For real, two Jehorams mark the timing.', 'death'],
  ['Ahaziah’s other deeds are recorded in Israel’s royal chronicles. No cap, this chapter leaves those details to that record.', 'death'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 1 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
