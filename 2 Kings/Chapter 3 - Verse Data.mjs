// Original local draft from the owner's saved 2 Kings 3 source.
import revisions from './Chapter 3 - Woven Revision.mjs';
const core = {
  reign:[
    ['pcm','Jehoram rule Israel for Samaria','Jehoram ruled Israel in Samaria'],
    ['yo','Jèhórámù jọba lórí Ísírẹ́lì','Jehoram reigned over Israel'],
    ['de','Joram regierte über Israel in Samaria','Jehoram ruled Israel in Samaria'],
    ['he','Yehoram malakh al Yisrael beShomron','Jehoram reigned over Israel in Samaria'],
  ],
  moab:[
    ['pcm','Moab king dey stand against Israel','Moab’s king opposed Israel'],
    ['yo','Ọba Móábù dojú kọ Ísírẹ́lì','Moab’s king opposed Israel'],
    ['de','Moabs König stellte sich gegen Israel','Moab’s king opposed Israel'],
    ['he','melekh Moav amad neged Yisrael','Moab’s king stood against Israel'],
  ],
  tribute:[
    ['pcm','Moab king pay sheep tribute','Moab’s king paid sheep tribute'],
    ['yo','Ọba Móábù san owó orí àgùntàn','Moab’s king paid tribute in sheep'],
    ['de','Moabs König zahlte Tribut mit Schafen','Moab’s king paid tribute in sheep'],
    ['he','melekh Moav natan tson lemelekh Yisrael','Moab’s king gave sheep to Israel’s king'],
  ],
  campaign:[
    ['pcm','Jehoram plan fight against Moab','Jehoram planned war against Moab'],
    ['yo','Jèhórámù pète ogun sí Móábù','Jehoram planned war against Moab'],
    ['de','Joram plante Krieg gegen Moab','Jehoram planned war against Moab'],
    ['he','Yehoram khashav milchamah al Moav','Jehoram planned war against Moab'],
  ],
  alliance:[
    ['pcm','Three kings waka fight Moab','three kings went to fight Moab'],
    ['yo','Àwọn ọba mẹ́ta lọ bá Móábù jà','three kings went to fight Moab'],
    ['de','Drei Könige zogen gegen Moab','three kings marched against Moab'],
    ['he','shloshah melakhim halekhu el Moav','three kings went against Moab'],
  ],
  dry:[
    ['pcm','Dem no get water for road','they had no water on the road'],
    ['yo','Wọ́n kò ní omi lójú ọ̀nà','they had no water on the road'],
    ['de','Sie hatten unterwegs kein Wasser','they had no water on the way'],
    ['he','lo hayu lahem mayim baderekh','they had no water on the way'],
  ],
  elisha:[
    ['pcm','Elisha na prophet of God','Elisha is God’s prophet'],
    ['yo','Èlíṣà jẹ́ wòlíì Olúwa','Elisha is the LORD’s prophet'],
    ['de','Elisa war ein Prophet Gottes','Elisha was a prophet of God'],
    ['he','Elisha hayah navi leAdonai','Elisha was a prophet of the LORD'],
  ],
  waterpromise:[
    ['pcm','God promise water for valley','God promised water for the valley'],
    ['yo','Olúwa ṣèlérí omi fún àfonífojì','the LORD promised water for the valley'],
    ['de','Gott versprach Wasser für das Tal','God promised water for the valley'],
    ['he','Adonai hivtiakh mayim lanachal hazeh','the LORD promised water for this valley'],
  ],
  water:[
    ['pcm','God send water fill valley','God sent water to fill the valley'],
    ['yo','Olúwa fi omi kún àfonífojì','the LORD filled the valley with water'],
    ['de','Gott füllte das Tal mit Wasser','God filled the valley with water'],
    ['he','Adonai male et hanachal mayim','the LORD filled the valley with water'],
  ],
  battle:[
    ['pcm','Moab and Israel fight for field','Moab and Israel fought on the field'],
    ['yo','Móábù àti Ísírẹ́lì bá ara wọn jà','Moab and Israel fought each other'],
    ['de','Moab und Israel kämpften gegeneinander','Moab and Israel fought each other'],
    ['he','Moav veYisrael nilchamu zeh bazeh','Moab and Israel fought each other'],
  ],
  muster:[
    ['pcm','Moab people gather for fight','Moab’s people gathered for battle'],
    ['yo','Àwọn Móábù péjọ fún ogun','the Moabites gathered for battle'],
    ['de','Die Moabiter versammelten sich zum Kampf','the Moabites assembled for battle'],
    ['he','anshei Moav neesfu lamilchamah','the Moabites assembled for battle'],
  ],
  crisis:[
    ['pcm','Moab king face bad battle','Moab’s king faced a hard battle'],
    ['yo','Ọba Móábù dojú kọ ogun líle','Moab’s king faced a hard battle'],
    ['de','Moabs König stand schwer unter Druck','Moab’s king was under heavy pressure'],
    ['he','melekh Moav raah ki chazqah hamilchamah','Moab’s king saw the battle was fierce'],
  ],
};
const extra = {
  1:['fr','douze ans de règne','twelve years of reign'],
  2:['ig','o wepụrụ ihe oyiyi Bel','he removed Baal’s image'],
  3:['ha','ya bi zunubin Yerobowam','he followed Jeroboam’s sin'],
  4:['jam','nuff sheep an wool fi Israel','many sheep and wool for Israel'],
  5:['es','Moab se rebeló después','Moab rebelled afterward'],
  6:['sw','alihesabu watu wote wa Israeli','he counted all Israel’s people'],
  7:['fr','mon peuple comme ton peuple','my people like your people'],
  8:['ig','ụzọ si n’ọzara Edom','the way through Edom’s wilderness'],
  9:['ha','ruwa ya ƙare musu','their water ran out'],
  10:['jam','di three king dem in trouble','the three kings are in trouble'],
  11:['fr','cherchons un prophète du Seigneur','let us seek a prophet of the LORD'],
  12:['ig','okwu Chineke dị ya','God’s word is with him'],
  13:['ha','ka tafi wurin annabawanka','go to your prophets'],
  14:['jam','mi respect di Judah king','I respect Judah’s king'],
  15:['fr','la musique commença à jouer','the music began to play'],
  16:['ig','gwuonụ olulu n’ndagwurugwu a','dig ditches in this valley'],
  17:['ha','ruwa zai cika kwarin','water will fill the valley'],
  18:['jam','Moab go fall inna yuh hand','Moab will fall into your hand'],
};
const verses = [
  ['Jehoram son of Ahab became king over Israel in Samaria in Jehoshaphat’s eighteenth year in Judah, and he ruled twelve years. For real, the dates put both thrones side by side.', 'reign'],
  ['He did evil in the LORD’s sight, though less like his parents: he removed the Baal pillar his father had made. No cap, one idol came down, but the verdict was still evil.', 'reign'],
  ['He kept following Jeroboam son of Nebat’s sins, the ones that led Israel astray; he never left that path. Seriously, the reform stopped short.', 'reign'],
  ['Mesha king of Moab raised sheep and paid Israel’s king 100,000 lambs and the wool of 100,000 rams. Hold up, that was the scale of the tribute.', 'tribute'],
  ['After Ahab died, Moab’s king rebelled against Israel’s king. For real, the tribute relationship broke.', 'moab'],
  ['Jehoram left Samaria and counted all Israel for war. No cap, he began assembling the force.', 'campaign'],
  ['He asked Jehoshaphat king of Judah to join his campaign against rebellious Moab. Jehoshaphat pledged his people and horses alongside his. For real, the alliance formed.', 'campaign'],
  ['They chose the route through Edom’s wilderness. No cap, that was the way toward Moab.', 'campaign'],
  ['Israel’s king, Judah’s king, and Edom’s king traveled a winding seven-day route. Then the army and its animals ran out of water. Seriously, the march hit a crisis.', 'dry'],
  ['Israel’s king cried that the LORD had gathered the three kings only to hand them over to Moab. Hold up, he saw disaster ahead.', 'dry'],
  ['Jehoshaphat asked for a prophet of the LORD. An Israelite servant pointed to Elisha son of Shaphat, who had served Elijah, as the one nearby. For real, they had someone to consult.', 'elisha'],
  ['Jehoshaphat said the LORD’s word was with Elisha, so all three kings went down to him. No cap, they sought the prophet together.', 'elisha'],
  ['Elisha challenged Israel’s king to seek the prophets of his parents instead. The king again claimed the LORD had gathered the three kings to hand them to Moab. Seriously, Elisha did not flatter him.', 'elisha'],
  ['Elisha swore by the living LORD of hosts that he would not even look at Israel’s king if he did not respect Jehoshaphat king of Judah. For real, Jehoshaphat mattered here.', 'elisha'],
  ['Elisha asked for a musician. As the music played, the LORD’s hand came upon him. Hold up, the word arrived as the music sounded.', 'elisha'],
  ['Elisha declared the LORD’s command: dig ditches all through this valley. No cap, they had work to do before seeing water.', 'elisha'],
  ['The LORD said they would see no wind or rain, yet water would fill the valley for the people and their livestock to drink. For real, provision would arrive unseen.', 'waterpromise'],
  ['The LORD said this was a small thing for him; he would also hand Moab over to them. No cap, water was not the end of the promise.', 'waterpromise'],
  ['They were to strike fortified and prized cities, cut good trees, block springs, and fill fertile fields with stones. Seriously, the coming campaign would devastate the land.', 'elisha'],
  ['At morning offering time, water flowed from Edom’s direction and filled the land. Hold up, the promise became water on the ground.', 'water'],
  ['Moab heard the kings were coming. Everyone able to bear arms gathered and took position at the border. For real, they prepared to fight.', 'muster'],
  ['At dawn, sunlight hit the water; from across the valley Moab saw it looking red like blood. Hold up, the light fooled their eyes.', 'water'],
  ['They cried, “It is blood! The kings must have killed each other. Moab, take the spoil!” No cap, they mistook the water for a victory.', 'water'],
  ['But when Moab reached Israel’s camp, the Israelites rose and struck them. Moab fled, and Israel pursued and struck them across their land. Seriously, the ambush turned against Moab.', 'battle'],
  ['The allies broke cities, stoned the good fields, blocked springs, and felled good trees. Only Kir-hareseth’s stones stood, with slingers still attacking it. For real, the destruction followed the warning.', 'battle'],
  ['Moab’s king saw the fight was too fierce. He took 700 swordsmen and tried to break through to Edom’s king, but failed. Hold up, his last military push did not work.', 'crisis'],
  ['Then Moab’s king offered his eldest son, the heir, as a burnt offering on the wall. Great indignation came against Israel; the allied forces withdrew and went home. Seriously, the chapter ends with that horrifying act and retreat.', 'crisis'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 3 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
