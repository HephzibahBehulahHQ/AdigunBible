// Source scaffold retained for comparison; the revised, woven draft is exported below.
import revisions from './Chapter 20 - Woven Revision.mjs';
// Each line keeps its source event; the four recurring switches are chosen by scene.
export const core = {
  siege: [
    ['pcm','Dem come fight for Samaria','they came to fight for Samaria'],
    ['yo','Wọ́n wá bá Samáríà jà','they came to fight Samaria'],
    ['de','Sie zogen gegen Samaria heran','they advanced against Samaria'],
    ['he','vayavo el Shomron lehilachem bah','he came to Samaria to fight against it'],
  ],
  demand: [
    ['pcm','King dey demand all your own','the king demands everything you own'],
    ['yo','Ọba ń béèrè gbogbo ohun rẹ','the king demands all your possessions'],
    ['de','Der König fordert deinen Besitz','the king demands your possessions'],
    ['he','hamelekh doresh et kol asher lekha','the king demands all that is yours'],
  ],
  message: [
    ['pcm','Dem carry word go meet king','they carried a message to the king'],
    ['yo','Wọ́n mú ọ̀rọ̀ lọ sọ fún ọba','they brought the message to the king'],
    ['de','Sie brachten dem König Nachricht','they brought the king news'],
    ['he','vayagidu et hadavar el hamelekh','they told the matter to the king'],
  ],
  refusal: [
    ['pcm','No gree give am dat one','do not agree to give him that'],
    ['yo','Má ṣe gbà fún un bẹ́ẹ̀','do not agree to that for him'],
    ['de','Stimme dieser Forderung nicht zu','do not agree to this demand'],
    ['he','al tishma veal toveh ladavar','do not listen or consent to the matter'],
  ],
  threat: [
    ['pcm','E dey boast say war go finish','he boasts that the war will end it'],
    ['yo','Ó ń ṣògo nípa ogun náà','he boasts about that war'],
    ['de','Er prahlt schon vor dem Kampf','he boasts before the battle'],
    ['he','hu mitpaer lifnei yom hamilchamah','he boasts before the day of battle'],
  ],
  lord: [
    ['pcm','God go show say na Him','God will show that he is Lord'],
    ['yo','Olúwa yóò fi ara rẹ̀ hàn','the LORD will reveal himself'],
    ['de','Der HERR zeigt seine Macht','the LORD shows his power'],
    ['he','ki ani Adonai beqerev Yisrael','for I am the LORD among Israel'],
  ],
  muster: [
    ['pcm','Dem count men wey go fight','they counted the men who would fight'],
    ['yo','Wọ́n ka àwọn ọkùnrin ogun','they counted the fighting men'],
    ['de','Sie zählten die Männer fürs Heer','they counted the men for the army'],
    ['he','vayifqod et anshei hamilchamah','he counted the men of war'],
  ],
  battle: [
    ['pcm','Israel men fight dem for field','Israel fought them on the field'],
    ['yo','Àwọn Ísírẹ́lì bá wọn jà','the Israelites fought them'],
    ['de','Israels Männer kämpften gegen sie','Israel’s men fought against them'],
    ['he','vayilachemu bnei Yisrael bahem','the sons of Israel fought against them'],
  ],
  escape: [
    ['pcm','Dem run leave battle for back','they fled and left the battle behind'],
    ['yo','Wọ́n sá kúrò ní ogun náà','they fled from the battle'],
    ['de','Sie flohen aus der Schlacht','they fled from the battle'],
    ['he','vayanusu mipnei hamilchamah hahi','they fled from that battle'],
  ],
  counsel: [
    ['pcm','Dem give king advice for war','they advised the king about war'],
    ['yo','Wọ́n gba ọba nímọ̀ràn ogun','they advised the king about war'],
    ['de','Sie gaben dem König Kriegsrat','they gave the king military counsel'],
    ['he','vayoatsu et hamelekh al hamilchamah','they advised the king about the war'],
  ],
  mercy: [
    ['pcm','Dem beg king make e spare life','they begged the king to spare life'],
    ['yo','Wọ́n bẹ ọba pé kó dá ẹ̀mí sí','they begged the king to spare life'],
    ['de','Sie baten den König um Gnade','they asked the king for mercy'],
    ['he','vayevakshu min hamelekh et chayav','they asked the king for his life'],
  ],
  prophet: [
    ['pcm','Prophet carry word from God come','the prophet brought a word from God'],
    ['yo','Wòlíì mú ọ̀rọ̀ Ọlọ́run wá','the prophet brought God’s word'],
    ['de','Der Prophet brachte Gottes Wort','the prophet brought God’s word'],
    ['he','hanavi hevi et devar Adonai','the prophet brought the word of the LORD'],
  ],
  judgment: [
    ['pcm','God judge wetin king do today','God judges what the king did today'],
    ['yo','Ọlọ́run dá ohun ọba ṣe lẹ́jọ́','God judges what the king did'],
    ['de','Gott richtet die Tat des Königs','God judges the king’s action'],
    ['he','Adonai shofet et maaseh hamelekh','the LORD judges the king’s deed'],
  ],
};
const extras = {
  1: ['fr','trente-deux rois avec lui','thirty-two kings with him'],
  2: ['ig','o zigara Ehab ozi','he sent Ahab a message'],
  3: ['ha','Azurfa da zinari nawa ne','the silver and gold are mine'],
  4: ['jam','mi an all weh mi have','I and all that I own'],
  5: ['es','entrega tu plata y oro','hand over your silver and gold'],
  6: ['sw','watumishi wangu watakuja kesho','my servants will come tomorrow'],
  7: ['fr','il cherche des ennuis maintenant','he seeks trouble now'],
  8: ['ig','ekwetala ihe ọ na-arịọ','do not agree to what he requests'],
  9: ['ha','na farko zan yi','I will do the first request'],
  10: ['jam','Samaria dust cyaan full dem hand','Samaria’s dust cannot fill their hands'],
  11: ['fr','ne te vante pas encore','do not boast yet'],
  12: ['ig','ha kwadebere ibuso obodo agha','they prepared to attack the city'],
  13: ['ha','Ubangiji zai ba ka nasara','the LORD will give you victory'],
  14: ['jam','a yuh fi start di fight','you are to start the fight'],
  15: ['fr','sept mille autres Israélites','seven thousand other Israelites'],
  16: ['ig','ha na-aṅụ mmanya n’ụlọikwuu','they were drinking wine in the shelters'],
  17: ['ha','mutane sun fito daga Samariya','men have come out of Samaria'],
  18: ['jam','tek dem alive either way','take them alive either way'],
};
const verses = [
  ['Ben-hadad, Syria’s king, rolled up with thirty-two kings, horses, and chariots, then ringed Samaria for war. Hold up, that is a whole coalition at the gate.', 'siege','fr'],
  ['He sent messengers inside the city to Ahab, Israel’s king, carrying Ben-hadad’s words. For real, the demand came straight to the throne.', 'message','ig'],
  ['“Your silver and gold are mine; your best wives and children too,” Ben-hadad claimed. No cap, he demanded the whole family and treasure.', 'demand','ha'],
  ['Israel’s king answered, “My lord the king, as you say: I and all I own are yours.” Lowkey, Ahab yielded to the first demand.', 'demand','jam'],
  ['The messengers came back: “Ben-hadad already told you to hand over silver, gold, wives, and children.” Wait a minute, they repeated the terms.', 'message','es'],
  ['“Tomorrow about this time, my servants will search your house and your officials’ houses, grabbing whatever catches your eye.” For real, now they wanted a raid too.', 'demand','sw'],
  ['Ahab called the land’s elders: “See the trouble this man is chasing? I did not refuse his demand for my wives, children, silver, or gold.” Seriously, he asked them to notice the escalation.', 'demand','fr'],
  ['Every elder and the people answered, “Do not listen; do not agree.” No cap, they rejected the new demand together.', 'refusal','ig'],
  ['Ahab told Ben-hadad’s messengers, “I will do what your first message asked, but I cannot do this next thing.” They carried that answer back. For real, the line was drawn.', 'message','ha'],
  ['Ben-hadad swore by his gods that Samaria’s dust would not fill a handful for each of his followers. Hold up, he boasted his army would overwhelm the city.', 'threat','jam'],
  ['Ahab shot back, “Tell him: the one putting on armor should not brag like the one taking it off.” No cap, victory had not happened yet.', 'threat','fr'],
  ['Ben-hadad heard that while drinking with the thirty-two kings in their shelters. He ordered his men to get in position against the city. For real, the siege turned toward combat.', 'siege','ig'],
  ['A prophet came to Ahab: “The LORD says, See that massive crowd? Today I will hand it to you, so you will know I am the LORD.” Highkey, the promise was God’s.', 'lord','ha'],
  ['Ahab asked, “Through whom?” The prophet said the provincial commanders’ young men. Ahab asked who would start the fight; the answer was, “You.” For real, the plan was clear.', 'prophet','jam'],
  ['Ahab counted 232 of those young men, then 7,000 from Israel’s people behind them. No cap, that was the force he mustered.', 'muster','fr'],
  ['They went out at noon. Meanwhile Ben-hadad and his thirty-two allied kings were getting drunk in their shelters. Hold up, the attack caught them drinking.', 'battle','ig'],
  ['The provincial commanders’ young men stepped out first. Ben-hadad sent scouts and got the report: men were coming from Samaria. For real, he saw the first wave.', 'battle','ha'],
  ['Ben-hadad ordered, “If they come for peace, take them alive; if they come for war, take them alive.” No cap, either way he wanted captives.', 'threat','jam'],
  ['Those young men came out of the city, with the rest of the army following them. For real, Israel moved as the prophet had said.', 'muster'],
  ['Each young man struck his opponent; the Syrians fled and Israel chased them. Ben-hadad escaped on horseback with horsemen. Hold up, the siege force broke.', 'escape'],
  ['Israel’s king came out and struck the horses and chariots; many Syrians died in that defeat. For real, the battlefield went Israel’s way.', 'battle'],
  ['The prophet warned Ahab, “Strengthen yourself and pay attention to what you do; Syria’s king will return when the year turns.” No cap, this win was not the end.', 'prophet'],
  ['Syria’s servants told their king, “Israel’s gods are hill gods. Fight them on level ground and we will be stronger.” For real, their explanation missed the LORD entirely.', 'counsel'],
  ['They advised him to remove each allied king from command and replace them with captains. For real, they wanted a different command structure.', 'counsel'],
  ['“Recruit an army matching what you lost, horse for horse and chariot for chariot; fight on the plain and we will beat them.” Ben-hadad listened and did it. No cap, he rebuilt for round two.', 'counsel'],
  ['When the year turned, Ben-hadad counted the Syrians and marched to Aphek to fight Israel. For real, the warning became reality.', 'muster'],
  ['Israel counted its men, gathered them, and camped opposite Syria like two tiny flocks of goats; Syrians filled the land. Hold up, the size gap was wild.', 'muster'],
  ['A man of God told Israel’s king: “The Syrians say the LORD rules hills but not valleys. I will give this massive force into your hands, and you will know I am the LORD.” No cap, God answered that claim.', 'lord'],
  ['The armies camped opposite each other seven days. On day seven they fought; Israel killed 100,000 Syrian foot soldiers in one day. For real, the battle was devastating.', 'battle'],
  ['The rest fled into Aphek. A wall fell on 27,000 survivors, while Ben-hadad hid in an inner room. Hold up, he was still alive but trapped.', 'escape'],
  ['His servants said Israel’s kings had a reputation for mercy. They proposed sackcloth on their waists and ropes on their heads, hoping Israel’s king would spare his life. Lowkey, surrender was their last option.', 'mercy'],
  ['They went to Ahab dressed that way and pleaded, “Your servant Ben-hadad asks to live.” Ahab replied, “Is he still alive? He is my brother.” For real, Ahab offered welcome.', 'mercy'],
  ['The men seized on Ahab’s word and said, “Your brother Ben-hadad.” Ahab ordered them to bring him; Ben-hadad came and Ahab lifted him into his chariot. Hold up, the captive became a guest.', 'mercy'],
  ['Ben-hadad promised to return cities his father took from Ahab’s father and allow Ahab trading streets in Damascus, as his father had in Samaria. Ahab made a covenant and let him go. No cap, that was the deal.', 'mercy'],
  ['By the LORD’s word, one of the prophets’ sons asked his neighbor to strike him. The man refused. For real, the command was part of a prophetic sign.', 'prophet'],
  ['The prophet told him, “You disobeyed the LORD, so a lion will kill you when you leave.” A lion met and killed him. Seriously, the warning came true.', 'judgment'],
  ['The prophet found another man and asked him to strike; this man did strike and wounded him. For real, the sign took shape.', 'prophet'],
  ['Then the prophet waited beside the road for the king, disguising himself with a covering over his face. Lowkey, Ahab would not recognize him at first.', 'prophet'],
  ['As Ahab passed, the prophet cried out with a battlefield story: someone entrusted him with a captive and warned that losing the man would cost his life or a talent of silver. No cap, those were the stated terms.', 'judgment'],
  ['“I was busy here and there, and he vanished.” Ahab said, “That is your judgment; you decided it yourself.” Hold up, the king pronounced the verdict.', 'judgment'],
  ['The prophet quickly removed the disguise from his face. Ahab recognized him as one of the prophets. For real, the story was a mirror.', 'prophet'],
  ['The prophet said, “The LORD says: You let go a man I had devoted to destruction. Your life will answer for his life, and your people for his people.” No cap, this was God’s judgment on Ahab’s release.', 'judgment'],
  ['Israel’s king went home to Samaria weighed down and angry. Seriously, he heard the verdict and carried it home.', 'judgment'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const extra = extras[i + 1];
  const entries = [...core[scene], ...(extra ? [extra] : [])];
  const markers = '{{pcm}}; {{yo}}; {{de}}; {{he}}.';
  const text = `${prose.replace(/’/gu, "'")} ${markers}${extra ? ` {{${extra[0]}}}.` : ''}`;
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene ${scene}`);
  return [text, ...entries];
});

export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
