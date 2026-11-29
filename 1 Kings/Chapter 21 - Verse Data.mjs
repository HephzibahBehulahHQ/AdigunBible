// Source scaffold retained for comparison; the revised, woven draft is exported below.
import revisions from './Chapter 21 - Woven Revision.mjs';
const core = {
  vineyard: [
    ['pcm','Naboth get vineyard for Jezreel','Naboth had a vineyard in Jezreel'],
    ['yo','Nábótì ní ọgbà àjàrà ní Jésírẹ́lì','Naboth had a vineyard in Jezreel'],
    ['de','Nabot hatte einen Weinberg in Jesreel','Naboth had a vineyard in Jezreel'],
    ['he','leNavot hayah kerem beYizreel','Naboth had a vineyard in Jezreel'],
  ],
  inheritance: [
    ['pcm','Na my papa land be dis','this is my fathers’ land'],
    ['yo','Ogún àwọn baba mi ni','it is my fathers’ inheritance'],
    ['de','Das ist das Erbe meiner Väter','this is my fathers’ inheritance'],
    ['he','nachalat avotai hi li','it is my fathers’ inheritance'],
  ],
  sorrow: [
    ['pcm','Ahab vex no wan chop','Ahab was upset and would not eat'],
    ['yo','Áhábù bínú kò sì jẹun','Ahab was upset and did not eat'],
    ['de','Ahab war betrübt und aß nicht','Ahab was upset and did not eat'],
    ['he','Achav sar ve lo akhal lechem','Ahab was distressed and ate no bread'],
  ],
  scheme: [
    ['pcm','Jezebel arrange bad plan for Naboth','Jezebel arranged an evil plan against Naboth'],
    ['yo','Jésíbẹ́lì dá ète sí Nábótì','Jezebel plotted against Naboth'],
    ['de','Isebel plante Böses gegen Nabot','Jezebel plotted evil against Naboth'],
    ['he','Izevel chashvah raah al Navot','Jezebel planned evil against Naboth'],
  ],
  falsehood: [
    ['pcm','Dem lie for people face','they lied in front of the people'],
    ['yo','Wọ́n purọ́ níwájú àwọn ènìyàn','they lied before the people'],
    ['de','Sie logen vor dem Volk','they lied before the people'],
    ['he','vayedabru sheker lifnei haam','they spoke falsehood before the people'],
  ],
  death: [
    ['pcm','Dem stone Naboth till e die','they stoned Naboth until he died'],
    ['yo','Wọ́n sọ Nábótì ní òkúta pa','they stoned Naboth to death'],
    ['de','Sie steinigten Nabot zu Tode','they stoned Naboth to death'],
    ['he','vayisqelu et Navot vayamot','they stoned Naboth and he died'],
  ],
  word: [
    ['pcm','God word reach Elijah again','God’s word came to Elijah again'],
    ['yo','Ọ̀rọ̀ Olúwa dé bá Èlíjà','the LORD’s word came to Elijah'],
    ['de','Das Wort des HERRN kam zu Elia','the LORD’s word came to Elijah'],
    ['he','vayehi devar Adonai el Eliyahu','the LORD’s word came to Elijah'],
  ],
  judgment: [
    ['pcm','God go judge Ahab house','God will judge Ahab’s house'],
    ['yo','Olúwa yóò dá ilé Áhábù lẹ́jọ́','the LORD will judge Ahab’s house'],
    ['de','Der HERR richtet Ahabs Haus','the LORD judges Ahab’s house'],
    ['he','Adonai yishpot et beit Achav','the LORD will judge Ahab’s house'],
  ],
  humble: [
    ['pcm','Ahab humble himself before God','Ahab humbled himself before God'],
    ['yo','Áhábù rẹ ara rẹ̀ sílẹ̀','Ahab humbled himself'],
    ['de','Ahab demütigte sich vor Gott','Ahab humbled himself before God'],
    ['he','Achav nikhna milfanai hayom','Ahab humbled himself before me today'],
  ],
};
const extra = {
  1:['fr','la vigne près du palais','the vineyard near the palace'],
  2:['ig','nye m ubi vaịnị gị','give me your vineyard'],
  3:['ha','gādon kakannina ne wannan','this is my ancestors’ inheritance'],
  4:['jam','im turn im face weh','he turned his face away'],
  5:['es','por qué no comes pan','why do you not eat bread'],
  6:['sw','Naboth alikataa kutoa shamba','Naboth refused to give the field'],
  7:['fr','je te donnerai sa vigne','I will give you his vineyard'],
  8:['ig','o dere akwụkwọ ozi','she wrote letters'],
  9:['ha','su yi shelar azumi','they should proclaim a fast'],
  10:['jam','mek two man tell lie','make two men tell a lie'],
  11:['fr','les anciens suivirent ses lettres','the elders followed her letters'],
  12:['ig','ha kwusara ibu ọnụ','they proclaimed a fast'],
  13:['ha','sun jejjefi Naboth da duwatsu','they stoned Naboth with stones'],
  14:['jam','Naboth dead by di stone','Naboth died by stoning'],
  15:['fr','prends possession de la vigne','take possession of the vineyard'],
  16:['ig','Ehab gara n’ubi vaịnị','Ahab went to the vineyard'],
  17:['ha','maganar Ubangiji ta zo','the LORD’s word came'],
  18:['jam','go meet Ahab inna vineyard','go meet Ahab in the vineyard'],
};
const verses = [
  ['Naboth the Jezreelite owned a vineyard in Jezreel, right beside Ahab king of Samaria’s palace. For real, their properties touched.', 'vineyard'],
  ['Ahab told Naboth, “Let me use your nearby vineyard as a vegetable garden. I will trade you a better vineyard, or pay you its value if you prefer.” No cap, he offered two deals.', 'vineyard'],
  ['Naboth answered, “The LORD forbid that I hand you my fathers’ inheritance.” For real, this family land was not for sale.', 'inheritance'],
  ['Ahab went home upset over Naboth’s refusal to give up the family inheritance. He lay on his bed, turned his face away, and would not eat. Seriously, the king sulked.', 'sorrow'],
  ['Jezebel, his wife, asked, “Why are you so down that you will not eat?” For real, she noticed his mood.', 'sorrow'],
  ['Ahab explained his offer of money or another vineyard to Naboth and Naboth’s answer: “I will not give you my vineyard.” No cap, that refusal was the issue.', 'inheritance'],
  ['Jezebel said, “Are you not king over Israel? Get up, eat, and cheer up; I will get Naboth’s vineyard for you.” Hold up, she promised to take it.', 'scheme'],
  ['She wrote letters in Ahab’s name, sealed them with his seal, and sent them to the elders and nobles of Naboth’s city. For real, she used the king’s authority.', 'scheme'],
  ['The letters ordered them to proclaim a fast and seat Naboth in a prominent place before the people. Lowkey, the trap would look official.', 'scheme'],
  ['Then two corrupt men were to accuse Naboth of cursing God and king; after that, they were to take him outside and stone him to death. Seriously, this was a murder plan.', 'falsehood'],
  ['The elders and nobles of Naboth’s city did exactly what Jezebel’s letters instructed. No cap, the local leaders joined her scheme.', 'scheme'],
  ['They announced a fast and placed Naboth before the people in the honored seat. For real, the setup went public.', 'scheme'],
  ['Two corrupt men sat opposite Naboth and falsely said he had cursed God and the king. The crowd took him outside the city and stoned him to death. Seriously, the lie killed him.', 'death'],
  ['They sent Jezebel the message: “Naboth has been stoned; he is dead.” For real, the plot reached its terrible end.', 'death'],
  ['Jezebel told Ahab, “Get up and claim the vineyard Naboth would not sell you. He is dead.” No cap, she turned a killing into a property grab.', 'scheme'],
  ['When Ahab heard Naboth was dead, he got up and went down to claim the vineyard. For real, he took the land.', 'vineyard'],
  ['Then the word of the LORD came to Elijah the Tishbite. Hold up, God saw what happened.', 'word'],
  ['The LORD sent Elijah down to meet Ahab in Naboth’s vineyard, where the king had gone to claim it. For real, the confrontation would happen on that land.', 'word'],
  ['Elijah was to say, “The LORD asks: Have you killed and taken possession too? Where dogs licked Naboth’s blood, dogs will lick your blood.” Seriously, judgment answered the crime.', 'judgment'],
  ['Ahab asked Elijah, “You found me, my enemy?” Elijah answered, “I found you because you sold yourself to evil in the LORD’s sight.” No cap, he named the king’s choice.', 'judgment'],
  ['God warned Ahab that disaster would come, his descendants would be wiped out, and no male of his household in Israel would remain. Seriously, the whole dynasty faced judgment.', 'judgment'],
  ['His house would become like Jeroboam son of Nebat’s and Baasha son of Ahijah’s, because he stirred God’s anger and led Israel into sin. For real, the judgment named the pattern.', 'judgment'],
  ['The LORD also said dogs would eat Jezebel by Jezreel’s wall. Seriously, her fate was named too.', 'judgment'],
  ['Any of Ahab’s house who died in the city would be eaten by dogs; any who died in the countryside by birds. No cap, the warning covered both places.', 'judgment'],
  ['No one sold himself to evil in the LORD’s sight like Ahab, urged on by Jezebel his wife. For real, the narrator holds both responsible.', 'judgment'],
  ['Ahab followed idols and acted vilely, like the Amorites the LORD had driven out before Israel. Seriously, his worship had gone deeply wrong.', 'judgment'],
  ['When Ahab heard these words, he tore his clothes, wore sackcloth, fasted, lay in sackcloth, and walked quietly. For real, he humbled himself.', 'humble'],
  ['Then the LORD’s word came again to Elijah the Tishbite. Hold up, God answered what Ahab did.', 'word'],
  ['The LORD said, “See how Ahab has humbled himself before me? Because he has, I will not bring the disaster in his days; it will come on his house in his son’s days.” No cap, the timing changed.', 'humble'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});

export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
