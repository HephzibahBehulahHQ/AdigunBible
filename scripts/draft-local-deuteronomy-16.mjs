import { writeFileSync } from 'node:fs';

// Each verse follows the saved chapter source; switches remain within one edition.
const rows = [
  {
    text: `Keep your eyes on Abib: {{he}}. Celebrate the LORD's Passover, for he brought you out of Egypt at night. {{pcm}}; {{yo}}; {{de}}. No cap, that night is part of the memory. {{fr}}.`,
    sw: [['pcm','Mark Abib keep Passover for God','observe Abib and keep Passover for God'],['yo','Ṣọ́ oṣù Abib kí o ṣe Ìrékọjá','observe Abib and keep Passover'],['de','Beachte den Monat Abib und feiere Passa','observe Abib and celebrate Passover'],['he','Shamor et chodesh haaviv veasita pesach','observe the month of Abib and keep Passover'],['fr','souviens-toi de la sortie nocturne','remember the departure at night']],
  },
  {
    text: `Bring the Passover sacrifice from your flock and herd to the LORD your God—{{he}}. It belongs at the place he chooses for his name, fam. {{pcm}}; {{yo}}; {{de}}. {{ig}}.`,
    sw: [['pcm','Carry flock and cattle go God place','bring flock and cattle to God’s place'],['yo','Rú ẹran agbo ní ibi tí Olúwa yàn','sacrifice flock animals at the place the LORD chooses'],['de','Opfere Herde und Rinder am erwählten Ort','sacrifice flock and cattle at the chosen place'],['he','Vezavachta pesach laAdonai Elohekha','offer Passover sacrifice to the LORD your God'],['ig','Nebe Chineke họọrọ maka aha ya','at the place God chose for his name']],
  },
  {
    text: `No leavened bread with that meal. For seven days eat the bread of affliction, unleavened, because you left Egypt in a rush. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, carry that day in your memory all your life. {{ha}}.`,
    sw: [['pcm','No chop bread wey get yeast','do not eat bread with leaven'],['yo','Má jẹ akara tí ó ní ìwúkàrà','do not eat bread containing leaven'],['de','Iss sieben Tage Brot ohne Sauerteig','eat bread without leaven for seven days'],['he','Lo tokhal alav chametz shivat yamim','do not eat leaven with it for seven days'],['ha','Ku tuna ranar fita daga Masar','remember the day of departure from Egypt']],
  },
  {
    text: `Keep leaven out of every part of your land for seven days. The meat sacrificed on that first evening must not sit till morning—{{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up, both parts of this instruction matter. {{jam}}.`,
    sw: [['pcm','No yeast anywhere for seven days','no leaven anywhere for seven days'],['yo','Má jẹ́ kí ìwúkàrà hàn fún ọjọ́ méje','do not let leaven appear for seven days'],['de','Kein Sauerteig sieben Tage im Gebiet','no leaven in the land for seven days'],['he','Lo yeraeh lekha seor shivat yamim','no leaven shall be seen with you for seven days'],['jam','Nuh lef di meat till morning','do not leave the meat until morning']],
  },
  {
    text: `Do not set up the Passover sacrifice inside just any town God gives you. {{he}}. {{pcm}}; {{yo}}; {{de}}. The location is not yours to freestyle, for real.`,
    sw: [['pcm','No sacrifice Passover for any town','do not sacrifice Passover in any town'],['yo','Má rú Ìrékọjá ní ìlú rẹ','do not sacrifice Passover in your town'],['de','Schlachte Passa nicht in deinen Städten','do not slaughter Passover in your towns'],['he','Lo tukhal lizboach et hapesach','you may not offer the Passover sacrifice']],
  },
  {
    text: `Go to the place the LORD chooses for his name. At sunset, when you came out of Egypt, offer the Passover there—{{he}}. {{pcm}}; {{yo}}; {{de}}. The timing and place stay locked in. {{fr}}.`,
    sw: [['pcm','Go place God choose at sunset','go to God’s chosen place at sunset'],['yo','Ní ìwọ̀ oòrùn rúbọ ní ibi tí Olúwa yàn','at sunset sacrifice in the place the LORD chooses'],['de','Opfere bei Sonnenuntergang am erwählten Ort','sacrifice at sunset in the chosen place'],['he','Ki im el hamakom asher yivchar Adonai','only at the place the LORD chooses'],['fr','au coucher du soleil là-bas','at sunset there']],
  },
  {
    text: `Cook and eat the offering at the place the LORD chooses. {{he}}; {{pcm}}; {{yo}}; {{de}}. Then morning comes and you head back to your tents, fam. {{ig}}.`,
    sw: [['pcm','Cook am chop for God place','cook it and eat at God’s place'],['yo','Sè é kí o jẹ ní ibi tí Olúwa yàn','cook and eat it where the LORD chooses'],['de','Bereite es zu und iss am erwählten Ort','prepare and eat it in the chosen place'],['he','Uvishalta veakhalta bamakom asher yivchar','cook and eat it at the chosen place'],['ig','Nụ ya n’ebe Chineke họọrọ','eat it where God chose']],
  },
  {
    text: `For six days, keep eating unleavened bread. On day seven, gather solemnly for the LORD your God and do no work. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, that last day belongs to the assembly. {{ha}}.`,
    sw: [['pcm','Six days chop bread without yeast','eat bread without leaven for six days'],['yo','Ọjọ́ kẹje jẹ ìpéjọpọ̀ fún Olúwa','the seventh day is an assembly for the LORD'],['de','Am siebten Tag versammelt euch feierlich','assemble solemnly on the seventh day'],['he','Uvayom hashvii atzeret laAdonai Elohekha','on the seventh day an assembly for the LORD your God'],['ha','Kada ku yi aiki ranar bakwai','do not work on the seventh day']],
  },
  {
    text: `Start the seven-week count when the sickle first cuts the standing grain. {{he}}; {{pcm}}; {{yo}}; {{de}}. Keep the count from harvest's first swing, for real. {{jam}}.`,
    sw: [['pcm','Count seven weeks from first harvest','count seven weeks from the first harvest'],['yo','Ka ọ̀sẹ̀ méje láti ìbẹ̀rẹ̀ ìkórè','count seven weeks from the start of harvest'],['de','Zähle sieben Wochen ab dem ersten Schnitt','count seven weeks from the first cut'],['he','Shivah shavuot tispor lakh','count seven weeks for yourself'],['jam','Count from when sickle touch grain','count from when the sickle touches grain']],
  },
  {
    text: `Then celebrate the Feast of Weeks for the LORD your God. Bring a freewill gift from your own hand, in step with how he has blessed you—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, generosity follows the blessing. {{fr}}.`,
    sw: [['pcm','Bring free gift as God bless','bring a freewill gift according to God’s blessing'],['yo','Mú ẹbọ àtinúwá bí Olúwa ṣe bù kún ọ','bring a freewill offering as the LORD has blessed you'],['de','Bring eine freiwillige Gabe nach dem Segen','bring a freewill gift according to the blessing'],['he','Veasita chag shavuot laAdonai Elohekha','celebrate the Feast of Weeks for the LORD your God'],['fr','offre selon la bénédiction reçue','offer according to the blessing received']],
  },
  {
    text: `Rejoice before the LORD at his chosen place. Bring sons, daughters, male and female servants, Levites, foreigners, orphans, and widows into the joy—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the whole community has a place at this gathering. {{ig}}.`,
    sw: [['pcm','Everybody join joy before God there','everyone joins in joy before God there'],['yo','Ẹ yọ̀ níwájú Olúwa pẹ̀lú gbogbo wọn','rejoice before the LORD with all of them'],['de','Freut euch gemeinsam vor dem HERRN','rejoice together before the LORD'],['he','Vesamakhta lifnei Adonai Elohekha','rejoice before the LORD your God'],['ig','Kpọọ ndị ọbịa na ụmụ mgbei','include foreigners and orphans']],
  },
  {
    text: `Remember the weight of your own slavery in Egypt. {{he}}. Then keep and do these laws—{{pcm}}; {{yo}}; {{de}}. That memory goes with obedience, for real.`,
    sw: [['pcm','Remember say una serve for Egypt','remember that you were enslaved in Egypt'],['yo','Rántí pé ẹrú ni ọ ní Ejibiti','remember that you were enslaved in Egypt'],['de','Denk daran dass du Sklave in Ägypten warst','remember that you were a slave in Egypt'],['he','Vezakharta ki eved hayita bemitzrayim','remember that you were a servant in Egypt']],
  },
  {
    text: `After grain and wine are gathered, celebrate the Feast of Booths for seven days. {{he}}; {{pcm}}; {{yo}}; {{de}}. The harvest is in; now mark the festival, fam. {{ha}}.`,
    sw: [['pcm','After harvest keep seven day booths','after harvest keep the seven-day Booths festival'],['yo','Ṣe àjọ̀dún Àgọ́ fún ọjọ́ méje','celebrate the Feast of Booths for seven days'],['de','Feiere das Laubhüttenfest sieben Tage lang','celebrate the Feast of Booths for seven days'],['he','Chag hasukot taaseh lekha shivat yamim','celebrate the Feast of Booths for seven days'],['ha','Bayan girbi ku yi biki','after the harvest celebrate']],
  },
  {
    text: `Let the festival joy spread, fam: sons and daughters, male and female servants, Levites, foreigners, orphans, and widows within your towns all share it. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{jam}}.`,
    sw: [['pcm','Make everybody rejoice for dis feast','let everyone rejoice at this feast'],['yo','Ẹ yọ̀ pẹ̀lú gbogbo ènìyàn ní àjọ̀dún','rejoice with everyone at the festival'],['de','Freut euch beim Fest mit allen','rejoice at the feast with everyone'],['he','Vesamakhta bechagekha ata uvenekha uvitekha','rejoice at your feast, you, your son, and your daughter'],['jam','Bring di whole community into joy','bring the whole community into joy']],
  },
  {
    text: `Seven days of festival at the LORD's chosen place. He blesses your harvest and all your work, so joy can rise all the way up—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, celebrate his provision.`,
    sw: [['pcm','Seven days celebrate wetin God bless','celebrate seven days because of God’s blessing'],['yo','Ṣe àjọ̀dún ọjọ́ méje ní ibi tí Olúwa yàn','celebrate seven days at the place the LORD chooses'],['de','Sieben Tage feiern wo der HERR erwählt','celebrate seven days where the LORD chooses'],['he','Shivat yamim tachog laAdonai Elohekha','celebrate seven days for the LORD your God']],
  },
  {
    text: `Three times each year, all your males show up before the LORD in his chosen place: Unleavened Bread, Weeks, and Booths. {{he}}; {{pcm}}; {{yo}}; {{de}}. Nobody arrives with empty hands, no cap. {{fr}}.`,
    sw: [['pcm','Three times men come before God','three times the men appear before God'],['yo','Ẹ wá níwájú Olúwa lẹ́ẹ̀mẹ́ta lọ́dún','appear before the LORD three times a year'],['de','Dreimal im Jahr erscheinen alle Männer','all men appear three times a year'],['he','Shalosh peamim bashanah yeraeh kol zekhurkha','all your males appear three times in the year'],['fr','ne viens pas les mains vides','do not come empty-handed']],
  },
  {
    text: `Each man gives what he can, shaped by the blessing the LORD your God has already given. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the gift follows what was received. {{ig}}.`,
    sw: [['pcm','Give as you fit from blessing','give as you are able from the blessing'],['yo','Fún ni bí agbára rẹ ṣe tó','give according to your ability'],['de','Jeder gibt entsprechend dem empfangenen Segen','each gives according to the blessing received'],['he','Ish kematnat yado kevirkat Adonai','each person gives according to the LORD’s blessing'],['ig','Nye dịka ngọzi e nyere gị','give according to the blessing given you']],
  },
  {
    text: `Put judges and officers in every town God gives your tribes. Their work? Give the people fair judgment—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, justice has to reach every gate. {{ha}}.`,
    sw: [['pcm','Put judges for every town gate','appoint judges for every town gate'],['yo','Yan onídàájọ́ ní gbogbo ìlú yín','appoint judges in all your towns'],['de','Setze Richter in allen deinen Städten ein','appoint judges in all your towns'],['he','Shoftim veshotrim titen lekha','appoint judges and officers for yourself'],['ha','Ku yi hukunci da adalci','judge with justice']],
  },
  {
    text: `Do not bend justice, play favorites, or take a bribe. A gift can blind even wise eyes and twist a righteous person's words—{{he}}. {{pcm}}; {{yo}}; {{de}}. That's not it, fam. {{jam}}.`,
    sw: [['pcm','No bend judgment or collect bribe','do not distort justice or take a bribe'],['yo','Má gba àbẹ̀tẹ́lẹ̀ tàbí yí ìdájọ́ padà','do not take a bribe or pervert judgment'],['de','Beuge das Recht nicht und nimm kein Bestechungsgeld','do not bend justice or take a bribe'],['he','Lo tateh mishpat lo takir panim','do not pervert justice or show partiality'],['jam','Bribe blind even wise people eye','a bribe blinds even wise people']],
  },
  {
    text: `Justice, then justice again—chase it with both hands. {{he}}; {{pcm}}; {{yo}}; {{de}}. That is how you live and inherit the land the LORD your God gives, for real. {{es}}.`,
    sw: [['pcm','Chase justice make una live there','pursue justice so you may live there'],['yo','Máa lépa òdodo kí o lè yè','pursue justice so you may live'],['de','Jage der Gerechtigkeit nach damit du lebst','pursue justice so you may live'],['he','Tzedek tzedek tirdof lemaan tichyeh','justice, justice pursue so you may live'],['es','persigue la justicia para vivir','pursue justice so you may live']],
  },
  {
    text: `Do not plant an Asherah tree beside the altar you make for the LORD your God. {{he}}; {{pcm}}; {{yo}}; {{de}}. Hold up, keep that worship space clear of the forbidden tree. {{sw}}.`,
    sw: [['pcm','No plant Asherah tree near altar','do not plant an Asherah tree near the altar'],['yo','Má gbin igi Aṣera lẹ́gbẹ̀ẹ́ pẹpẹ','do not plant an Asherah tree beside the altar'],['de','Pflanze keinen Aschera Baum neben dem Altar','do not plant an Asherah tree beside the altar'],['he','Lo tita lekha asherah kol etz','do not plant any Asherah tree for yourself'],['sw','Usipande mti karibu na madhabahu','do not plant a tree near the altar']],
  },
  {
    text: `And do not put up a sacred pillar or image for worship. The LORD your God hates it—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, do not set that thing up.`,
    sw: [['pcm','No stand image wey God hate','do not set up an image God hates'],['yo','Má gbé ère tí Olúwa kórìíra kalẹ̀','do not set up an image the LORD hates'],['de','Errichte kein Standbild das der HERR hasst','do not erect an image the LORD hates'],['he','Velo takim lekha matzevah asher sane Adonai','do not set up a pillar that the LORD hates']],
  },
];

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/^(?:LORD|God|Adonai|Olúwa|HERR|Elohekha|Chineke|Bwana)$/iu.test(token)) return '🙏';
  if (/(?:Passover|Pesach|Ìrékọjá|Passa|altar|pẹpẹ|Altar|sacrifice|offer|rúbọ)/iu.test(token)) return '🕊️';
  if (/(?:judge|justice|fair|righteous|òdodo|Gerechtigkeit|Richter|tzedek|mishpat)/iu.test(token)) return '💯';
  if (/(?:joy|rejoice|festival|feast|celebrat|àjọ̀dún|chag|Freut|biki)/iu.test(token)) return '❤️';
  if (/(?:Egypt|Masar|Ejibiti|Ägypten|Mitzrayim|land|harvest|grain|ọ̀sẹ̀|week|shavuot|Jahr|year)/iu.test(token)) return '🌍';
  if (/(?:give|gift|bring|fún|Nye|Gabe|bless|Segen|ngọzi)/iu.test(token)) return '🫶';
  if (/(?:bribe|hate|forbidden|affliction|slav|ẹrú|Sklave)/iu.test(token)) return '🔥';
  if (/(?:remember|watch|eyes|observe|Shamor|Rántí|Denk|tuna)/iu.test(token)) return '👀';
  return '✨';
};
const decorate = (text) => text.replace(word, (token) => `${token}${emojiFor(token)}`);
const lines = rows.map(({ text, sw }, index) => {
  const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
  }
  return `${index + 1}|${text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
    const name = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
    if (!name) return decorate(part);
    if (!switches[name]) throw new Error(`Verse ${index + 1}: missing ${name} switch`);
    const [, phrase, meaning] = switches[name];
    return `[[${name}|${decorate(phrase)}|${meaning}]]`;
  }).join('')}`;
});
writeFileSync('Deuteronomy/Chapter 16 - Working Draft.md',
  `# Deuteronomy 16 — local editorial draft\n\nSource: bible.zip, bible/Deuteronomy/Chapter 16.txt. Editorial and visual review pending.\n\n${lines.join('\n')}\n`);
console.log(`Drafted ${lines.length} verses`);
