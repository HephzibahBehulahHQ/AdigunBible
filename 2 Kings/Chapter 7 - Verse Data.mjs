// Original local draft from the owner's saved 2 Kings 7 source.
import revisions from './Chapter 7 - Woven Revision.mjs';
const core = {
  promise:[
    ['pcm','God promise food go cheap tomorrow','God promised food would be cheap tomorrow'],
    ['yo','Olúwa ṣèlérí oúnjẹ olówó péré lọ́la','the LORD promised inexpensive food tomorrow'],
    ['de','Gott versprach morgen günstiges Essen','God promised inexpensive food tomorrow'],
    ['he','Adonai hivtiakh okhel bezol machar','the LORD promised inexpensive food tomorrow'],
  ],
  men:[
    ['pcm','Four sick men sit for gate','four sick men sat at the gate'],
    ['yo','Ọkùnrin mẹ́rin aláìsàn jókòó lẹ́bàá ẹnu-bodè','four sick men sat at the gate'],
    ['de','Vier kranke Männer saßen am Tor','four sick men sat at the gate'],
    ['he','arbaah anashim chollim yashvu bashaar','four sick men sat at the gate'],
  ],
  camp:[
    ['pcm','Syria soldiers run leave camp','Syrian soldiers fled and left camp'],
    ['yo','Àwọn ọmọ-ogun Síríà sá fi ibùdó sílẹ̀','Syrian soldiers fled and left camp'],
    ['de','Syriens Soldaten flohen aus dem Lager','Syria’s soldiers fled the camp'],
    ['he','anshei Aram nasu min hamachaneh','the Syrians fled from camp'],
  ],
  news:[
    ['pcm','Four men carry good news city','four men brought good news to the city'],
    ['yo','Ọkùnrin mẹ́rin mú ìròyìn ayọ̀ wá','four men brought good news'],
    ['de','Vier Männer brachten der Stadt Nachricht','four men brought news to the city'],
    ['he','arbaah anashim heviu besorah lair','four men brought good news to the city'],
  ],
  search:[
    ['pcm','King send people check Syria camp','the king sent people to check Syria’s camp'],
    ['yo','Ọba rán ènìyàn láti wo ibùdó Síríà','the king sent people to inspect Syria’s camp'],
    ['de','Der König ließ Syriens Lager prüfen','the king had Syria’s camp checked'],
    ['he','hamelekh shalakh anashim livdok machaneh Aram','the king sent men to inspect Syria’s camp'],
  ],
  fulfilled:[
    ['pcm','God word happen for Samaria gate','God’s word came true at Samaria’s gate'],
    ['yo','Ọ̀rọ̀ Olúwa ṣẹ ní ẹnu-bodè Samáríà','the LORD’s word came true at Samaria’s gate'],
    ['de','Gottes Wort erfüllte sich am Stadttor','God’s word came true at the city gate'],
    ['he','devar Adonai qam bashaar Shomron','the LORD’s word stood at Samaria’s gate'],
  ],
};
const extra = {
  1:['fr','demain la farine coûtera moins','tomorrow flour will cost less'],
  2:['ig','ị ga-ahụ ma ị gaghị eri','you will see but will not eat'],
  3:['ha','mu huɗu muna nan','we four are here'],
  4:['jam','if wi stay wi dead','if we stay, we die'],
  5:['es','el campamento estaba vacío','the camp was empty'],
  6:['sw','walisikia sauti ya magari','they heard the sound of chariots'],
  7:['fr','ils abandonnèrent leurs chevaux','they abandoned their horses'],
  8:['ig','ha riri ma ṅụọ','they ate and drank'],
  9:['ha','mu faɗi labari mai daɗi','let us tell the good news'],
  10:['jam','nobody deh inna di camp','nobody is in the camp'],
  11:['fr','la nouvelle atteignit le roi','the news reached the king'],
  12:['ig','ha nwere ike zoo','they may be hiding'],
  13:['ha','a aika da dawakai biyar','send five horses'],
  14:['jam','send two horse fi check','send two horses to check'],
  15:['fr','la route était pleine de vêtements','the road was full of clothes'],
  16:['ig','ọnụ ahịa nri dara','the price of food fell'],
  17:['ha','jama a sun tattake shi','the crowd trampled him'],
  18:['jam','di word come true tomorrow','the word came true tomorrow'],
};
const verses = [
  ['Elisha said, “Hear the LORD’s word: by this time tomorrow, fine flour will sell for one shekel a measure and barley for one shekel per two measures at Samaria’s gate.” Hold up, famine prices were about to flip.', 'promise'],
  ['The officer who supported the king scoffed, “Even if the LORD opened heaven’s windows, could that happen?” Elisha answered, “You will see it, but you will not eat it.” No cap, the warning was personal.', 'promise'],
  ['Four men with a serious skin disease sat outside the city gate and asked each other why they should sit there until death. Seriously, they had no safe option.', 'men'],
  ['They reasoned: inside the city, famine meant death; sitting still meant death too. If they surrendered to Syria, they might live, or die anyway. For real, they chose the only chance left.', 'men'],
  ['At dusk they walked to the Syrian camp. At its edge, they found no one there. Hold up, the tents were standing but the soldiers were gone.', 'men'],
  ['The LORD had made Syria’s army hear chariots, horses, and a huge force. They assumed Israel had hired Hittite and Egyptian kings against them. No cap, a sound emptied the camp.', 'camp'],
  ['They fled at dusk, leaving tents, horses, donkeys, and everything else behind as they ran for their lives. For real, they did not pack.', 'camp'],
  ['The four men entered a tent, ate and drank, then carried off and hid silver, gold, and clothes. They returned and did the same in another tent. Hold up, hunger turned to abundance and grabbing.', 'camp'],
  ['Then they checked themselves: “This is a day of good news, and we are keeping quiet. Waiting until morning will bring trouble. Let us tell the king’s household.” For real, they knew the city needed to hear.', 'news'],
  ['They called to the gatekeepers and reported the Syrian camp empty, with no human voice, just tied horses and donkeys and tents still standing. No cap, they described what they had seen.', 'news'],
  ['The gatekeepers passed the report inward to the king’s household. For real, the news crossed the wall.', 'news'],
  ['The king woke at night and suspected a trap: Syria knew Israel was starving, so perhaps its soldiers hid in fields, waiting to catch people leaving the city. Hold up, he feared an ambush.', 'search'],
  ['An officer proposed sending five of the remaining horses to investigate; the risk was no worse than what faced the starving people left inside. For real, someone had to check.', 'search'],
  ['They used two chariot horses, and the king sent scouts after Syria’s army to see what happened. No cap, the test went out.', 'search'],
  ['The scouts followed as far as the Jordan and found the road littered with clothes and equipment Syrians dropped in their rush. They returned to tell the king. Hold up, the trail confirmed the flight.', 'search'],
  ['The people rushed out and stripped Syria’s camp. At Samaria’s gate, one measure of flour sold for a shekel and two measures of barley for a shekel, just as the LORD had said. For real, the price promise landed.', 'fulfilled'],
  ['The king assigned the officer who had doubted Elisha to manage the gate. The crowd trampled him there, and he died, exactly as the man of God had warned. Seriously, he saw relief but did not share it.', 'fulfilled'],
  ['The narrative recalls Elisha’s promise: by the next day, two measures of barley or one of fine flour would each cost a shekel at Samaria’s gate. No cap, the exact price had been spoken.', 'promise'],
  ['It recalls the officer’s answer too: even heaven’s windows could not make it happen. Elisha said he would see it but not eat. For real, the warning had also been exact.', 'promise'],
  ['That is what happened: the crowd trampled him at the gate, and he died. Seriously, the chapter closes on the fulfilled word.', 'fulfilled'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 7 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
