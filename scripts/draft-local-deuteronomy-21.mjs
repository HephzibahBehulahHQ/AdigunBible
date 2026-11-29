import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `Hold up: {{he}}—a body found out in the land, {{pcm}}, with {{yo}}. {{de}}; nobody can shrug off that blood, for real. {{fr}}.`,
    sw: [['pcm','for field wey God give una','in a field God gives you'],['yo','a kò mọ apànìyàn náà','the killer is not known'],['de','ein Toter ohne bekannten Täter','a dead person without a known killer'],['he','Ki yimatze chalal baadamah','if a slain person is found in the land'],['fr','le meurtrier reste inconnu dans le champ','the killer remains unknown in the field']],
  },
  {
    text: `Then {{he}}; elders and judges {{pcm}}, {{de}} so {{yo}}. No guesswork, fam: measure it. {{ig}}.`,
    sw: [['pcm','measure road to nearby towns','measure the distance to nearby towns'],['yo','kí wọ́n mọ ìlú tó sún mọ́','so they know which town is nearest'],['de','den Abstand genau bestimmen','determine the distance precisely'],['he','Veyatzeu zekenekha veshofetekha umadedu','your elders and judges go out and measure'],['ig','Ndị okenye tụọ anya obodo nso','the elders measure the nearest town']],
  },
  {
    text: `The elders—{{he}}—{{pcm}} with a heifer {{yo}} and {{de}}. Brand-new to the yoke, no cap. {{ha}}.`,
    sw: [['pcm','from nearest town dem come','they come from the nearest town'],['yo','tí kò tíì ṣiṣẹ́ rí','which has never worked'],['de','und niemals ein Joch trug','and never bore a yoke'],['he','Velakechu ziknei hair hahi eglat bakar','the elders of that town take a heifer'],['ha','A ɗauki maraƙiya da ba ta yi aiki ba','take a heifer that has not worked']],
  },
  {
    text: `They lead her, {{he}}, into land {{pcm}}; {{de}} they {{yo}}. The heifer dies there, seriously. {{jam}}.`,
    sw: [['pcm','wey dem never plow or sow','which they have never plowed or sown'],['yo','kí wọ́n fọ́ ọrùn màlúù náà','so they break the heifer’s neck'],['de','dort im unbebauten Tal','there in the uncultivated valley'],['he','Veheoridu ziknei hair et haeglah el nachal eitan','the town elders lead the heifer into a rugged valley'],['jam','Break di heifer neck inna valley','break the heifer’s neck in the valley']],
  },
  {
    text: `Now {{he}}: these priests are the Levites {{pcm}}, {{yo}}, and {{de}}. The LORD gave them that authority, for real. {{fr}}.`,
    sw: [['pcm','wey God choose to serve','whom God chose to serve'],['yo','kí wọ́n súre ní orúkọ rẹ','so they bless in his name'],['de','und Streit und Gewalt entscheiden','and decide disputes and assaults'],['he','Venigeshu hakohanim benei Levi','the priests, sons of Levi, shall approach'],['fr','ils bénissent au nom du Seigneur','they bless in the LORD’s name']],
  },
  {
    text: `The {{pcm}} step up; {{he}} {{yo}} {{de}}. Seriously, they wash their hands over that broken-neck heifer, right there. {{ig}}.`,
    sw: [['pcm','elders from di nearest town','elders from the nearest town'],['yo','ní àfonífojì tí ọrùn rẹ fọ́','in the valley where its neck was broken'],['de','nach dem Bruch des Halses','after the breaking of its neck'],['he','Verachatzu yedeihem al haeglah','they wash their hands over the heifer'],['ig','Ndị okenye sachaa aka n’elu nwa ehi','the elders wash hands over the heifer']],
  },
  {
    text: `They speak up: “{{he}}—{{yo}}; {{pcm}}, {{de}}.” No cap, they did not kill this person or see who did. {{ha}}.`,
    sw: [['pcm','our eyes no see am happen','our eyes did not see it happen'],['yo','a kò fi ọwọ́ wa pa á','we did not kill with our hands'],['de','wir sahen die Tat nicht','we did not see the act'],['he','Yadeinu lo shafkhu et hadam hazeh','our hands did not shed this blood'],['ha','Idanunmu ba su ga abin ba','our eyes did not see it']],
  },
  {
    text: `Their prayer goes straight to the LORD: “{{he}}; {{yo}}. {{pcm}}, {{de}}.” He atones for Israel's innocent blood, for real. {{jam}}.`,
    sw: [['pcm','no put innocent blood for us','do not charge us with innocent blood'],['yo','Olúwa ṣàánú àwọn ènìyàn rẹ','LORD, have mercy on your people'],['de','und vergib die Blutschuld','and forgive the blood guilt'],['he','Kaper leamkha Yisrael asher padita Adonai','atone for your people Israel, whom you redeemed, LORD'],['jam','Ask God fi mercy not excuse','ask God for mercy, not an excuse']],
  },
  {
    text: `So {{pcm}}: {{he}} by doing what the LORD calls right, {{yo}} {{de}}. Take the bloodguilt seriously, no cap. {{fr}}.`,
    sw: [['pcm','do wetin right before God','do what is right before God'],['yo','kí ẹ̀bi kúrò láàárín yín','so guilt is removed from among you'],['de','durch gerechtes Handeln vor ihm','through just action before him'],['he','Veatah tevaer hadam hanaki mikirbekha','you shall purge the guilt of innocent blood from among you'],['fr','agis justement devant le Seigneur','act justly before the LORD']],
  },
  {
    text: `When {{he}}, and the LORD {{pcm}}, {{yo}} {{de}}. War has prisoners now; hold up and hear this law. {{ig}}.`,
    sw: [['pcm','God give dem for una hand','God gives them into your hands'],['yo','ẹ mú àwọn ẹlẹ́wọ̀n','you take captives'],['de','aus der besiegten Schar','from the defeated group'],['he','Ki tetze lamilchamah al oyvekha','when you go out to war against your enemies'],['ig','E jidere ndị a dọtara n’agha','you take captives of war']],
  },
  {
    text: `If {{he}} {{yo}} and {{pcm}}, the law lets him {{de}}. Seriously, this is a captive woman, so the next steps matter. {{ha}}.`,
    sw: [['pcm','man want marry dat woman','a man wants to marry that woman'],['yo','ní àárín àwọn ẹlẹ́wọ̀n','among the captives'],['de','als Ehefrau zu sich nehmen','take her as his wife'],['he','Veraíta bashivyah eshet yefat toar','you see among the captives a woman of beautiful appearance'],['ha','Mace tana cikin waɗanda aka kama','the woman is among the captives']],
  },
  {
    text: `He {{he}}; there she {{pcm}} and {{yo}} {{de}}. House first, these steps next—no rushing past her, for real. {{jam}}.`,
    sw: [['pcm','make she shave her head','she shaves her head'],['yo','kí ó gé èékánná rẹ','so she trims her nails'],['de','vor der folgenden Ehe','before the later marriage'],['he','Vehavetah el tokh beitekha vegilchah et roshah','bring her into your house and she shaves her head'],['jam','She trim nail inside di house','she trims her nails inside the house']],
  },
  {
    text: `She {{pcm}}, then stays {{yo}} while {{he}}. {{de}}—only after that month may he marry her. Let her grieve, seriously. {{fr}}.`,
    sw: [['pcm','take off di captive clothes','take off the captive clothing'],['yo','ní ilé rẹ fún oṣù kan','in his house for one month'],['de','erst danach darf er sie heiraten','only after that may he marry her'],['he','Uvakhtah et aviha veet imah yerach yamim','she mourns her father and mother for a full month'],['fr','elle pleure ses parents un mois','she mourns her parents for one month']],
  },
  {
    text: `If {{pcm}}, then {{he}}: {{yo}}. He cannot sell her, {{de}}; her freedom is the rule, no cap. {{ig}}.`,
    sw: [['pcm','if e no want her again','if he no longer wants her'],['yo','jẹ́ kí ó lọ bó ṣe fẹ́','let her go as she chooses'],['de','weil er sie erniedrigt hat','because he has humbled her'],['he','Veshilachtah lenafshah umakhor lo timkerennah bakasef','send her freely and do not sell her for silver'],['ig','Hapụ ya ka ọ laa n’efu','let her go freely']],
  },
  {
    text: `If {{he}}—{{pcm}}—and {{de}}, yet {{yo}}, that birth order stands. Preference cannot rewrite who came first, fam. {{ha}}.`,
    sw: [['pcm','one loved one no loved','one loved and one unloved'],['yo','ọmọ àkọ́bí jẹ́ ti aya tí kò fẹ́ràn','the firstborn son belongs to the unloved wife'],['de','beide bekommen Söhne von ihm','both bear sons to him'],['he','Ki tihyeyna leish shtei nashim','if a man has two wives'],['ha','Ɗan matar da ba a so shi ne fari','the unloved wife’s son is firstborn']],
  },
  {
    text: `When {{pcm}}, {{he}}—the favored son cannot be placed {{yo}} {{de}}. No cap, the actual firstborn keeps his place. {{jam}}.`,
    sw: [['pcm','when e share property for sons','when he divides property among sons'],['yo','ju ọmọ aya àìfẹ́ lọ','above the unloved wife’s son'],['de','als Ersten im Erbrecht','as first in the inheritance'],['he','Lo yukhal levaker et ben haahuvah','he may not make the loved wife’s son firstborn'],['jam','Nuh swap di true firstborn place','do not switch the true firstborn’s place']],
  },
  {
    text: `Instead, {{he}}; {{pcm}} because {{yo}}. {{de}}—that birthright belongs to him, no cap. {{es}}.`,
    sw: [['pcm','give am double share of estate','give him a double share of the estate'],['yo','nítorí òun ni àkọ́kọ́ agbára rẹ','because he is the first of his strength'],['de','das Erstgeburtsrecht gehört ihm','the birthright belongs to him'],['he','Ki et habekhor ben hasenuah yakir','recognize the unloved wife’s son as firstborn'],['es','reconoce al primogénito y dale doble','recognize the firstborn and give him double']],
  },
  {
    text: `If {{he}} who {{pcm}} {{yo}} {{de}}, his parents have already corrected him and he still will not listen. This is serious, fam. {{sw}}.`,
    sw: [['pcm','no hear father and mother','does not obey father and mother'],['yo','lẹ́yìn ìbáwí wọn pẹ̀lú','even after their discipline'],['de','trotz ihrer ernsten Ermahnung','despite their serious admonition'],['he','Ki yihyeh leish ben sorer umoreh','if a man has a stubborn and rebellious son'],['sw','hakusikiliza baba wala mama','he did not listen to father or mother']],
  },
  {
    text: `Then {{he}}; both parents {{pcm}} {{de}} and bring him {{yo}}. The case goes before the elders, for real.`,
    sw: [['pcm','carry am go town gate','take him to the town gate'],['yo','níwájú àwọn àgbà ìlú','before the town elders'],['de','am Eingang ihres Wohnortes','at the gate of their town'],['he','Vetafsu vo aviv veimo','his father and mother take hold of him']],
  },
  {
    text: `At the gate they say, “{{he}}; {{pcm}}, {{yo}} {{de}}.” Their son defies them, overeats, and drinks too much—seriously.`,
    sw: [['pcm','e no dey hear us','he does not listen to us'],['yo','ó ń jẹ ju ìwọ̀n lọ','he eats to excess'],['de','und trinkt zu viel','and drinks too much'],['he','Beneinu zeh sorer umoreh einenu shomea','this son of ours is stubborn and rebellious and does not listen']],
  },
  {
    text: `Then {{he}}. Seriously, the town's men stone him to death; {{pcm}}, {{yo}} {{de}}. All Israel hears and fears.`,
    sw: [['pcm','take evil comot among una','remove evil from among you'],['yo','kí gbogbo Israẹli gbọ́','so all Israel hears'],['de','und sich davor fürchten','and fears it'],['he','Urejamuhu kol anshei iro vaavanim vamet','all the men of his town stone him and he dies']],
  },
  {
    text: `If {{he}}, {{pcm}} and {{yo}} {{de}}, the sentence is carried out and the body hung on a tree. Hold up: the burial rule still applies.`,
    sw: [['pcm','dem execute am for dat','they execute him for that'],['yo','sọ ọ́ sórí igi','hang him on a tree'],['de','nach dem vollstreckten Urteil','after the sentence is carried out'],['he','Vekhi yihyeh veish chet mishpat mavet','if a person has a sin deserving a death sentence']],
  },
  {
    text: `{{he}}—{{pcm}}. Bury him that same day, {{yo}}, {{de}}. The hanged one is under God's curse; do not defile the LORD's land, seriously.`,
    sw: [['pcm','bury am dat same day','bury him that same day'],['yo','nítorí ẹni yí wà lábẹ́ èpè Ọlọ́run','because this person is under God’s curse'],['de','damit ihr das Land nicht entweiht','so that you do not defile the land'],['he','Lo talin nivlato al haetz','do not leave his body overnight on the tree']],
  },
];

saveDeuteronomyDraft(21, rows);
