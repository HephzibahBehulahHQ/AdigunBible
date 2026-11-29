import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const data = [
  [`When you enter the land the LORD your God gives you, take possession, and settle there, the firstfruits command becomes yours to live. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, this starts in the land he gives. {{fr}}.`, 'God give land una settle there','Olúwa fún yín ní ilẹ̀ ẹ gbé ibẹ̀','Der HERR gibt das Land ihr wohnt darin','Ki tavo el haaretz asher Adonai Elohekha noten lekha','vous habitez le pays que Dieu donne'],
  [`Take the first produce from that land, put it in a basket, and go to the place the LORD chooses for his name—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, bring the first, not leftovers. {{ig}}.`, 'Put first harvest for basket carry','Fi àkọ́so èso sínú agbọ̀n mú un','Lege die ersten Früchte in einen Korb','Velakachta mereshit kol peri haadamah','Weta mkpụrụ mbụ n’ebe Chineke họọrọ'],
  [`Go to the priest serving then and say, “Today I declare before the LORD your God that I have entered the land he swore to give our ancestors.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, speak the promise aloud. {{ha}}.`, 'Tell priest we reach promised land','Sọ fún àlùfáà pé a wọ ilẹ̀ ìlérí','Sage dem Priester wir erreichten das verheißene Land','Higadti hayom laAdonai Elohekha ki vati el haaretz','Na shaida mun shiga ƙasar alkawari'],
  [`The priest takes the basket from your hand and sets it before the altar of the LORD your God. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the gift comes right before him. {{jam}}.`, 'Priest take basket put before altar','Àlùfáà gba agbọ̀n gbé síwájú pẹpẹ','Der Priester stellt den Korb vor den Altar','Velakach hakohen hatene miyadekha vehinicho lifnei mizbach Adonai','Priest put basket before God altar'],
  [`Then say before the LORD your God, “My ancestor was a wandering Aramean. He went down to Egypt with only a few people; there our family grew into a great, strong, crowded nation.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, remember the small beginning. {{fr}}.`, 'Wandering ancestor go Egypt with few','Baba wa arìnrìn Arami lọ Ejibiti pẹ̀lú díẹ̀','Ein wandernder Aramäer kam mit wenigen nach Ägypten','Arami oved avi vayered mitzraymah','un ancêtre araméen errait vers Égypte'],
  [`“The Egyptians treated us cruelly, crushed us with hardship, and forced us into harsh labor.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the story names the oppression. {{ig}}.`, 'Egypt people oppress us hard','Àwọn Ejibiti ni wá lára púpọ̀','Die Ägypter bedrückten uns mit harter Arbeit','Vayareu otanu hamitzrim vayaanunu','Ndị Ijipt kpagburu anyị n’ọrụ ike'],
  [`“We cried to the LORD, God of our ancestors, and he heard us. He saw our suffering, exhausting work, and oppression.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, our cry reached him. {{ha}}.`, 'We cry God hear our pain','A ké pe Olúwa ó gbọ́ ìrora wa','Wir riefen Gott an er hörte unser Leid','Vanitzak el Adonai Elohei avoteinu vayishma Adonai','Mun yi kuka Ubangiji ya ji'],
  [`“The LORD brought us out of Egypt with a strong hand, an outstretched arm, fearsome power, signs, and wonders.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, our rescue was his work. {{jam}}.`, 'God carry us out Egypt strong','Olúwa mú wa jáde Ejibiti pẹ̀lú agbára','Der HERR führte uns mächtig aus Ägypten','Vayotzienu Adonai mimitzrayim beyad chazakah','God bring we out wid mighty hand'],
  [`“He brought us here and gave us this land, rich as milk and honey.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the gift is in our hands now. {{fr}}.`, 'God bring us land milk honey','Olúwa mú wa sí ilẹ̀ wàrà oyin','Gott brachte uns ins Land von Milch Honig','Vayevienu el hamakom hazeh vayiten lanu et haaretz hazot','Dieu nous donne ce pays fertile'],
  [`“Now look: I bring the first produce from the land you gave me, LORD.” Set the basket before him and worship—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the thanks returns to the giver. {{ig}}.`, 'Bring first harvest worship God there','Mú àkọ́so èso wá sin Olúwa','Bring Erstlingsfrüchte und bete Gott an','Veatah hineh heveti et reshit peri haadamah','Weta mkpụrụ mbụ fee Onyenweanyị'],
  [`Rejoice over every good thing the LORD your God has given you and your household. Let the Levite and the foreigner living among you rejoice too—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the joy includes them. {{ha}}.`, 'Rejoice with Levite and foreigner too','Ẹ yọ̀ pẹ̀lú Lefi àti àlejò','Freut euch mit Leviten und Fremden','Vesamakhta bekhol hatov asher natan lekha Adonai','Ku yi murna tare da Lawiyawa baƙi'],
  [`In the third year, finish setting aside the tithe from your harvest. Give it to Levites, foreigners, orphans, and widows so they can eat fully in your towns—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, let the provision reach them. {{jam}}.`, 'Third year tithe feed needy people','Ọdún kẹta fún Lefi àlejò aláìní','Im dritten Jahr gib den Zehnten Bedürftigen','Ki tekhaleh laaser et kol maasar tevuatekha bashanah hashlishit','Third year give tithe fi dem eat'],
  [`Then say before the LORD, “I took the holy portion from my house and gave it to Levite, foreigner, orphan, and widow as commanded. I have not crossed or forgotten your commands.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the declaration is about obeying. {{fr}}.`, 'I give holy tithe as commanded','Mo fún wọn ní ìpín mímọ́ gẹ́gẹ́ bí àṣẹ','Ich gab den heiligen Anteil nach Gebot','Biarti hakodesh min habayit vegam netativ lalevi','jai donné la part consacrée selon ordre'],
  [`“I did not eat any of it while mourning, remove any for an unclean use, or give any to the dead. I listened to the LORD my God and did all he commanded.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the speaker names what was not done. {{ig}}.`, 'I no use tithe for unclean','Mi ò lo ìdámẹ́wàá fún àìmọ́','Ich nutzte den Zehnten nicht unrein','Lo akhalti veoni mimenu velo viarti mimenu betame','Ejighị m ya mee ihe adịghị ọcha'],
  [`“Look down from your holy home in heaven, LORD. Bless Israel and the land you swore to our ancestors, a land flowing with milk and honey.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the prayer asks for your blessing. {{ha}}.`, 'God look heaven bless Israel land','Olúwa wo láti ọ̀run bù kún Israẹli','HERR blicke vom Himmel segne Israel','Hashkifah mimon kodshekha min hashamayim uvarekh et amkha','Ubangiji ka sa albarka wa Isra’ila'],
  [`Today the LORD your God commands these laws and judgments. Keep and do them with all your heart and soul—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, bring your whole self to obedience. {{jam}}.`, 'Obey God law whole heart soul','Pa àṣẹ Olúwa mọ́ pẹ̀lú gbogbo ọkàn','Halte Gottes Gebote mit ganzem Herzen','Hayom hazeh Adonai Elohekha metzavekha laasot et hachukim','Obey God wid whole heart soul'],
  [`Today you have declared the LORD to be your God: walk his ways, keep his laws and commands, and listen to his voice—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, your declaration has a path. {{es}}.`, 'We choose God obey him ways','A jẹ́wọ́ Olúwa a sì tẹ̀lé ọ̀nà rẹ','Ihr bekennt den HERRN und folgt seinen Wegen','Et Adonai heemarta hayom lihyot lekha lelohim','declara al Señor tu Dios y síguelo'],
  [`And today the LORD has declared you his own treasured people, just as he promised. Keep every command he gives—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, he claims you as his people. {{sw}}.`, 'God call una his own people','Olúwa pè yín ní ènìyàn tirẹ̀','Der HERR nennt euch sein besonderes Volk','VaAdonai heemirkha hayom lihyot lo leam segulah','Mungu awaita watu wake wa thamani'],
  [`He will raise you above the nations he made in praise, name, and honor, so that you are a holy people for the LORD your God, as he promised—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, holiness is the calling.`, 'God lift una among nations holy','Olúwa gbé yín ga láàárín orílẹ̀ èdè','Gott erhebt euch zu einem heiligen Volk','Uletitkha elyon al kol hagoyim asher asah'],
];

