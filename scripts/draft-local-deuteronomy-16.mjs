import { writeFileSync } from 'node:fs';

// Each verse follows the saved chapter source; switches remain within one edition.
const rows = [
  {
    text: `Abib rolls around: {{yo}}, and {{he}}, because {{pcm}} {{de}}. No cap, the LORD's rescue sets Passover's clock. {{fr}}.`,
    sw: [['pcm','God carry una comot','God brought you out'],['yo','Ṣọ́ oṣù Abib dáadáa','observe the month of Abib carefully'],['de','bei Nacht aus Ägypten','out of Egypt at night'],['he','Veasita pesach laAdonai Elohekha','celebrate Passover to the LORD your God'],['fr','souviens-toi de la sortie nocturne','remember the departure at night']],
  },
  {
    text: `For Passover, bring animals {{pcm}} and {{he}} {{yo}}, {{de}}. Fam, the LORD chooses the place for his name. {{ig}}.`,
    sw: [['pcm','from una flock and cattle','from your flock and cattle'],['yo','ní ibi tí Olúwa yàn','at the place the LORD chose'],['de','wo sein Name wohnt','where his name dwells'],['he','Vezavachta pesach laAdonai Elohekha','offer the Passover sacrifice to the LORD your God'],['ig','Nebe Chineke họọrọ maka aha ya','at the place God chose for his name']],
  },
  {
    text: `With that meal, {{pcm}}; {{yo}} without yeast, {{de}} from Egypt. {{he}} all your life. For real, the rush becomes memory. {{ha}}.`,
    sw: [['pcm','no chop bread wey rise','do not eat leavened bread'],['yo','fún ọjọ́ méje jẹ àkàrà ìpọ́njú','for seven days eat the bread of affliction'],['de','weil ihr eilig auszogt','because you departed in haste'],['he',"Lema'an tizkor et yom tzetkha",'so you remember the day of your departure'],['ha','Ku tuna ranar fita daga Masar','remember the day of departure from Egypt']],
  },
  {
    text: `{{he}} {{pcm}}; and for that first evening's offering, {{yo}} {{de}}. Hold up, both the yeast ban and the meat rule matter. {{jam}}.`,
    sw: [['pcm','for all una land','throughout all your land'],['yo','Ẹ má fi ẹran sílẹ̀ títí di òwúrọ̀','do not leave the meat until morning'],['de','das Opferfleisch bleibt nicht liegen','the sacrifice meat must not remain'],['he','Lo yeraeh lekha seor shivat yamim','no leaven shall be seen with you for seven days'],['jam','Nuh lef di meat till morning','do not leave the meat until morning']],
  },
  {
    text: `{{yo}} are not automatic altars for {{he}}; {{pcm}} {{de}}. No cap, the LORD chooses where the offering happens.`,
    sw: [['pcm','no do am for town','do not offer it in town'],['yo','Àwọn ìlú tí Olúwa fún ọ','the towns the LORD gave you'],['de','nicht in deinen Städten','not in your towns'],['he','et hapesach laAdonai Elohekha','the Passover for the LORD your God']],
  },
  {
    text: `{{he}}: head {{pcm}}, and at {{yo}}—{{de}} from Egypt—offer the Passover right there. For real, the timing and place are fixed. {{fr}}.`,
    sw: [['pcm','to place wey God choose','to the place God chooses'],['yo','ní ìwọ̀ oòrùn ọjọ́ náà','at sunset that day'],['de','zur Stunde eures Auszugs','at the hour of your departure'],['he','Ki im el hamakom asher yivchar Adonai','only at the place the LORD chooses'],['fr','au coucher du soleil là-bas','at sunset there']],
  },
  {
    text: `At {{yo}}, {{he}}—{{pcm}}—and when morning comes, {{de}}. Fam, the meal happens where the LORD chooses, then home to your tents. {{ig}}.`,
    sw: [['pcm','cook am chop am there','cook and eat it there'],['yo','ibi tí Olúwa yàn','the place the LORD chose'],['de','geht zurück zu euren Zelten','go back to your tents'],['he','Uvishalta veakhalta bamakom asher yivchar','cook and eat it at the chosen place'],['ig','Nụ ya n’ebe Chineke họọrọ','eat it where God chose']],
  },
  {
    text: `{{pcm}}; on day seven, {{he}}—{{yo}}—so {{de}}. No cap, six days of unleavened bread close with a solemn gathering and rest. {{ha}}.`,
    sw: [['pcm','six days chop bread without yeast','eat unleavened bread for six days'],['yo','Ọjọ́ kẹje jẹ ìpéjọpọ̀ fún Olúwa','the seventh day is an assembly for the LORD'],['de','arbeitet an diesem Tag nicht','do not work on that day'],['he','Uvayom hashvii atzeret laAdonai Elohekha','on the seventh day an assembly for the LORD your God'],['ha','Kada ku yi aiki ranar bakwai','do not work on the seventh day']],
  },
  {
    text: `Once {{yo}}, {{he}}—{{pcm}} {{de}}. For real, the sickle's first cut starts the seven-week count. {{jam}}.`,
    sw: [['pcm','start from di first harvest','start from the first harvest'],['yo','dòjé kọ́kọ́ gé ọkà dúró','the sickle first cuts standing grain'],['de','sieben Wochen ab jetzt','seven weeks from now'],['he','Shivah shavuot tispor lakh','count seven weeks for yourself'],['jam','Count from when sickle touch grain','count from when the sickle touches grain']],
  },
  {
    text: `{{he}}—{{pcm}}—and bring {{de}} {{yo}}. For real, the freewill gift follows the blessing. {{fr}}.`,
    sw: [['pcm','make una celebrate with God','celebrate with God'],['yo','bí Olúwa ṣe bù kún ọ','as the LORD has blessed you'],['de','eine freiwillige Gabe aus deiner Hand','a freewill gift from your hand'],['he','Veasita chag shavuot laAdonai Elohekha','celebrate the Feast of Weeks for the LORD your God'],['fr','offre selon la bénédiction reçue','offer according to the blessing received']],
  },
  {
    text: `{{he}} at his chosen place; bring {{yo}}, {{de}}, Levites, foreigners, orphans, and widows into that joy. {{pcm}}. For real, the whole community shares it. {{ig}}.`,
    sw: [['pcm','make all dem rejoice there','let all of them rejoice there'],['yo','àwọn ọmọkùnrin àti ọmọbìnrin rẹ','your sons and daughters'],['de','deine Knechte und deine Mägde','your male and female servants'],['he','Vesamakhta lifnei Adonai Elohekha','rejoice before the LORD your God'],['ig','Kpọọ ndị ọbịa na ụmụ mgbei','include foreigners and orphans']],
  },
  {
    text: `{{pcm}}—{{he}}—{{yo}}; now {{de}}. For real, remember the slavery in Egypt and live out these laws because you know that history.`,
    sw: [['pcm','una bin slaves for Egypt','you were slaves in Egypt'],['yo','Rántí pé ẹrú ni ọ ní Ejibiti','remember that you were enslaved in Egypt'],['de','haltet diese Gebote sorgfältig ein','keep these commands carefully'],['he','Vezakharta ki eved hayita bemitzrayim','remember that you were a servant in Egypt']],
  },
  {
    text: `After {{pcm}}, {{he}}—{{yo}}—{{de}}. Fam, the grain and wine are gathered; now seven days of Booths begin. {{ha}}.`,
    sw: [['pcm','una gather grain and wine','you gather grain and wine'],['yo','Ṣe àjọ̀dún Àgọ́ fún ọjọ́ méje','celebrate the Feast of Booths for seven days'],['de','mit Freude nach der Ernte','with joy after the harvest'],['he','Chag hasukot taaseh lekha shivat yamim','celebrate the Feast of Booths for seven days'],['ha','Bayan girbi ku yi biki','after the harvest celebrate']],
  },
  {
    text: `{{he}}—{{yo}}—with {{pcm}}, {{de}}, Levites, foreigners, orphans, and widows inside your towns. Fam, the whole community gets in on the festival joy. {{jam}}.`,
    sw: [['pcm','your sons and daughters dem','your sons and daughters'],['yo','Ẹ yọ̀ pẹ̀lú gbogbo ènìyàn ní àjọ̀dún','rejoice with everyone at the festival'],['de','männlichen und weiblichen Dienern','male and female servants'],['he','Vesamakhta bechagekha ata uvenekha uvitekha','rejoice at your feast, you, your son, and your daughter'],['jam','Bring di whole community into joy','bring the whole community into joy']],
  },
  {
    text: `{{he}} {{yo}}—{{de}}—because {{pcm}}. For real, his blessing on harvest and work calls for full joy.`,
    sw: [['pcm','God bless una harvest and work','God blessed your harvest and work'],['yo','ní ibi tí Olúwa yàn','at the place the LORD chose'],['de','sieben Tage voller Freude','seven days full of joy'],['he','Shivat yamim tachog laAdonai Elohekha','celebrate seven days for the LORD your God']],
  },
  {
    text: `{{pcm}}: {{yo}} {{de}}—{{he}}. Mark Unleavened Bread, Weeks, and Booths before the LORD; nobody arrives empty-handed, no cap. {{fr}}.`,
    sw: [['pcm','three time every year come','come three times every year'],['yo','gbogbo ọkùnrin níwájú Olúwa','all men before the LORD'],['de','am Ort den er erwählt','at the place he chose'],['he','Shalosh peamim bashanah yeraeh kol zekhurkha','all your males appear three times in the year'],['fr','ne viens pas les mains vides','do not come empty-handed']],
  },
  {
    text: `{{he}}: {{pcm}} {{yo}} {{de}}. For real, each person brings what their hand can give from the LORD's blessing. {{ig}}.`,
    sw: [['pcm','give wetin your hand fit give','give what your hand can give'],['yo','gẹ́gẹ́ bí ìbùkún Olúwa','according to the LORD’s blessing'],['de','nach dem empfangenen Segen','according to the blessing received'],['he','Ish kematnat yado kevirkat Adonai','each person gives according to the LORD’s blessing'],['ig','Nye dịka ngọzi e nyere gị','give according to the blessing given you']],
  },
  {
    text: `{{he}} {{yo}}—{{pcm}}—and let them {{de}}. No cap, fair judgment must reach every gate in the towns God gives your tribes. {{ha}}.`,
    sw: [['pcm','for every town gate una get','for every town gate you have'],['yo','ní gbogbo ìlú yín','in all your towns'],['de','die Leute gerecht richten','judge the people fairly'],['he','Shoftim veshotrim titen lekha','appoint judges and officers for yourself'],['ha','Ku yi hukunci da adalci','judge with justice']],
  },
  {
    text: `{{yo}}, {{de}}, and {{pcm}}; {{he}}, because a bribe blinds wise eyes and twists even a righteous person's words. That's not it, fam. {{jam}}.`,
    sw: [['pcm','no take bribe at all','do not take any bribe'],['yo','Má ṣe yí ìdájọ́ padà','do not pervert judgment'],['de','bevorzuge keine Person im Gericht','do not favor anyone in court'],['he','Lo tateh mishpat lo takir panim','do not pervert justice or show partiality'],['jam','Bribe blind even wise people eye','a bribe blinds even wise people']],
  },
  {
    text: `{{he}}—{{pcm}}—{{de}} {{yo}}. For real, justice is the path into life and the land the LORD gives. {{es}}.`,
    sw: [['pcm','chase justice make una live','pursue justice so you may live'],['yo','ní ilẹ̀ tí Olúwa fún yín','in the land the LORD gave you'],['de','und nehmt das Land ein','and take possession of the land'],['he','Tzedek tzedek tirdof lemaan tichyeh','justice, justice pursue so you may live'],['es','persigue la justicia para vivir','pursue justice so you may live']],
  },
  {
    text: `Right {{yo}}, there is no spot for {{de}}: {{he}}—{{pcm}}. Hold up, the LORD's altar stays clear of that forbidden tree. {{sw}}.`,
    sw: [['pcm','no plant am near altar','do not plant it near the altar'],['yo','Lẹ́gbẹ̀ẹ́ pẹpẹ Olúwa Ọlọ́run rẹ','beside the altar of the LORD your God'],['de','einen Baum zu Ehren Ascheras','a tree honoring Asherah'],['he','Lo tita lekha asherah kol etz','do not plant any Asherah tree for yourself'],['sw','Usipande mti karibu na madhabahu','do not plant a tree near the altar']],
  },
  {
    text: `{{he}}—{{pcm}}—{{de}} {{yo}}. No cap, do not put up the sacred pillar the LORD your God hates.`,
    sw: [['pcm','no set up stone pillar','do not set up a stone pillar'],['yo','tí Olúwa Ọlọ́run rẹ kórìíra','which the LORD your God hates'],['de','kein heiliges Standbild errichten','do not erect a sacred pillar'],['he','Velo takim lekha matzevah asher sane Adonai','do not set up a pillar that the LORD hates']],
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
