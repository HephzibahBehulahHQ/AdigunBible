// Original local draft from the owner's saved 2 Kings 5 source.
import revisions from './Chapter 5 - Woven Revision.mjs';
const core = {
  commander:[
    ['pcm','Naaman lead Syria army well','Naaman led Syria’s army well'],
    ['yo','Námánì jẹ́ olórí ogun Síríà','Naaman was Syria’s army commander'],
    ['de','Naaman führte Syriens Heer an','Naaman led Syria’s army'],
    ['he','Naaman hayah sar tseva Aram','Naaman was commander of Syria’s army'],
  ],
  captive:[
    ['pcm','Israel girl serve Naaman wife','the Israelite girl served Naaman’s wife'],
    ['yo','Ọmọbìnrin Ísírẹ́lì sin aya Námánì','the Israelite girl served Naaman’s wife'],
    ['de','Das Mädchen diente Naamans Frau','the girl served Naaman’s wife'],
    ['he','hanaarah miYisrael shereta et eshet Naaman','the girl from Israel served Naaman’s wife'],
  ],
  letter:[
    ['pcm','Syria king send Naaman go Israel','Syria’s king sent Naaman to Israel'],
    ['yo','Ọba Síríà rán Námánì sí Ísírẹ́lì','Syria’s king sent Naaman to Israel'],
    ['de','Syriens König sandte Naaman nach Israel','Syria’s king sent Naaman to Israel'],
    ['he','melekh Aram shalakh Naaman el Yisrael','Syria’s king sent Naaman to Israel'],
  ],
  healing:[
    ['pcm','Naaman come meet Elisha for healing','Naaman came to Elisha for healing'],
    ['yo','Námánì wá bá Èlíṣà fún ìwòsàn','Naaman came to Elisha for healing'],
    ['de','Naaman kam zu Elisa wegen Heilung','Naaman came to Elisha for healing'],
    ['he','Naaman ba el Elisha lerefua','Naaman came to Elisha for healing'],
  ],
  clean:[
    ['pcm','Naaman clean after Jordan wash','Naaman was clean after washing in Jordan'],
    ['yo','Námánì mọ́ lẹ́yìn omi Jọ́dánì','Naaman was clean after the Jordan water'],
    ['de','Naaman wurde im Jordan rein','Naaman became clean in the Jordan'],
    ['he','Naaman nitaher bemei haYarden','Naaman became clean in the Jordan waters'],
  ],
  worship:[
    ['pcm','Naaman choose worship only God','Naaman chose to worship only God'],
    ['yo','Námánì yàn láti sin Olúwa nìkan','Naaman chose to worship the LORD alone'],
    ['de','Naaman wollte allein den HERRN verehren','Naaman wanted to worship the LORD alone'],
    ['he','Naaman bachar laavod et Adonai levado','Naaman chose to serve the LORD alone'],
  ],
  greed:[
    ['pcm','Gehazi plan collect Naaman gift','Gehazi planned to collect Naaman’s gift'],
    ['yo','Gẹ́hásì pète láti gba ẹ̀bùn Námánì','Gehazi planned to take Naaman’s gift'],
    ['de','Gehasi plante Naamans Gabe zu nehmen','Gehazi planned to take Naaman’s gift'],
    ['he','Geichazi chashav lakachat matnat Naaman','Gehazi planned to take Naaman’s gift'],
  ],
  deceit:[
    ['pcm','Gehazi carry Naaman silver hide','Gehazi carried and hid Naaman’s silver'],
    ['yo','Gẹ́hásì mú fàdákà Námánì pamọ́','Gehazi hid Naaman’s silver'],
    ['de','Gehasi versteckte Naamans Silber heimlich','Gehazi secretly hid Naaman’s silver'],
    ['he','Geichazi histir et kesef Naaman','Gehazi hid Naaman’s silver'],
  ],
  judgment:[
    ['pcm','Elisha call out Gehazi lie','Elisha exposed Gehazi’s lie'],
    ['yo','Èlíṣà tú irọ́ Gẹ́hásì síta','Elisha exposed Gehazi’s lie'],
    ['de','Elisa deckte Gehasis Lüge auf','Elisha exposed Gehazi’s lie'],
    ['he','Elisha gilah et sheker Geichazi','Elisha exposed Gehazi’s lie'],
  ],
};
const extra = {
  1:['fr','un chef courageux mais malade','a brave commander who was ill'],
  2:['ig','e jidere nwa agbọghọ Izrel','an Israelite girl was captured'],
  3:['ha','annabi zai warkar da shi','the prophet would heal him'],
  4:['jam','di girl tell dem dat','the girl told them that'],
  5:['es','plata oro y ropa','silver, gold, and clothing'],
  6:['sw','mponyeni mtumishi wangu Naamani','heal my servant Naaman'],
  7:['fr','suis-je Dieu pour guérir','am I God to heal'],
  8:['ig','ka ọ bịa hụ m','let him come see me'],
  9:['ha','ya tsaya bakin ƙofar','he stood at the doorway'],
  10:['jam','wash seven time inna Jordan','wash seven times in Jordan'],
  11:['fr','il partit en colère','he went away angry'],
  12:['ig','osimiri Damaskọs ka mma','the rivers of Damascus are better'],
  13:['ha','ka yi ƙaramin abu','do the small thing'],
  14:['jam','im wash seven time deh','he washed seven times there'],
  15:['fr','aucun Dieu sauf en Israël','no God except in Israel'],
  16:['ig','agaghị m anara onyinye','I will not accept a gift'],
  17:['ha','zan bauta wa Ubangiji kaɗai','I will worship the LORD alone'],
  18:['jam','beg di LORD fi pardon mi','ask the LORD to forgive me'],
};
const verses = [
  ['Naaman commanded Syria’s army and carried real honor: the LORD had given Syria victory through him. He was brave, but he also lived with a serious skin disease. For real, power did not erase that burden.', 'commander'],
  ['Syrian raiders had taken a young Israelite girl captive. She served Naaman’s wife. Seriously, the person with the needed word was a child far from home.', 'captive'],
  ['She told her mistress that the prophet in Samaria could heal Naaman’s disease. Hold up, she pointed him toward Israel’s God through a prophet.', 'captive'],
  ['Someone passed the Israelite girl’s words to Naaman’s master. For real, her quiet suggestion reached the royal court.', 'captive'],
  ['Syria’s king told Naaman to go and sent a letter to Israel’s king. Naaman packed ten talents of silver, six thousand gold pieces, and ten changes of clothes. Hold up, the delegation traveled loaded.', 'letter'],
  ['The letter told Israel’s king that Naaman had been sent to him for healing. No cap, the request reached the wrong office first.', 'letter'],
  ['Israel’s king tore his clothes: “Am I God, able to kill and give life? How can I heal him?” He feared Syria’s king was picking a fight. Seriously, the letter terrified him.', 'letter'],
  ['Elisha heard the king had torn his clothes and sent word: “Why? Send Naaman to me, and he will know there is a prophet in Israel.” For real, Elisha redirected the visit.', 'letter'],
  ['Naaman came with horses and chariot and stopped at Elisha’s house door. Hold up, the decorated commander waited outside.', 'healing'],
  ['Elisha sent a messenger: “Wash in the Jordan seven times, and your flesh will be restored and clean.” No cap, the instruction was simple and exact.', 'healing'],
  ['Naaman stormed off. He had expected Elisha to come out, call on the LORD, wave a hand over the diseased place, and heal him. For real, his expected ceremony never happened.', 'healing'],
  ['He said Damascus’s Abana and Pharpar rivers were better than Israel’s waters; why not wash there? He turned away angry. Hold up, pride nearly cost him healing.', 'healing'],
  ['His servants approached gently: “My father, if the prophet had asked for something huge, would you not do it? Then why not wash and be clean?” For real, they pressed the simple path.', 'healing'],
  ['Naaman went down and dipped in the Jordan seven times as the man of God said. His skin became like a young child’s, and he was clean. No cap, he obeyed and healed.', 'clean'],
  ['He returned with all his company, stood before Elisha, and declared that no God exists anywhere but in Israel. He urged Elisha to take a gift. For real, gratitude and confession came together.', 'clean'],
  ['Elisha swore by the living LORD that he would accept nothing. Naaman urged him, but Elisha still refused. No cap, the healing was not for sale.', 'clean'],
  ['Naaman then asked for two mule loads of earth, saying he would offer sacrifice to no god but the LORD from then on. For real, his allegiance had turned.', 'worship'],
  ['He asked the LORD to forgive him when his master leaned on his arm inside Rimmon’s temple and he had to bow there with him. Seriously, he named the hard part of serving in that court.', 'worship'],
  ['Elisha told him, “Go in peace.” Naaman traveled a short distance away. For real, he left with that word.', 'worship'],
  ['Gehazi, Elisha’s servant, thought his master had let the Syrian go without taking the gift. He swore he would run after Naaman and get something. Hold up, greed stepped in.', 'greed'],
  ['Gehazi chased Naaman. Seeing him run, Naaman climbed down from his chariot and asked if everything was all right. For real, he stopped to meet him.', 'greed'],
  ['Gehazi lied that Elisha had sent him because two young prophets had just arrived from Ephraim, then asked for one talent of silver and two outfits. Seriously, he used their names to get a gift.', 'greed'],
  ['Naaman insisted he take two talents. He packed them in two bags with two outfits and gave them to two servants to carry. No cap, Gehazi received twice the silver he asked for.', 'greed'],
  ['At the hill, Gehazi took the load, hid it in the house, and sent Naaman’s servants away. Lowkey, he tried to keep the deal out of sight.', 'deceit'],
  ['He stood before Elisha. Asked where he had been, Gehazi claimed he had gone nowhere. No cap, another lie followed the first.', 'deceit'],
  ['Elisha said his heart had gone with Gehazi when Naaman stepped down to meet him. Was this the time to take silver, clothes, olive groves, vineyards, sheep, oxen, and servants? Seriously, he named the greed beneath the grab.', 'judgment'],
  ['Elisha said Naaman’s disease would cling to Gehazi and his descendants. Gehazi left with skin white as snow from the disease. Seriously, the deception ended in judgment.', 'judgment'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 5 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
