import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `Do not bring the LORD your God a bull or sheep with a defect. {{he}}. A damaged sacrifice is offensive to him, for real. {{pcm}}; {{yo}}; {{de}}. {{fr}}.`,
    sw: [['pcm','No bring sick cow or sheep','do not bring a defective cow or sheep'],['yo','Má fi akọmalu tàbí àgùntàn aláàbùkù rúbọ','do not sacrifice a defective bull or sheep'],['de','Opfere kein fehlerhaftes Rind oder Schaf','do not sacrifice a defective bull or sheep'],['he','Lo tizbach laAdonai Elohekha shor vaseh mum','do not sacrifice a defective bull or sheep to the LORD your God'],['fr','un sacrifice défectueux lui est odieux','a defective sacrifice is offensive to him']],
  },
  {
    text: `If a man or woman in one of the towns God gives you breaks the LORD's covenant and does evil before him, take that seriously. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the covenant is in view. {{ig}}.`,
    sw: [['pcm','Man or woman break God covenant','a man or woman breaks God’s covenant'],['yo','Ọkùnrin tàbí obìnrin rú májẹ̀mú Olúwa','a man or woman breaks the LORD’s covenant'],['de','Mann oder Frau bricht den Bund','a man or woman breaks the covenant'],['he','Ki yimatze bekirbekha ish o ishah','if a man or woman is found among you'],['ig','Nwoke ma ọ bụ nwanyị mebie ọgbụgba ndụ','a man or woman breaks the covenant']],
  },
  {
    text: `The breach is this: they go worship other gods, even sun, moon, or the stars of heaven, though God never commanded it. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, that worship is wrong. {{ha}}.`,
    sw: [['pcm','Dem worship sun moon and stars','they worship sun, moon, and stars'],['yo','Wọ́n sin òrìṣà mìíràn àti oòrùn','they worship other gods and the sun'],['de','Sie verehren andere Götter und Gestirne','they worship other gods and heavenly bodies'],['he','Vayelekh vayaavod elohim acherim vayishtachu lahem','they went and served other gods and bowed to them'],['ha','Sun bauta wa wasu alloli','they worship other gods']],
  },
  {
    text: `When a report reaches you, do not run with rumor. Search carefully; if it is confirmed true that this detestable thing happened in Israel, then act. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, check the facts first. {{jam}}.`,
    sw: [['pcm','Hear report check am well first','hear the report and investigate carefully first'],['yo','Gbọ́ ìròyìn kí o sì wádìí dáadáa','hear the report and investigate thoroughly'],['de','Höre den Bericht und prüfe gründlich','hear the report and examine carefully'],['he','Vedarshta heitev vehineh emet nakhon hadavar','inquire carefully and see that the matter is true and certain'],['jam','Check di report proper before judgment','investigate the report properly before judgment']],
  },
  {
    text: `Bring the guilty man or woman out to the town gate. The sentence here is death by stoning. {{he}}; {{pcm}}; {{yo}}; {{de}}. This is a grave judgment, for real. {{fr}}.`,
    sw: [['pcm','Bring guilty person for town gate','bring the guilty person to the town gate'],['yo','Mú ọkùnrin tàbí obìnrin náà sí ẹnubodè','bring that man or woman to the gate'],['de','Führe Mann oder Frau zum Stadttor','lead the man or woman to the town gate'],['he','Vehotzeta et haish hahu o et haishah hahi','bring out that man or that woman'],['fr','la sentence est la lapidation','the sentence is stoning']],
  },
  {
    text: `A life cannot be taken on one person's word. Two or three witnesses must testify before a death sentence is carried out—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, one witness is not enough. {{ig}}.`,
    sw: [['pcm','Two or three witness must speak','two or three witnesses must testify'],['yo','Ẹlẹ́rìí méjì tàbí mẹ́ta gbọdọ̀ sọ','two or three witnesses must speak'],['de','Zwei oder drei Zeugen müssen aussagen','two or three witnesses must testify'],['he','Al pi shnayim edim o shloshah edim','by the testimony of two or three witnesses'],['ig','Otu onye akaebe ezughị oke','one witness is not enough']],
  },
  {
    text: `The witnesses must act first in carrying out the sentence; then the rest of the people. {{he}}; {{pcm}}; {{yo}}; {{de}}. The aim is to remove evil from among Israel. This is serious, no cap. {{ha}}.`,
    sw: [['pcm','Witness people start then everybody follow','witnesses act first, then the people follow'],['yo','Ọwọ́ àwọn ẹlẹ́rìí kọ́kọ́ bẹ̀rẹ̀','the witnesses’ hands begin first'],['de','Die Zeugen handeln zuerst dann das Volk','the witnesses act first, then the people'],['he','Yad haedim tihyeh bo barishonah','the witnesses’ hand shall be first against him'],['ha','A kawar da mugunta daga cikinku','remove evil from among you']],
  },
  {
    text: `Some cases in your towns are too hard to settle: bloodshed, disputed claims, or injuries. {{he}}. Then get up and go to the place the LORD chooses—{{pcm}}; {{yo}}; {{de}}. No cap, do not invent a verdict on your own. {{jam}}.`,
    sw: [['pcm','Hard case make una go God place','for a hard case go to God’s chosen place'],['yo','Ẹ lọ sí ibi tí Olúwa yàn','go to the place the LORD chooses'],['de','Geht mit schwierigen Fällen zum erwählten Ort','take difficult cases to the chosen place'],['he','Ki yipale mimkha davar lamishpat','if a matter of judgment is too difficult for you'],['jam','Hard case need proper judgment there','a hard case needs proper judgment there']],
  },
  {
    text: `There, ask the Levitical priests and the judge serving in those days. They will tell you the decision—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, seek their ruling. {{fr}}.`,
    sw: [['pcm','Ask priest and judge for verdict','ask the priest and judge for the verdict'],['yo','Béèrè lọ́wọ́ àlùfáà àti onídàájọ́','ask the priest and the judge'],['de','Frage die Priester und den Richter','ask the priests and the judge'],['he','Uvaata el hakohanim haleviyim veel hashofet','go to the Levitical priests and to the judge'],['fr','demande leur décision de justice','ask for their legal decision']],
  },
  {
    text: `Once they speak from the LORD's chosen place, follow the decision and every instruction they give. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, carry it out. {{ig}}.`,
    sw: [['pcm','Do wetin dem judge tell una','do what the judges tell you'],['yo','Ṣe gẹ́gẹ́ bí ìdájọ́ wọn ṣe sọ','do according to their judgment'],['de','Handle nach dem Urteil das sie geben','act according to the judgment they give'],['he','Veasita al pi hadavar asher yagidu lekha','act according to the word they tell you'],['ig','Mee ihe ikpe ahụ kwuru','do what the judgment says']],
  },
  {
    text: `The law they teach and the ruling they deliver are your path. Do not veer right or left from it—{{he}}. {{pcm}}; {{yo}}; {{de}}. Stay on that line, for real. {{ha}}.`,
    sw: [['pcm','No turn right or left from verdict','do not turn right or left from the verdict'],['yo','Má yà kúrò ní ìdájọ́ wọn','do not depart from their judgment'],['de','Weiche vom Urteil weder rechts noch links ab','do not depart from the judgment right or left'],['he','Lo tasur min hadavar asher yagidu lekha','do not turn from the word they tell you'],['ha','Kada ku kauce daga hukunci','do not deviate from the judgment']],
  },
  {
    text: `If someone arrogantly refuses to listen to the priest serving before the LORD or to the judge, the sentence is death. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, Israel must remove that evil; this is a grave warning. {{jam}}.`,
    sw: [['pcm','Proud person refuse priest and judge','an arrogant person refuses priest and judge'],['yo','Agbéraga kọ̀ láti gbọ́ àlùfáà','an arrogant person refuses to hear the priest'],['de','Der Überhebliche hört nicht auf Priester','the arrogant person does not hear the priest'],['he','Vehaish asher yaaseh vezadon levilti shemoa','the person who acts arrogantly and refuses to listen'],['jam','Nuh brush off priest or judge','do not dismiss the priest or judge']],
  },
  {
    text: `All the people will hear about it, fear, and stop acting with that kind of arrogance. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the warning reaches everyone. {{fr}}.`,
    sw: [['pcm','Everybody hear fear stop proud action','everyone hears, fears, and stops arrogance'],['yo','Gbogbo ènìyàn gbọ́ kí wọ́n bẹ̀rù','all people hear and fear'],['de','Alle hören fürchten sich und handeln nicht vermessen','all hear, fear, and stop acting presumptuously'],['he','Vekhol haam yishmeu veyirau velo yezidun od','all people hear, fear, and act arrogantly no more'],['fr','tout le peuple entend et craint','all the people hear and fear']],
  },
  {
    text: `When you settle in the land the LORD gives you, you may say, “I want a king like the nations around me.” {{he}}; {{pcm}}; {{yo}}; {{de}}. That request comes after settling there, for real. {{ig}}.`,
    sw: [['pcm','We want king like nearby nations','we want a king like neighboring nations'],['yo','A fẹ́ ọba bí àwọn orílẹ̀ èdè mìíràn','we want a king like other nations'],['de','Wir wollen einen König wie andere Völker','we want a king like other peoples'],['he','Asimah alai melekh kekhol hagoyim','I will set a king over me like all the nations'],['ig','Anyị chọrọ eze dịka mba ndị ọzọ','we want a king like other nations']],
  },
  {
    text: `Choose as king the one the LORD your God chooses, from your own people. Do not place a foreigner over yourselves—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the choice and the kinship both matter. {{ha}}.`,
    sw: [['pcm','Choose king wey God choose from brothers','choose the king God chooses from your brothers'],['yo','Yan ọba tí Olúwa yàn láàárín ará yín','choose the king the LORD chooses from among your people'],['de','Setze den König ein den der HERR erwählt','install the king the LORD chooses'],['he','Som tasim alekha melekh asher yivchar Adonai','appoint over you the king whom the LORD chooses'],['ha','Kada ku naɗa baƙo sarki','do not appoint a foreigner king']],
  },
  {
    text: `That king must not stack up horses for himself or send people back to Egypt to get more. The LORD has said you must never go that way again—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, power has limits. {{jam}}.`,
    sw: [['pcm','King no pile horses send people Egypt','the king must not stock horses or send people to Egypt'],['yo','Ọba má kó ẹṣin pọ̀ tàbí padà sí Ejibiti','the king must not accumulate horses or return to Egypt'],['de','Der König häuft keine Pferde an','the king must not accumulate horses'],['he','Lo yarbeh lo susim velo yashiv et haam mitzraymah','he must not multiply horses or return people to Egypt'],['jam','Nuh send people back a Egypt','do not send people back to Egypt']],
  },
  {
    text: `He must not collect wives until his heart turns away. He must not pile up silver and gold either—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, desire and wealth cannot run the throne. {{es}}.`,
    sw: [['pcm','King no pile wives silver gold','the king must not accumulate wives, silver, or gold'],['yo','Ọba má kó aya tàbí wúrà pọ̀','the king must not accumulate wives or gold'],['de','Er häuft weder Frauen noch Gold an','he accumulates neither wives nor gold'],['he','Velo yarbeh lo nashim velo yarbeh lo kesef vezahav','he must not multiply wives or silver and gold'],['es','no acumules mujeres ni riqueza','do not accumulate wives or wealth']],
  },
  {
    text: `When he sits on the throne, the king must write his own copy of this law in a book, using the one kept before the Levitical priests. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the throne stays under that word. {{sw}}.`,
    sw: [['pcm','King write law copy from priest book','the king writes a copy of the law from the priests’ book'],['yo','Ọba kọ ẹ̀dà òfin láti ọ̀dọ̀ àlùfáà','the king writes a copy of the law from the priests'],['de','Der König schreibt eine Abschrift des Gesetzes','the king writes a copy of the law'],['he','Vekhatav lo et mishneh hatorah hazot al sefer','he writes for himself a copy of this law in a book'],['sw','aandike nakala ya sheria hii','he should write a copy of this law']],
  },
  {
    text: `Keep that copy with him and read it every day of his life. {{he}}; {{pcm}}; {{yo}}; {{de}}. He learns to fear the LORD his God and do every word of the law and these statutes. No cap, keep reading and obeying.`,
    sw: [['pcm','Read di law every day obey','read the law daily and obey'],['yo','Ka òfin náà lójoojúmọ́ kí o sì pa á mọ́','read the law daily and keep it'],['de','Lies das Gesetz täglich und halte es','read the law daily and keep it'],['he','Vekara vo kol yemei chayav','read in it all the days of his life']],
  },
  {
    text: `Then his heart will not rise above his own people, and he will not drift right or left from the command. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, humility and obedience guard a long reign for him and his children among Israel.`,
    sw: [['pcm','King no raise heart above brothers','the king must not raise his heart above his brothers'],['yo','Ọkàn rẹ má ga ju ará rẹ lọ','his heart must not rise above his brothers'],['de','Sein Herz erhebt sich nicht über Brüder','his heart does not rise above his brothers'],['he','Levilti rum levavo meechav ulevilti sur min hamitzvah','so his heart does not rise above his brothers or turn from the command']],
  },
];

saveDeuteronomyDraft(17, rows);