// Weave the switches through the act of offering and the declaration.
// Phrase-level hover meanings still require independent translation review.
const woven = [
  `When {{he}}—{{pcm}}, {{yo}}, {{de}}—the firstfruits command begins in the land the LORD gives you. For real, settle there and live it. {{fr}}.`,
  `From that land, {{he}}: {{pcm}}, {{yo}}, {{de}}. Take the first produce in a basket to the place the LORD chooses for his name, no cap. {{ig}}.`,
  `To the serving priest, say, “{{he}}; {{pcm}}, {{yo}}, {{de}}.” Today you declare arrival in the land sworn to your ancestors, for real. {{ha}}.`,
  `Then {{he}}: {{pcm}}, {{yo}}, {{de}}. The priest sets your basket before the LORD's altar, no cap. {{jam}}.`,
  `Say before the LORD, “{{he}}—{{pcm}}, {{yo}}, {{de}}. My ancestor wandered from Aram into Egypt with a few; there we became a great, strong, crowded nation.” Remember that small start, for real. {{fr}}.`,
  `Continue, “{{he}}: {{pcm}}, {{yo}}, {{de}}. The Egyptians crushed us with hardship and harsh labor.” That pain was real, seriously. {{ig}}.`,
  `“But {{he}}—{{pcm}}, {{yo}}, {{de}}. We cried to the God of our ancestors; he heard and saw our suffering, labor, and oppression.” For real, he heard. {{ha}}.`,
  `“Then {{he}}: {{pcm}}, {{yo}}, {{de}}. The LORD brought us out with a strong hand, outstretched arm, fearsome power, signs, and wonders.” No cap, rescue was his. {{jam}}.`,
  `“He {{he}}—{{pcm}}, {{yo}}, {{de}}. This land rich as milk and honey came from him.” For real, the gift is here. {{fr}}.`,
  `“And now {{he}}: {{pcm}}, {{yo}}, {{de}}. LORD, here are the firstfruits from your land.” Set the basket before him and worship, no cap. {{ig}}.`,
  `Over everything the LORD gave your household, {{he}}: {{pcm}}, {{yo}}, {{de}}. Rejoice with the Levite and the foreigner living among you, for real. {{ha}}.`,
  `In the third year, {{he}}: {{pcm}}, {{yo}}, {{de}}. Finish setting aside the tithe and feed Levites, foreigners, orphans, and widows in your towns, no cap. {{jam}}.`,
  `Then tell the LORD, “{{he}}—{{pcm}}, {{yo}}, {{de}}. I gave the holy portion to Levite, foreigner, orphan, and widow; I neither broke nor forgot your command.” For real, obedience is the claim. {{fr}}.`,
  `“{{he}}—{{pcm}}, {{yo}}, {{de}}. I did not eat it while mourning, use it for uncleanness, or give any to the dead. I obeyed your commands.” Seriously, name each boundary. {{ig}}.`,
  `Pray, “{{he}}: {{pcm}}, {{yo}}, {{de}}. From heaven bless Israel and the milk-and-honey land you swore to our ancestors.” For real, ask the LORD himself. {{ha}}.`,
  `Today {{he}}; {{pcm}}, {{yo}}, {{de}}. Keep and do the LORD's laws with all heart and soul, no cap. {{jam}}.`,
  `Today you declared the LORD your God: {{he}}; {{pcm}}, {{yo}}, {{de}}. Walk his ways, keep his commands, and heed his voice, for real. {{es}}.`,
  `Today the LORD declared you his own treasured people: {{he}}; {{pcm}}, {{yo}}, {{de}}. He promised this; keep his commands, no cap. {{sw}}.`,
  `And {{he}}: {{pcm}}, {{yo}}, {{de}}. He lifts you among the nations he made in praise, name, and honor, to be holy to him as promised, for real.`,
];
if (woven.length !== data.length) throw new Error('One woven template is required per verse');
data.forEach((row, index) => { row[0] = woven[index]; });

