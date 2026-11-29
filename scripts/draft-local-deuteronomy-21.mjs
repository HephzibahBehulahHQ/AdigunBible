import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `If a slain person is found in an open field in the land the LORD gives you, and nobody knows who did it, do not leave the death unanswered. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the unknown killer still leaves blood to account for. {{fr}}.`,
    sw: [['pcm','Find dead person killer no known','a dead person is found and the killer is unknown'],['yo','Wọ́n rí òkú ẹni tí a kò mọ apànìyàn','a corpse is found with an unknown killer'],['de','Ein Toter liegt da der Täter unbekannt','a dead person lies there and the killer is unknown'],['he','Ki yimatze chalal baadamah','if a slain person is found in the land'],['fr','le meurtrier reste inconnu dans le champ','the killer remains unknown in the field']],
  },
  {
    text: `The elders and judges go out and measure the distance to the surrounding towns. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, find which town is nearest. {{ig}}.`,
    sw: [['pcm','Elders judges measure distance to towns','elders and judges measure distance to the towns'],['yo','Àwọn àgbà àti onídàájọ́ wọ́n ìjìnnà','elders and judges measure the distance'],['de','Älteste und Richter messen zu den Städten','elders and judges measure to the towns'],['he','Veyatzeu zekenekha veshofetekha umadedu el hearim','your elders and judges go out and measure to the cities'],['ig','Ndị okenye tụọ anya obodo nso','the elders measure the nearest town']],
  },
  {
    text: `The elders of the nearest town take a young cow that has never worked or pulled a yoke. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, this animal is set apart for the rite. {{ha}}.`,
    sw: [['pcm','Nearest town take heifer never work','the nearest town takes a heifer never worked'],['yo','Ìlú tó sún mọ́ mú abo màlúù tí kò ṣiṣẹ́','the nearest town takes a heifer that never worked'],['de','Die nächste Stadt nimmt eine ungejochte junge Kuh','the nearest town takes an unyoked young cow'],['he','Velakechu ziknei hair hahi eglat bakar','the elders of that town take a heifer'],['ha','A ɗauki maraƙiya da ba ta yi aiki ba','take a heifer that has not worked']],
  },
  {
    text: `They lead the heifer into a wild valley never plowed or planted, and break its neck there. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the rite is carried out in that untouched place. {{jam}}.`,
    sw: [['pcm','Carry heifer valley never farm am','take the heifer to a valley never farmed'],['yo','Mú abo màlúù sí àfonífojì tí a kò tulẹ̀','bring the heifer to an unplowed valley'],['de','Führe die junge Kuh ins ungepflügte Tal','lead the heifer into an unplowed valley'],['he','Veheoridu ziknei hair et haeglah el nachal eitan','the town elders lead the heifer into a rugged valley'],['jam','Break di heifer neck inna valley','break the heifer’s neck in the valley']],
  },
  {
    text: `The Levitical priests come near. The LORD your God chose them to serve and bless in his name; their word settles disputes and assaults. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, they stand in this judgment. {{fr}}.`,
    sw: [['pcm','Levite priests come judge dispute assault','Levitical priests come to judge dispute and assault'],['yo','Àwọn àlùfáà Lefi wá láti yan ìjà','Levitical priests come to settle disputes'],['de','Levitische Priester kommen und entscheiden Streitfälle','Levitical priests come and decide disputes'],['he','Venigeshu hakohanim benei Levi','the priests, sons of Levi, shall approach'],['fr','ils bénissent au nom du Seigneur','they bless in the LORD’s name']],
  },
  {
    text: `The elders from that nearest town wash their hands over the heifer whose neck was broken in the valley. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the gesture is public. {{ig}}.`,
    sw: [['pcm','Town elders wash hand over heifer','town elders wash their hands over the heifer'],['yo','Àwọn àgbà ìlú wẹ ọwọ́ lórí màlúù','the town elders wash hands over the cow'],['de','Die Stadtältesten waschen Hände über der Kuh','the town elders wash hands over the cow'],['he','Verachatzu yedeihem al haeglah','they wash their hands over the heifer'],['ig','Ndị okenye sachaa aka n’elu nwa ehi','the elders wash hands over the heifer']],
  },
  {
    text: `They declare, “Our hands did not spill this blood, and our eyes did not see it happen.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, they say what they know before God. {{ha}}.`,
    sw: [['pcm','Our hands no spill dis blood','our hands did not shed this blood'],['yo','Ọwọ́ wa kò ta ẹ̀jẹ̀ yìí sílẹ̀','our hands did not shed this blood'],['de','Unsere Hände vergossen dieses Blut nicht','our hands did not shed this blood'],['he','Yadeinu lo shafkhu et hadam hazeh','our hands did not shed this blood'],['ha','Idanunmu ba su ga abin ba','our eyes did not see it']],
  },
  {
    text: `They plead, “LORD, show mercy to Israel, the people you redeemed. Do not charge us with innocent blood.” The blood guilt is forgiven them. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, they seek mercy, not excuses. {{jam}}.`,
    sw: [['pcm','God forgive your people innocent blood','God, forgive your people for innocent blood'],['yo','Olúwa ṣàánú àwọn ènìyàn rẹ tí o rà padà','LORD, have mercy on your redeemed people'],['de','HERR vergib deinem erlösten Volk die Blutschuld','LORD, forgive your redeemed people the blood guilt'],['he','Kaper leamkha Yisrael asher padita Adonai','atone for your people Israel, whom you redeemed, LORD'],['jam','Ask God fi mercy not excuse','ask God for mercy, not an excuse']],
  },
  {
    text: `Doing what is right before the LORD removes the guilt of innocent blood from among you. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, justice here calls for action. {{fr}}.`,
    sw: [['pcm','Do right remove innocent blood guilt','do what is right and remove guilt for innocent blood'],['yo','Ṣe ohun tó tọ́ kí ẹ̀jẹ̀ aláìṣẹ̀ kúrò','do what is right so innocent blood guilt is removed'],['de','Handle richtig und beseitige unschuldige Blutschuld','act rightly and remove guilt for innocent blood'],['he','Veatah tevaer hadam hanaki mikirbekha','you shall purge the guilt of innocent blood from among you'],['fr','agis justement devant le Seigneur','act justly before the LORD']],
  },
  {
    text: `When you go to war and the LORD your God gives your enemies into your hands, you may take captives. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the next law speaks into that hard setting. {{ig}}.`,
    sw: [['pcm','God give enemies una take captives','God gives enemies and you take captives'],['yo','Olúwa fi ọ̀tá fún yín ẹ mú ẹlẹ́wọ̀n','the LORD gives enemies to you and you take captives'],['de','Gott gibt Feinde in eure Hand Gefangene','God gives enemies into your hands and captives are taken'],['he','Ki tetze lamilchamah al oyvekha','when you go out to war against your enemies'],['ig','E jidere ndị a dọtara n’agha','you take captives of war']],
  },
  {
    text: `If a man sees a beautiful woman among those captives and wants to marry her, the law addresses that desire. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, she is a person living through captivity. {{ha}}.`,
    sw: [['pcm','Man see captive woman want marry','a man sees a captive woman and wants to marry'],['yo','Ọkùnrin rí obìnrin ẹlẹ́wọ̀n fẹ́ fẹ́ ẹ','a man sees a captive woman and wants to marry her'],['de','Ein Mann sieht eine Gefangene will heiraten','a man sees a captive woman and wishes to marry'],['he','Veraíta bashivyah eshet yefat toar','you see among the captives a woman of beautiful appearance'],['ha','Mace tana cikin waɗanda aka kama','the woman is among the captives']],
  },
  {
    text: `He brings her into his house; she shaves her head and trims her nails. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the steps are named before marriage. {{jam}}.`,
    sw: [['pcm','Bring her house shave head trim nails','bring her home, shave her head, and trim nails'],['yo','Mú un sí ilé fá orí rẹ gé èékánná','bring her home, shave her head, and cut nails'],['de','Bring sie heim rasiere Kopf schneide Nägel','bring her home, shave her head, and cut nails'],['he','Vehavetah el tokh beitekha vegilchah et roshah','bring her into your house and she shaves her head'],['jam','She trim nail inside di house','she trims her nails inside the house']],
  },
  {
    text: `She takes off her captive clothes and stays in his house, mourning her father and mother for a full month. Only after that may he join her as husband and wife. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, her mourning time is part of the command. {{fr}}.`,
    sw: [['pcm','Give her full month mourn parents','give her a full month to mourn her parents'],['yo','Jẹ́ kí ó ṣọ̀fọ̀ baba àti ìyá oṣù kan','let her mourn father and mother for one month'],['de','Sie trauert einen ganzen Monat um Eltern','she mourns a full month for her parents'],['he','Uvakhtah et aviha veet imah yerach yamim','she mourns her father and mother for a full month'],['fr','elle pleure ses parents un mois','she mourns her parents for one month']],
  },
  {
    text: `If he later rejects her, he must let her go wherever she chooses. He may not sell her or treat her as merchandise, because he has humbled her. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, her freedom is required. {{ig}}.`,
    sw: [['pcm','Let her go no sell her','let her go and do not sell her'],['yo','Jẹ́ kí ó lọ má ta á ní owó','let her go, do not sell her for money'],['de','Lass sie gehen verkaufe sie keinesfalls','let her go and never sell her'],['he','Veshilachtah lenafshah umakhor lo timkerennah bakasef','send her freely and do not sell her for silver'],['ig','Hapụ ya ka ọ laa n’efu','let her go freely']],
  },
  {
    text: `Suppose a man has two wives, one loved more and the other unloved, and both have sons. If the unloved wife's son is truly firstborn, that fact stands. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, preference cannot rewrite birth order. {{ha}}.`,
    sw: [['pcm','Two wives one loved one unloved','two wives, one loved and one unloved'],['yo','Aya méjì ọ̀kan fẹ́ràn ẹlòmíì kò fẹ́ràn','two wives, one loved and the other unloved'],['de','Zwei Frauen eine geliebt eine ungeliebt','two wives, one loved and one unloved'],['he','Ki tihyeyna leish shtei nashim','if a man has two wives'],['ha','Ɗan matar da ba a so shi ne fari','the unloved wife’s son is firstborn']],
  },
  {
    text: `When he divides his property among his sons, he cannot promote the favored wife's son above the actual firstborn from the unloved wife. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the inheritance order holds. {{jam}}.`,
    sw: [['pcm','No put favorite son before firstborn','do not put the favored son before the firstborn'],['yo','Má gbé ọmọ aya ayanfẹ́ ju akọ́bí lọ','do not put the favored wife’s son above the firstborn'],['de','Bevorzuge den Sohn der Geliebten nicht','do not favor the loved wife’s son'],['he','Lo yukhal levaker et ben haahuvah','he may not make the loved wife’s son firstborn'],['jam','Nuh swap di true firstborn place','do not switch the true firstborn’s place']],
  },
  {
    text: `He must recognize the unloved wife's son as firstborn and give him two shares of the estate. This son is his first strength; the firstborn right belongs to him. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, honor that right. {{es}}.`,
    sw: [['pcm','Give true firstborn double inheritance share','give the true firstborn a double inheritance share'],['yo','Fún akọ́bí tòótọ́ ní ìpín méjì','give the true firstborn a double portion'],['de','Gib dem wirklichen Erstgeborenen den doppelten Anteil','give the actual firstborn a double portion'],['he','Ki et habekhor ben hasenuah yakir','recognize the unloved wife’s son as firstborn'],['es','reconoce al primogénito y dale doble','recognize the firstborn and give him double']],
  },
  {
    text: `If a son is stubborn and rebellious, refuses to obey both father and mother, and still will not listen after discipline, the case moves beyond the house. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, both parents have spoken. {{sw}}.`,
    sw: [['pcm','Son refuse both parents after correction','the son refuses both parents after correction'],['yo','Ọmọ ọlọ̀tẹ̀ kọ̀ láti gbọ́ baba àti ìyá','the rebellious son refuses to obey father and mother'],['de','Der Sohn missachtet Vater und Mutter trotz Ermahnung','the son disobeys father and mother despite correction'],['he','Ki yihyeh leish ben sorer umoreh','if a man has a stubborn and rebellious son'],['sw','hakusikiliza baba wala mama','he did not listen to father or mother']],
  },
  {
    text: `His father and mother take him to the elders at the gate of their town. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, both parents bring the case into public judgment.`,
    sw: [['pcm','Both parents carry son town gate','both parents bring their son to the town gate'],['yo','Baba àti ìyá mú ọmọ sí ẹnubodè','father and mother bring the son to the gate'],['de','Vater und Mutter bringen ihn zum Stadttor','father and mother bring him to the town gate'],['he','Vetafsu vo aviv veimo vehotziu oto el ziknei iro','his father and mother take him out to his town elders']],
  },
  {
    text: `They tell the elders, “This son of ours is stubborn and rebellious. He will not listen to us; he is a glutton and a drunkard.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, their accusation is specific.`,
    sw: [['pcm','Our son stubborn drink too much','our son is stubborn and drinks too much'],['yo','Ọmọ wa ọlọ̀tẹ̀ kò gbọ́ wa','our rebellious son does not obey us'],['de','Unser Sohn ist widerspenstig und hört nicht','our son is rebellious and does not listen'],['he','Beneinu zeh sorer umoreh einenu shomea','this son of ours is stubborn and rebellious and does not listen']],
  },
  {
    text: `The men of that town stone him to death. That removes evil from among you, and all Israel hears and fears. {{he}}; {{pcm}}; {{yo}}; {{de}}. This sentence is grave, for real.`,
    sw: [['pcm','Town men stone am until death','the town’s men stone him to death'],['yo','Àwọn ọkùnrin ìlú sọ ọ́ lókùúta pa','the town’s men stone him to death'],['de','Die Männer der Stadt steinigen ihn zu Tode','the town’s men stone him to death'],['he','Urejamuhu kol anshei iro vaavanim vamet','all the men of his town stone him and he dies']],
  },
  {
    text: `If someone commits a crime deserving death, is executed, and is hung on a tree, the body cannot be left there indefinitely. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, even the display has a limit.`,
    sw: [['pcm','Execute person hang body for tree','execute a person and hang the body on a tree'],['yo','Pa ẹni ẹlẹ́ṣẹ̀ mọ́ ọn sórí igi','execute the offender and hang him on a tree'],['de','Hänge den Hingerichteten an einen Baum','hang the executed person on a tree'],['he','Vekhi yihyeh veish chet mishpat mavet','if a person has a sin deserving a death sentence']],
  },
  {
    text: `Bury the body that very day; do not leave it on the tree overnight. The hanged one is under God's curse, and the land the LORD gives you must not be defiled—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, burial cannot wait.`,
    sw: [['pcm','Bury body same day no overnight','bury the body the same day, not overnight'],['yo','Sin òkú ní ọjọ́ náà má fi sílẹ̀','bury the body that same day, do not leave it'],['de','Begrabe den Leichnam noch am selben Tag','bury the body the very same day'],['he','Lo talin nivlato al haetz kavor tikberenu bayom hahu','do not leave his body overnight on the tree; bury him that day']],
  },
];

saveDeuteronomyDraft(21, rows);
