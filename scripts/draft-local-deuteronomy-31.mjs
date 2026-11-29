import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const lines = [
  `Moses went out and delivered these words to all Israel. For real, the whole people had to hear the handoff.`,
  `“I'm 120 years old today,” he told them. “I cannot keep leading you in and out, and the LORD said I will not cross this Jordan.” No cap, Moses names the limit.`,
  `“The LORD your God crosses ahead of you, clears those nations away, and gives you their land; Joshua crosses ahead too, just as the LORD said.” For real, they are not going alone.`,
  `“The LORD will deal with those nations as he dealt with Sihon and Og, the Amorite kings, and their lands.” No cap, Israel has seen this pattern.`,
  `“He will hand them over before you, and you must act by every command I gave you.” For real, victory still comes with responsibility.`,
  `“Be strong. Keep your courage. Do not fear them: the LORD your God goes with you and will never fail or abandon you.” Stay strong, because that presence is the promise.`,
  `Moses called Joshua where all Israel could see: “Be strong and brave; you must go with this people into the land sworn to their ancestors and lead them to inherit it.” You got this, Joshua.`,
  `“The LORD goes ahead of you and stays with you. He won't fail or leave you, so don't fear or lose heart.” For real, Joshua can lean on that.`,
  `Moses wrote this law down and handed it to the Levite priests who carried the LORD's covenant ark and to Israel's elders. No cap, the words became a record.`,
  `He gave them the timing: after every seven years, during the year of release, at the Festival of Booths, bring this law out. For real, mark the calendar.`,
  `When Israel gathers before the LORD at the place he chooses, read the law aloud where everyone can hear. No cap, the whole nation gets the words.`,
  `Gather men, women, children, and resident foreigners, so all can hear, learn reverence for the LORD, and live out every word of this law. For real, nobody gets left outside the lesson.`,
  `Their children who do not yet know must hear too and learn to fear the LORD throughout their days in the land across the Jordan. No cap, the next generation matters.`,
  `The LORD told Moses, “Your death is near. Call Joshua and meet me at the tent so I can charge him.” Moses and Joshua went together and stood there. Seriously, the handoff is close.`,
  `The LORD appeared at the tent in a pillar of cloud, standing over its entrance. For real, his presence marked the doorway.`,
  `The LORD warned Moses: “You will lie with your ancestors; then this people will chase the foreign gods of the land, leave me, and break my covenant.” Seriously, hear the grief in that warning.`,
  `“My anger will burn; I will turn away and hide my face. Trouble will swallow them, and they'll ask, ‘Is this happening because our God is not among us?’” For real, that question will hurt.`,
  `“Yes, I will hide my face that day because they chose other gods and did evil.” Seriously, the LORD names the cause.`,
  `“Now write this song and teach it to Israel; put it in their mouths so it stands as my witness against them.” No cap, the song must be remembered.`,
  `“I'll bring them into the milk-and-honey land sworn to their ancestors. Once they eat their fill and grow comfortable, they'll serve other gods, provoke me, and break my covenant.” Seriously, comfort can turn into betrayal.`,
  `“When trouble hits, this song will testify against them; their descendants will still know it. I already know what they are inclined to do before I bring them in.” For real, the witness will outlast this day.`,
  `So Moses wrote the song that very day and taught it to Israel. No cap, the warning was put into words they could carry.`,
  `The LORD charged Joshua son of Nun: “Be strong and brave. You will bring Israel into the land I swore to give them, and I will be with you.” Stay strong, Joshua.`,
  `Moses kept writing until every word of the law was finished in the book. For real, he did not leave the record half done.`,
  `Then Moses turned to the Levites who carried the LORD's covenant ark and gave them an instruction. No cap, the written book had a place.`,
  `“Take this book of the law and set it beside the LORD your God's covenant ark, where it will stand as a witness against you.” For real, keep the testimony close.`,
  `“I know your rebellion and stiff neck. You've resisted the LORD while I'm alive and standing here; what will happen after I die?” Seriously, Moses is not pretending.`,
  `“Bring your tribal elders and officials together. I'll speak these words in their hearing and call heaven and earth to witness against them.” For real, the warning is public.`,
  `“I know that after my death you will turn off the commanded path and corrupt yourselves; later disaster will come because your works provoke the LORD.” Seriously, this is a hard forecast.`,
  `Moses spoke every word of this song in the hearing of the whole assembly of Israel. No cap, the entire people received it.`,
];
const company = [
  ['pcm','God go dey with una','God will be with you'],
  ['yo','Ọlọ́run yóò wà pẹ̀lú yín','God will be with you'],
  ['de','Gott wird mit euch gehen','God will go with you'],
  ['he','Adonai hu haholekh imakhem','The LORD is the one going with you'],
];
const law = [
  ['pcm','Make una hear dis law','Hear this law'],
  ['yo','Ẹ gbọ́ òfin yìí dáadáa','Hear this law carefully'],
  ['de','Hört dieses Gesetz alle zusammen','Hear this law all together'],
  ['he','Shemu et divrei hatorah hazot','Hear the words of this law'],
];
const call = [
  ['pcm','God call Moses and Joshua','God called Moses and Joshua'],
  ['yo','Ọlọ́run pe Mósè àti Jóṣúà','God called Moses and Joshua'],
  ['de','Gott rief Mose und Josua','God called Moses and Joshua'],
  ['he','Adonai kara leMoshe veliYehoshua mishkanah','The LORD called Moses and Joshua to the tent'],
];
const warning = [
  ['pcm','God warn dem about rebellion','God warned them about rebellion'],
  ['yo','Ọlọ́run kìlọ̀ fún wọn nípa ìṣọ̀tẹ̀','God warned them about rebellion'],
  ['de','Gott warnte sie vor Abfall','God warned them about apostasy'],
  ['he','Adonai hizhir al avodat elohim acherim','The LORD warned about worshiping other gods'],
];
const song = [
  ['pcm','Dis song go testify well','This song will testify'],
  ['yo','Orin yìí yóò jẹ́ ẹlẹ́rìí','This song will be a witness'],
  ['de','Dieses Lied wird Zeuge sein','This song will be a witness'],
  ['he','Hashirah hazot tihyeh leed','This song will be a witness'],
];
const extra = {
  fr:new Set([1,5,9,13]), ig:new Set([2,6,10,14]),
  ha:new Set([3,7,11,15]), jam:new Set([4,8,12,16]),
  es:new Set([17]), sw:new Set([18]),
};
const extraPhrases = {
  fr:['le Seigneur marche avec vous','The LORD goes with you'],
  ig:['Chineke ga-anọnyere unu niile','God will be with you all'],
  ha:['Allah zai kasance tare da ku','God will be with you'],
  jam:['God ago walk wid unnu','God will walk with you'],
  es:['Dios les advierte sobre la rebelión','God warns you about rebellion'],
  sw:['Mungu anawaonya kuhusu uasi wenu','God warns you about rebellion'],
};
const rows=lines.map((line,i)=>{
  const verse=i+1;
  const group=verse<=8?company:verse<=13?law:verse<=15?call:verse<=18?warning:verse<=23?song:law;
  const language=Object.keys(extra).find(key=>extra[key].has(verse));
  return {text:`${line} {{he}}; {{pcm}}; {{yo}}; {{de}}.${language?` {{${language}}}.`:''}`,
    sw:[...group,...(language?[[language,...extraPhrases[language]]]:[])]};
});
saveDeuteronomyDraft(31,rows);
