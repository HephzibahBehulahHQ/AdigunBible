import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `{{he}} {{pcm}} {{yo}} {{de}}. For real, a damaged animal does not belong on the LORD's altar. {{fr}}.`,
    sw: [['pcm','cow wey get bad defect','a cow with a serious defect'],['yo','tàbí àgùntàn tí ó ní àbùkù','or a sheep with a defect'],['de','als Opfer das er verabscheut','as an offering he abhors'],['he','Lo tizbach laAdonai Elohekha','do not sacrifice to the LORD your God'],['fr','un sacrifice défectueux lui est odieux','a defective sacrifice is offensive to him']],
  },
  {
    text: `{{he}} {{pcm}} {{yo}} {{de}}, do not wave it off. For real, that is covenant breaking before God. {{ig}}.`,
    sw: [['pcm','for one town wey God give','in a town God gave'],['yo','tí ó ṣe ibi níwájú Olúwa','who does evil before the LORD'],['de','und seinen Bund verletzt','and violates his covenant'],['he','Ki yimatze bekirbekha ish o ishah','if a man or woman is found among you'],['ig','Nwoke ma ọ bụ nwanyị mebie ọgbụgba ndụ','a man or woman breaks the covenant']],
  },
  {
    text: `The breach goes like this: {{he}}, bowing to {{pcm}} {{de}}, {{yo}}. No cap, that worship is wrong. {{ha}}.`,
    sw: [['pcm','sun moon and stars dem','the sun, moon, and stars'],['yo','tí Ọlọ́run kò pàṣẹ rẹ̀','which God did not command'],['de','und beten sie an','and worship them'],['he','Vayelekh vayaavod elohim acherim','they went and served other gods'],['ha','Sun bauta wa wasu alloli','they worship other gods']],
  },
  {
    text: `{{pcm}}, {{yo}} and {{he}}—{{de}}—before acting on that detestable thing in Israel. For real, do not run with rumor. {{jam}}.`,
    sw: [['pcm','when report reach una ear','when the report reaches you'],['yo','ṣàyẹ̀wò ọ̀rọ̀ náà dáadáa','investigate the matter carefully'],['de','ob es wirklich stimmt','whether it really is true'],['he','Vedarshta heitev vehineh emet nakhon hadavar','inquire carefully and see that the matter is true and certain'],['jam','Check di report proper before judgment','investigate the report properly before judgment']],
  },
  {
    text: `{{he}}—{{yo}}—{{pcm}}, then carry out {{de}}. For real, this is a grave judgment. {{fr}}.`,
    sw: [['pcm','to di town gate','to the town gate'],['yo','ọkùnrin tàbí obìnrin yẹn','that man or woman'],['de','die Hinrichtung durch Steinigung','the execution by stoning'],['he','Vehotzeta et haish hahu o et haishah hahi','bring out that man or that woman'],['fr','la sentence est la lapidation','the sentence is stoning']],
  },
  {
    text: `A death sentence needs {{he}} {{pcm}} {{de}}; {{yo}}. No cap, one person's word cannot decide a life. {{ig}}.`,
    sw: [['pcm','or three witness wey talk','or three witnesses who testify'],['yo','ẹlẹ́rìí kan kò tó','one witness is not enough'],['de','vor einem Todesurteil aussagen','testify before a death sentence'],['he','Al pi shnayim edim','by the testimony of two witnesses'],['ig','Otu onye akaebe ezughị oke','one witness is not enough']],
  },
  {
    text: `{{he}}, {{pcm}}; {{yo}} {{de}}. For real, the witnesses act first, then the community removes evil from among Israel. {{ha}}.`,
    sw: [['pcm','then everybody else join dem','then everyone else joins them'],['yo','kí ẹ yọ ibi kúrò','so that you remove evil'],['de','aus eurer Mitte hinaus','from among you'],['he','Yad haedim tihyeh bo barishonah','the witnesses’ hand shall be first against him'],['ha','A kawar da mugunta daga cikinku','remove evil from among you']],
  },
  {
    text: `{{he}}—{{pcm}} {{de}}—{{yo}}. No cap, take bloodshed, disputed claims, and injuries to the LORD's chosen place rather than freestyling a verdict. {{jam}}.`,
    sw: [['pcm','blood matter or injury case','a bloodshed matter or an injury case'],['yo','Ẹ lọ sí ibi tí Olúwa yàn','go to the place the LORD chooses'],['de','auch bei umstrittenem Anspruch','including a disputed claim'],['he','Ki yipale mimkha davar lamishpat','if a matter of judgment is too difficult for you'],['jam','Hard case need proper judgment there','a hard case needs proper judgment there']],
  },
  {
    text: `{{he}} {{pcm}}, {{yo}}; {{de}}. For real, seek the ruling from the Levitical priests and the judge serving then. {{fr}}.`,
    sw: [['pcm','and judge wey dey serve now','and the judge serving at that time'],['yo','béèrè ìdájọ́ lọ́wọ́ wọn','ask them for the judgment'],['de','sie sagen euch das Urteil','they tell you the judgment'],['he','Uvaata el hakohanim haleviyim','go to the Levitical priests'],['fr','demande leur décision de justice','ask for their legal decision']],
  },
  {
    text: `{{pcm}}—{{he}}, {{yo}}, {{de}}. No cap, follow every instruction that comes from the LORD's chosen place. {{ig}}.`,
    sw: [['pcm','from God chosen place dem talk','they speak from God’s chosen place'],['yo','Ṣe gbogbo ìtọ́ni wọn','do all their instructions'],['de','das Urteil vollständig ausführen','carry out the verdict fully'],['he','Veasita al pi hadavar asher yagidu lekha','act according to the word they tell you'],['ig','Mee ihe ikpe ahụ kwuru','do what the judgment says']],
  },
  {
    text: `{{pcm}} {{de}}—{{he}}—{{yo}}. For real, follow the law they teach and the ruling they deliver without veering. {{ha}}.`,
    sw: [['pcm','do wetin dem teach una','do what they teach you'],['yo','má yà sí ọ̀tún tàbí òsì','do not turn right or left'],['de','nach ihrem Urteil handeln','act according to their verdict'],['he','Lo tasur min hadavar asher yagidu lekha','do not turn from the word they tell you'],['ha','Kada ku kauce daga hukunci','do not deviate from the judgment']],
  },
  {
    text: `{{he}} {{pcm}} {{yo}} {{de}}; Israel must remove that evil. Seriously, refusing the LORD's appointed judgment is grave. {{jam}}.`,
    sw: [['pcm','priest wey dey serve God','the priest serving God'],['yo','tàbí onídàájọ́ tó wà níbẹ̀','or the judge there'],['de','wird mit dem Tod bestraft','is punished by death'],['he','Vehaish asher yaaseh vezadon levilti shemoa','the person who acts arrogantly and refuses to listen'],['jam','Nuh brush off priest or judge','do not dismiss the priest or judge']],
  },
  {
    text: `{{he}}—{{yo}}—{{pcm}} {{de}}. For real, the warning reaches everyone, and arrogance stops. {{fr}}.`,
    sw: [['pcm','make dem no proud again','so they are no longer arrogant'],['yo','kí gbogbo wọn bẹ̀rù','so that all of them fear'],['de','und nicht mehr vermessen handeln','and no longer act presumptuously'],['he','Vekhol haam yishmeu veyirau velo yezidun od','all people hear, fear, and act arrogantly no more'],['fr','tout le peuple entend et craint','all the people hear and fear']],
  },
  {
    text: `{{he}} {{pcm}} and settle there, you may say, “{{yo}} {{de}}.” For real, the king request comes after the land is yours. {{ig}}.`,
    sw: [['pcm','wey God give una','which God gives you'],['yo','A fẹ́ ọba kan','we want a king'],['de','wie die Völker ringsum','like the surrounding nations'],['he','Ki tavo el haaretz','when you enter the land'],['ig','Anyị chọrọ eze dịka mba ndị ọzọ','we want a king like other nations']],
  },
  {
    text: `{{he}} {{pcm}}; {{yo}} {{de}}. No cap, the LORD chooses the king from your own people. {{ha}}.`,
    sw: [['pcm','from among una own brothers','from among your own people'],['yo','Má fi àlejò ṣe ọba','do not make a foreigner king'],['de','keinen Fremden über euch','no foreigner over you'],['he','Som tasim alekha melekh asher yivchar Adonai','appoint over you the king whom the LORD chooses'],['ha','Kada ku naɗa baƙo sarki','do not appoint a foreigner king']],
  },
  {
    text: `{{he}} for himself; {{pcm}}—{{yo}}—because the LORD said {{de}}. For real, power has limits. {{jam}}.`,
    sw: [['pcm','no send people back Egypt','do not send people back to Egypt'],['yo','Ọba má kó ẹṣin pọ̀','the king must not accumulate horses'],['de','diesen Weg nie wieder','never take this road again'],['he','Lo yarbeh lo susim velo yashiv et haam mitzraymah','he must not multiply horses or return people to Egypt'],['jam','Nuh send people back a Egypt','do not send people back to Egypt']],
  },
  {
    text: `{{he}} {{pcm}}; {{yo}} {{de}}. No cap, desire and wealth cannot run the throne. {{es}}.`,
    sw: [['pcm','so e heart no turn','so his heart does not turn away'],['yo','má kó fàdákà pọ̀','do not amass silver'],['de','und Gold für sich selbst','and gold for himself'],['he','Velo yarbeh lo nashim velo yarbeh lo kesef vezahav','he must not multiply wives or silver and gold'],['es','no acumules mujeres ni riqueza','do not accumulate wives or wealth']],
  },
  {
    text: `{{pcm}}, {{he}} {{yo}} {{de}}. For real, the throne sits under the written law. {{sw}}.`,
    sw: [['pcm','when e sit for throne','when he sits on the throne'],['yo','láti ọ̀dọ̀ àwọn àlùfáà Lefi','from the Levitical priests'],['de','nach der vorhandenen Vorlage','according to the existing copy'],['he','Vekhatav lo et mishneh hatorah hazot al sefer','he writes for himself a copy of this law in a book'],['sw','aandike nakala ya sheria hii','he should write a copy of this law']],
  },
  {
    text: `{{pcm}} and {{he}}, {{yo}} {{de}}. No cap, the king keeps the copy close, learns to fear the LORD his God, and obeys every law and statute.`,
    sw: [['pcm','keep di book with am','keep the book with him'],['yo','kí ó bẹ̀rù Olúwa Ọlọ́run rẹ','so he fears the LORD his God'],['de','und alle Gebote befolgt','and obeys all the commands'],['he','Vekara vo kol yemei chayav','read in it all the days of his life']],
  },
  {
    text: `{{he}}, {{pcm}} from the command; {{yo}} {{de}} among Israel. For real, humility and obedience guard a long reign for him and his children.`,
    sw: [['pcm','no turn right or left','do not turn right or left'],['yo','kí ọjọ́ ìjọba rẹ gùn','so his reign may last long'],['de','für ihn und seine Kinder','for him and his children'],['he','Levilti rum levavo meechav ulevilti sur min hamitzvah','so his heart does not rise above his brothers or turn from the command']],
  },
];

saveDeuteronomyDraft(17, rows);