const extras = {fr:new Set([1,5,9,13]),ig:new Set([2,6,10,14]),ha:new Set([3,7,11,15]),jam:new Set([4,8,12,16]),es:new Set([17]),sw:new Set([18])};
const meanings = [
  'settle in the land the LORD gives',
  'bring firstfruits in a basket to the chosen place',
  'declare arrival in the promised land to the priest',
  'the priest puts the firstfruits basket before the altar',
  'a wandering Aramean ancestor went to Egypt with a few',
  'the Egyptians oppressed Israel with harsh labor',
  'Israel cried to the LORD and he heard',
  'the LORD brought Israel out of Egypt with power',
  'the LORD gave Israel the fertile land',
  'bring firstfruits and worship the LORD',
  'rejoice with Levites and foreigners over God’s gifts',
  'the third-year tithe feeds Levites and people in need',
  'the holy portion was distributed as commanded',
  'the tithe was not used in mourning or for unclean purposes',
  'ask the LORD in heaven to bless Israel and the land',
  'obey the LORD’s laws with heart and soul',
  'declare the LORD your God and walk in his ways',
  'the LORD declares you his treasured people',
  'the LORD raises you for praise, honor, and holiness',
];
if (meanings.length !== data.length) throw new Error('One contextual gloss meaning is required per verse');
const rows = data.map(([text, pcm, yo, de, he, extra], index) => {
  const verse = index + 1;
  const language = Object.entries(extras).find(([, verses]) => verses.has(verse))?.[0];
  const meaning = meanings[index];
  return {text,sw:[['pcm',pcm,meaning],['yo',yo,meaning],['de',de,meaning],['he',he,meaning],...(language?[[language,extra,meaning]]:[])]};
});
saveDeuteronomyDraft(26, rows);
