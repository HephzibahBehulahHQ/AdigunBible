import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const data = [
  [`Moses and Israel's elders gathered the people and gave the charge: “Keep every command I give you today.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, no command is left out. {{fr}}.`, 'Keep every command Moses give today','Pa gbogbo àṣẹ Mósè mọ́ lónìí','Haltet heute alle Gebote des Mose','Shamor et kol hamitzvah asher anokhi metzaveh etkhem hayom','gardez tous les commandements donnés aujourdhui'],
  [`The day you cross the Jordan into the land the LORD your God gives, set up large stones and cover them with plaster. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, prepare the stones at the crossing. {{ig}}.`, 'Cross Jordan set big plastered stones','Ré Jọ́dánì gbé òkúta ńlá tí a fi pilásítà bo','Überquert den Jordan errichtet verputzte große Steine','Vehayah bayom asher taavru et hayarden','Mgbe unu gafere Jọdan guzobe okwute ukwu'],
  [`After crossing, write every word of this law on those stones. This is the land the LORD promised your ancestors, rich as milk and honey—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, put the law where the promise is lived. {{ha}}.`, 'Write all law on land stones','Kọ gbogbo òfin sórí àwọn òkúta','Schreibt alle Worte des Gesetzes darauf','Vekhatavta aleihen et kol divrei hatorah hazot','Rubuta dukan dokar a kan duwatsu'],
  [`After you cross the Jordan, place the plastered stones on Mount Ebal, exactly as commanded today. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the mountain is named. {{jam}}.`, 'Put plastered stones for Mount Ebal','Gbé àwọn òkúta sí òkè Ebali','Stellt die verputzten Steine auf Ebal','Takimu et haavanim haeleh behar Eival','Put di plaster stone pon Ebal'],
  [`Build an altar of stones there to the LORD your God. Do not use an iron tool to shape those stones—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, leave the stones untouched by iron. {{fr}}.`, 'Build stone altar no iron tool','Kọ pẹpẹ òkúta má lo irin','Baue einen Steinaltar ohne Eisenwerkzeug','Uvanita sham mizbeach laAdonai Elohekha','bâtis un autel de pierres sans fer'],
  [`Use whole stones to build the LORD's altar, then offer burnt offerings on it to him. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, both the altar and sacrifice belong to this worship. {{ig}}.`, 'Whole stones build altar offer sacrifice','Fi òkúta pípé kọ pẹpẹ rúbọ','Baue mit ganzen Steinen und opfere','Avanim shlemot tivneh et mizbach Adonai','Wuo ebe ịchụàjà jiri okwute zuru oke'],
  [`Offer fellowship sacrifices there, eat there, and rejoice before the LORD your God. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, worship and joy share the place. {{ha}}.`, 'Offer peace sacrifice eat rejoice there','Rú ẹbọ àlàáfíà jẹ kí o yọ̀','Opfere Friedensopfer iss und freue dich','Vezavachta shelamim veakhalta sham vesamakhta','Ku miƙa hadaya ku ci ku yi murna'],
  [`Write every word of this law on the stones, clearly enough to be read. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, make the writing plain. {{jam}}.`, 'Write all law clearly for stones','Kọ gbogbo òfin ní kedere sórí òkúta','Schreibe das ganze Gesetz deutlich auf Steine','Vekhatavta al haavanim et kol divrei hatorah hazot','Write di law clear pon stone'],
  [`Moses and the Levitical priests called to Israel: “Be still and listen. Today you have become the people of the LORD your God.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, hear who claims you. {{fr}}.`, 'Israel listen you be God people','Israẹli tẹ́tí ẹ ti di ènìyàn Olúwa','Israel hört heute seid ihr Gottes Volk','Hasket ushma Yisrael hayom hazeh nihyeita leam','Israël écoute tu es le peuple du Seigneur'],
  [`So listen to the LORD your God's voice and do the commands and laws I give you today. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, obedience follows the declaration. {{ig}}.`, 'Hear God voice obey commands today','Gbọ́ ohùn Olúwa pa àṣẹ mọ́','Höre Gottes Stimme und halte Gebote','Veshamata bekol Adonai Elohekha veasita et mitzvotav','Gee ntị n’olu Chineke mee iwu ya'],
  [`That same day Moses gave the people another set of instructions—{{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up and hear the mountain assignments next. {{ha}}.`, 'Moses command people same day','Mósè pàṣẹ fún àwọn ènìyàn lójú ọjọ́','Mose befahl dem Volk am selben Tag','Vayetzav Moshe et haam bayom hahu','Musa ya umurci jama’a a ranar'],
  [`On Mount Gerizim, Simeon, Levi, Judah, Issachar, Joseph, and Benjamin stand to bless the people after they cross the Jordan. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, six tribes are named. {{jam}}.`, 'Six tribes stand Gerizim for blessing','Ẹ̀yà mẹ́fà dúró ní Gerisimu láti súre','Sechs Stämme stehen auf Gerizim zum Segen','Eleh yaamdu levarekh et haam al har Gerizim','Six tribe stand pon Gerizim fi bless'],
  [`On Mount Ebal stand Reuben, Gad, Asher, Zebulun, Dan, and Naphtali for the curses. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, these are the other six tribes. {{fr}}.`, 'Other six tribes stand Ebal curses','Ẹ̀yà mẹ́fà mìíràn dúró ní Ebali','Sechs andere Stämme stehen auf Ebal','Veeleh yaamdu al hakelalah behar Eival','six autres tribus se tiennent sur Ébal'],
  [`Then the Levites speak out loudly to every Israelite man. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the warnings are said where all can hear. {{ig}}.`, 'Levites call loud to all Israel','Àwọn Lefi ké sókè sí gbogbo Israẹli','Leviten rufen laut zu allen Israeliten','Veanu haleviyim veameru el kol ish Yisrael kol ram','Ndị Livaị kpọrọ Israel oku n’olu ukwu'],
  [`“Cursed is the person who secretly sets up a carved or cast idol, a craftsman's work the LORD detests.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, hidden worship is still seen. {{ha}}.`, 'Curse secret idol people say Amen','Èpè ni fún ère ìkọ̀kọ̀ gbogbo wọn ní Àmín','Verflucht ist das heimliche Götzenbild Amen','Arur haish asher yaaseh pesel umasekhah','La’ana ga mai ɓoyayyen gunki Amin'],
  [`“Cursed is the one who treats father or mother with contempt.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, dishonor is named aloud. {{jam}}.`, 'Curse person dishonor parents Amen','Èpè ni fún ẹni tó kẹ́gàn òbí Àmín','Verflucht wer Vater oder Mutter verachtet','Arur makleh aviv veimo','Curse who disrespect parents Amen'],
  [`“Cursed is the one who shifts a neighbor's boundary marker.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, property cheating is called out. {{es}}.`, 'Curse move neighbor land marker Amen','Èpè ni fún ẹni tó yí ààlà aládùúgbò','Verflucht wer Nachbars Grenzstein verschiebt','Arur masig gevul reehu','maldito quien mueve límite del vecino'],
  [`“Cursed is the one who leads a blind person off the road.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, do not exploit someone who cannot see the way. {{sw}}.`, 'Curse mislead blind person road Amen','Èpè ni fún ẹni tó ṣi afọ́jú lọ́nà','Verflucht wer Blinde vom Weg abbringt','Arur mashgeh iver badarekh','amelaaniwe anayempotosha kipofu njiani'],
  [`“Cursed is the one who twists justice for a foreigner, orphan, or widow.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, their case must be fair.`, 'Curse bend justice against needy Amen','Èpè ni fún ìdájọ́ àìtọ́ sí aláìní','Verflucht wer Fremden Waisen Witwen Recht beugt','Arur mateh mishpat ger yatom vealmanah'],
  [`“Cursed is the man who sleeps with his father's wife; he violates his father's marital bond.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. This warning is serious, for real.`, 'Curse man sleep father wife Amen','Èpè ni fún ẹni tó bá aya baba rẹ sùn','Verflucht wer mit Vaters Frau schläft','Arur shokhev im eshet aviv'],
  [`“Cursed is anyone who has sex with an animal.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the prohibition is direct.`, 'Curse person mate with animal Amen','Èpè ni fún ẹni tó bá ẹranko lòpọ̀','Verflucht wer mit einem Tier verkehrt','Arur shokhev im kol behemah'],
  [`“Cursed is the man who sleeps with his sister, whether they share a father or a mother.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, both family ties are named.`, 'Curse man sleep own sister Amen','Èpè ni fún ẹni tó bá arábìnrin sùn','Verflucht wer mit eigener Schwester schläft','Arur shokhev im achoto bat aviv o bat imo'],
  [`“Cursed is the man who sleeps with his mother-in-law.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the family boundary is clear.`, 'Curse man sleep mother in law','Èpè ni fún ẹni tó bá ìyá aya sùn','Verflucht wer mit Schwiegermutter schläft','Arur shokhev im chotanto'],
  [`“Cursed is the one who attacks a neighbor in secret.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, hidden violence is still condemned.`, 'Curse secret attacker of neighbor Amen','Èpè ni fún ẹni tó lu aládùúgbò ní ìkọ̀kọ̀','Verflucht wer Nachbarn heimlich schlägt','Arur makeh reehu basater'],
  [`“Cursed is the one who accepts a bribe to kill an innocent person.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, money cannot cover blood.`, 'Curse bribe kill innocent person Amen','Èpè ni fún ẹni tó gba àbẹ̀tẹ́lẹ̀ pa aláìṣẹ̀','Verflucht wer Bestechung zum Mord annimmt','Arur lokeach shochad lehakot nefesh dam naki'],
  [`“Cursed is the one who does not uphold and do the words of this law.” All the people answer, “Amen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the whole law is in view.`, 'Curse who no obey all law Amen','Èpè ni fún ẹni tí kò pa òfin mọ́','Verflucht wer dieses Gesetz nicht hält','Arur asher lo yakim et divrei hatorah hazot'],
];

