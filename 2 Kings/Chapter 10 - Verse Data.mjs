// Original local draft from the owner's saved 2 Kings 10 source.
import revisions from './Chapter 10 - Woven Revision.mjs';
const core = {
  letter:[
    ['pcm','Jehu send letter go Samaria leaders','Jehu sent a letter to Samaria’s leaders'],
    ['yo','Jéhù fi lẹ́tà ránṣẹ́ sí Samáríà','Jehu sent a letter to Samaria'],
    ['de','Jehu schickte Briefe nach Samaria','Jehu sent letters to Samaria'],
    ['he','Yehu shalakh sefarim el Shomron','Jehu sent letters to Samaria'],
  ],
  sons:[
    ['pcm','Ahab get seventy sons for Samaria','Ahab had seventy sons in Samaria'],
    ['yo','Áhábù ní àádọ́rin ọmọ ní Samáríà','Ahab had seventy sons in Samaria'],
    ['de','Ahab hatte siebzig Söhne in Samaria','Ahab had seventy sons in Samaria'],
    ['he','leAchav hayu shivim banim beShomron','Ahab had seventy sons in Samaria'],
  ],
  travel:[
    ['pcm','Jehu dey travel go Samaria','Jehu traveled toward Samaria'],
    ['yo','Jéhù ń rìn lọ sí Samáríà','Jehu traveled toward Samaria'],
    ['de','Jehu reiste weiter nach Samaria','Jehu traveled onward to Samaria'],
    ['he','Yehu halakh baderekh el Shomron','Jehu traveled on the road to Samaria'],
  ],
  kin:[
    ['pcm','Jehu meet Ahaziah brothers for road','Jehu met Ahaziah’s brothers on the road'],
    ['yo','Jéhù pàdé àwọn arákùnrin Ahásíà lójú ọ̀nà','Jehu met Ahaziah’s brothers on the road'],
    ['de','Jehu traf Ahasjas Brüder unterwegs','Jehu met Ahaziah’s brothers on the way'],
    ['he','Yehu pagash et achei Achazyahu baderekh','Jehu met Ahaziah’s brothers on the road'],
  ],
  rekhav:[
    ['pcm','Jehonadab ride with Jehu for Samaria','Jehonadab rode with Jehu to Samaria'],
    ['yo','Jèhónádábù bá Jéhù gun kẹ̀kẹ́ sí Samáríà','Jehonadab rode with Jehu to Samaria'],
    ['de','Jonadab fuhr mit Jehu nach Samaria','Jehonadab rode with Jehu to Samaria'],
    ['he','Yehonadav rakav im Yehu leShomron','Jehonadab rode with Jehu to Samaria'],
  ],
  baal:[
    ['pcm','Jehu target Baal worship for Israel','Jehu targeted Baal worship in Israel'],
    ['yo','Jéhù dojú kọ ìjọsìn Báálì ní Ísírẹ́lì','Jehu opposed Baal worship in Israel'],
    ['de','Jehu bekämpfte den Baalskult in Israel','Jehu opposed Baal worship in Israel'],
    ['he','Yehu nilcham baavodat Baal beYisrael','Jehu fought Baal worship in Israel'],
  ],
  reform:[
    ['pcm','Jehu leave golden calves for Israel','Jehu left Israel’s golden calves'],
    ['yo','Jéhù fi àwọn ọmọ màlúù wúrà sílẹ̀','Jehu left the golden calves'],
    ['de','Jehu ließ die goldenen Kälber bestehen','Jehu left the golden calves standing'],
    ['he','Yehu lo hesir et eglei hazahav','Jehu did not remove the golden calves'],
  ],
  losses:[
    ['pcm','Hazael strike Israel border lands','Hazael struck Israel’s border lands'],
    ['yo','Hásáẹ́lì kọlu àwọn ilẹ̀ ààlà Ísírẹ́lì','Hazael attacked Israel’s borderlands'],
    ['de','Hasael griff Israels Grenzgebiete an','Hazael attacked Israel’s borderlands'],
    ['he','Chazael hikkah et gevulot Yisrael','Hazael struck Israel’s borders'],
  ],
  reign:[
    ['pcm','Jehu rule Israel for Samaria','Jehu ruled Israel in Samaria'],
    ['yo','Jéhù jọba lórí Ísírẹ́lì ní Samáríà','Jehu ruled Israel in Samaria'],
    ['de','Jehu regierte Israel in Samaria','Jehu ruled Israel in Samaria'],
    ['he','Yehu malakh al Yisrael beShomron','Jehu ruled Israel in Samaria'],
  ],
};
const extra = {
  1:['fr','soixante-dix fils à Samarie','seventy sons in Samaria'],
  2:['ig','ụgbọ agha na ịnyịnya dị','chariots and horses are there'],
  3:['ha','ku zaɓi ɗan sarki mafi kyau','choose the best royal son'],
  4:['jam','two king cyaan face Jehu','two kings could not face Jehu'],
  5:['es','no elegiremos otro rey','we will not choose another king'],
  6:['sw','leteni vichwa vya wana','bring the sons’ heads'],
  7:['fr','ils tuèrent les soixante-dix','they killed the seventy'],
  8:['ig','dobe isi ha n’ọnụ ụzọ','place their heads at the gate'],
  9:['ha','wa ya kashe waɗannan','who killed these ones'],
  10:['jam','God word cyaan fall down','God’s word cannot fail'],
  11:['fr','aucun survivant dans sa maison','no survivor in his house'],
  12:['ig','ọ gara n’ụzọ Sameria','he went on the road to Samaria'],
  13:['ha','mu yan\'uwan Ahaziya ne','we are Ahaziah’s brothers'],
  14:['jam','forty-two man dem dead','forty-two men died'],
  15:['fr','donne-moi donc ta main','give me your hand'],
  16:['ig','bịa hụ ịnụ ọkụ n’obi m','come see my zeal'],
  17:['ha','ya hallaka gidan Ahab','he destroyed Ahab’s house'],
  18:['jam','mi go serve Baal plenty','I will serve Baal much'],
};
const verses = [
  ['Ahab had seventy sons in Samaria. Jehu sent letters there to Jezreel’s officials, elders, and the guardians of Ahab’s children. Hold up, he addressed the whole royal support network.', 'letter'],
  ['His letter reminded them that they had Ahab’s sons, chariots, horses, weapons, and a fortified city. No cap, they had resources to defend a throne.', 'letter'],
  ['He challenged them to pick the strongest son, put him on his father’s throne, and fight for Ahab’s house. For real, he forced their loyalty into the open.', 'letter'],
  ['They were terrified: two kings had already failed against Jehu, so how could they stand? Seriously, fear made the answer for them.', 'letter'],
  ['The palace steward, city governor, elders, and guardians answered Jehu: “We are your servants. We will do what you say; we will appoint no king.” No cap, they surrendered the choice.', 'letter'],
  ['Jehu wrote again: if they truly belonged to him, they were to bring the heads of Ahab’s sons to Jezreel by the next day. The seventy sons were with Samaria’s leading men. Seriously, his test demanded blood.', 'sons'],
  ['When the letter arrived, those men killed all seventy sons, put their heads in baskets, and sent them to Jezreel. Seriously, the rulers obeyed the brutal order.', 'sons'],
  ['Jehu heard the heads had arrived and ordered them stacked in two piles by the gate until morning. Seriously, the display was deliberate.', 'sons'],
  ['At dawn Jehu told the people they were innocent, then said he had plotted against and killed his master. “But who killed all these?” he asked. Hold up, he put the second killing in public view.', 'sons'],
  ['He declared that none of the LORD’s words against Ahab’s house would fail: what the LORD spoke through Elijah was coming true. No cap, he connected the deaths to prophecy.', 'sons'],
  ['Jehu killed everyone left of Ahab’s house in Jezreel, including his leading men, relatives, and priests, leaving none. Seriously, the purge continued.', 'sons'],
  ['Jehu set out for Samaria and reached the shearing place on the road. For real, the journey moved to another encounter.', 'travel'],
  ['There he met Ahaziah king of Judah’s brothers. They said they were going to greet the king’s and queen’s children. Hold up, they walked into Jehu’s path.', 'kin'],
  ['Jehu ordered them seized alive. At the shearing-place pit, his men killed all forty-two and left none. Seriously, the violence spread beyond Ahab’s immediate house.', 'kin'],
  ['Leaving there, Jehu met Jehonadab son of Rechab. He asked whether Jehonadab was loyal to him as he was to Jehonadab. Hearing yes, Jehu took his hand and brought him into the chariot. For real, an ally joined him.', 'rekhav'],
  ['Jehu told Jehonadab, “Come see my zeal for the LORD,” and they rode together. No cap, Jehu wanted him to witness what came next.', 'rekhav'],
  ['In Samaria, Jehu destroyed all who remained of Ahab’s house, just as the LORD had spoken to Elijah. Seriously, the family purge reached that city too.', 'rekhav'],
  ['Jehu gathered the people and announced, “Ahab served Baal a little; I will serve him much.” Hold up, he spoke as if he wanted deeper Baal worship.', 'baal'],
  ['He summoned every Baal prophet, servant, and priest to a great sacrifice, threatening death for anyone absent. The narrator says it was a trick to destroy them. Seriously, the invitation was a trap.', 'baal'],
  ['Jehu ordered a solemn assembly for Baal, and one was announced. For real, the summons went public.', 'baal'],
  ['He sent word across Israel. Baal’s worshipers packed Baal’s temple from wall to wall; none of those summoned stayed away. Hold up, the building filled.', 'baal'],
  ['Jehu ordered the keeper of the garments to bring robes for all Baal worshipers, and he did. No cap, everyone inside was marked out.', 'baal'],
  ['Jehu and Jehonadab went inside and told the crowd to make sure no servant of the LORD was present, only Baal worshipers. Seriously, the separation was part of the trap.', 'baal'],
  ['As sacrifices began, Jehu stationed eighty men outside and warned that any guard who let a target escape would pay with his own life. No cap, he sealed the exits.', 'baal'],
  ['After the burnt offering, Jehu ordered guards and captains to enter and kill everyone, letting none out. They struck the worshipers with swords and moved through Baal’s temple complex. Seriously, the killings were planned.', 'baal'],
  ['They brought Baal’s sacred images out of the temple and burned them. For real, the objects were destroyed too.', 'baal'],
  ['They smashed Baal’s pillar and demolished his temple, turning the site into a latrine that remained there. Hold up, the shrine was permanently repurposed.', 'baal'],
  ['So Jehu wiped out Baal worship from Israel. No cap, the narrator gives that summary.', 'baal'],
  ['Yet Jehu kept Jeroboam son of Nebat’s sin: the golden calves at Bethel and Dan stayed. Seriously, one idol system fell while another remained.', 'reform'],
  ['The LORD told Jehu that because he had carried out the judgment on Ahab’s house, Jehu’s descendants would sit on Israel’s throne through the fourth generation. For real, the promise named its limit.', 'reform'],
  ['Still, Jehu did not follow the LORD God of Israel’s law with all his heart; he kept Jeroboam’s sin. Seriously, the judgment of his own reign stayed mixed.', 'reform'],
  ['In those days the LORD began reducing Israel’s territory, and Hazael attacked its borderlands. For real, the kingdom started shrinking.', 'losses'],
  ['The losses stretched east of the Jordan: Gilead, Gad, Reuben, and Manasseh, from Aroer by the Arnon through Gilead and Bashan. No cap, the account names the land affected.', 'losses'],
  ['Jehu’s other deeds and strength are recorded in Israel’s royal chronicles. For real, there is more to his reign than this chapter.', 'reign'],
  ['Jehu died and was buried in Samaria; his son Jehoahaz ruled after him. Seriously, the next reign began.', 'reign'],
  ['Jehu ruled Israel in Samaria twenty-eight years. No cap, that was his full term.', 'reign'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 10 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