const extras = {fr:new Set([1,5,9,13]),ig:new Set([2,6,10,14]),ha:new Set([3,7,11,15]),jam:new Set([4,8,12,16]),es:new Set([17]),sw:new Set([18])};
const meanings = [
  'Moses and the elders command Israel to keep every command',
  'set up large plastered stones after crossing the Jordan',
  'write the law on stones in the promised land',
  'place the plastered stones on Mount Ebal',
  'build an altar of stones without iron tools',
  'build with whole stones and offer burnt offerings',
  'offer fellowship sacrifices, eat, and rejoice',
  'write all words of the law clearly on the stones',
  'Israel is called to listen as the LORD’s people',
  'hear the LORD and do his commands',
  'Moses commanded the people that day',
  'six named tribes stand on Gerizim to bless',
  'six named tribes stand on Ebal for the curses',
  'the Levites proclaim loudly to Israel',
  'curse the maker of a hidden idol; the people say Amen',
  'curse one who dishonors father or mother; the people say Amen',
  'curse one who moves a neighbor’s boundary; the people say Amen',
  'curse one who misleads a blind person; the people say Amen',
  'curse one who perverts justice for the vulnerable; the people say Amen',
  'curse a man who sleeps with his father’s wife; the people say Amen',
  'curse a person who has sex with an animal; the people say Amen',
  'curse a man who sleeps with his sister; the people say Amen',
  'curse a man who sleeps with his mother-in-law; the people say Amen',
  'curse one who secretly attacks a neighbor; the people say Amen',
  'curse one who takes a bribe to kill an innocent person; the people say Amen',
  'curse one who does not uphold the law; the people say Amen',
];
if (meanings.length !== data.length) throw new Error('One contextual gloss meaning is required per verse');
const rows = data.map(([text, pcm, yo, de, he, extra], index) => {
  const verse = index + 1;
  const language = Object.entries(extras).find(([, verses]) => verses.has(verse))?.[0];
  const meaning = meanings[index];
  return {text,sw:[['pcm',pcm,meaning],['yo',yo,meaning],['de',de,meaning],['he',he,meaning],...(language?[[language,extra,meaning]]:[])]};
});
saveDeuteronomyDraft(27, rows);
