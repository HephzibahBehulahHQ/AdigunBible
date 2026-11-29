import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `{{he}}, {{pcm}}; {{yo}} {{de}}. For real, after the LORD drives out the nations, Israel settles their land, cities, and houses. {{fr}}.`,
    sw: [['pcm','give una their land and houses','give you their land and houses'],['yo','ẹ wọ inú ìlú wọn','you enter their cities'],['de','und wohnt in ihren Häusern','and live in their houses'],['he','Ki yakhrit Adonai Elohekha et hagoyim','when the LORD your God cuts off the nations'],['fr','vous habiterez leurs villes et maisons','you will live in their cities and houses']],
  },
  {
    text: `{{he}} {{pcm}}, {{yo}} {{de}}. No cap, make the three refuge cities real places in the land the LORD gives. {{ig}}.`,
    sw: [['pcm','for di land God give una','in the land God gives you'],['yo','gẹ́gẹ́ bí ibi ìsá','as places of refuge'],['de','an drei erreichbaren Orten','in three accessible places'],['he','Shalosh arim tavdil lakh','set apart three cities for yourself'],['ig','Kewapụ obodo atọ n’ala ahụ','set apart three cities in that land']],
  },
  {
    text: `{{he}}, {{pcm}}, so {{yo}} {{de}}. For real, the roads and three regions must make escape to refuge possible. {{ha}}.`,
    sw: [['pcm','divide di land three part','divide the land into three parts'],['yo','kí apànìyàn lè sá lọ','so the killer may flee'],['de','zu einer Zufluchtsstadt gelangen','reach a refuge city'],['he','Takhin lekha haderekh veshilashta et gevul artzekha','prepare the road and divide the border of your land into thirds'],['ha','A shirya hanya zuwa biranen mafaka','prepare the road to refuge cities']],
  },
  {
    text: `{{he}} {{yo}}, {{pcm}} {{de}}. No cap, the person who killed a neighbor by accident can flee and live because there was no prior hatred. {{jam}}.`,
    sw: [['pcm','fit run go refuge city','may run to a refuge city'],['yo','láìsí ìkórìíra tẹ́lẹ̀ láàárín wọn','without prior hatred between them'],['de','und dort am Leben bleiben','and remain alive there'],['he','Asher yakeh et reehu bivli daat','one who strikes a neighbor without knowing'],['jam','No old hate between dem two','there was no previous hatred between them']],
  },
  {
    text: `Picture two neighbors {{pcm}}: {{he}}, {{yo}}, {{de}}. For real, the survivor may flee to a refuge city and live; this is the accident the rule covers.`,
    sw: [['pcm','as dem dey chop wood','as they are cutting wood'],['yo','orí àáké fò lu aládùúgbò','the ax head flies and strikes the neighbor'],['de','und der Nachbar stirbt','and the neighbor dies'],['he','Venashal habarzel min haetz umatsa et reehu','the iron slips from the handle and strikes the neighbor']],
  },
  {
    text: `{{he}} {{pcm}} and catch him on the long road; {{yo}}, {{de}}. No cap, an angry avenger could take a life that did not deserve death. {{fr}}.`,
    sw: [['pcm','for hot anger long road','in hot anger on a long road'],['yo','láìsí ìkórìíra tẹ́lẹ̀ láàárín wọn','without prior hatred between them'],['de','obwohl er den Tod nicht verdient','although he does not deserve death'],['he','Pen yirdof goel hadam acharei harotzeach','lest the blood avenger pursue the killer'],['fr','la route trop longue met sa vie en danger','a road too long endangers his life']],
  },
  {
    text: `{{he}}: {{pcm}} {{yo}} {{de}}. For real, the three cities must provide a place of flight. {{ig}}.`,
    sw: [['pcm','mark three refuge cities now','set apart three refuge cities'],['yo','ní ilẹ̀ tí Olúwa fún','in the land the LORD gave'],['de','für die Menschen auf der Flucht','for people in flight'],['he','Al ken anokhi metzavekha lemor','therefore I am commanding you, saying'],['ig','Debe obodo atọ maka mgbaba','set aside three cities for refuge']],
  },
  {
    text: `{{he}} {{pcm}} {{de}} and {{yo}}, the refuge plan grows too. No cap, the LORD's promise to your ancestors brings more land. {{ha}}.`,
    sw: [['pcm','like e promise una papa dem','as he promised your ancestors'],['yo','fún yín gbogbo ilẹ̀ náà','give you all that land'],['de','im Bund mit euren Vätern','in covenant with your ancestors'],['he','Veim yarchiv Adonai Elohekha et gevulekha','if the LORD your God enlarges your territory'],['ha','Idan Ubangiji ya faɗaɗa ƙasarku','if the LORD expands your land']],
  },
  {
    text: `If {{pcm}}, {{he}}, then {{yo}} {{de}}. For real, add three more refuge cities beside the first three. {{jam}}.`,
    sw: [['pcm','keep every command dis day','keep every command given today'],['yo','fi ìlú mẹ́ta kún','add three cities'],['de','zu den ersten drei Städten','to the first three cities'],['he','Veahavta et Adonai Elohekha velechet bidrakhav','love the LORD your God and walk in his ways'],['jam','Add three more city fi refuge','add three more cities for refuge']],
  },
  {
    text: `{{he}} {{pcm}}, {{yo}} {{de}}. No cap, these cities protect innocent life so guilt does not fall on you.`,
    sw: [['pcm','for land wey God give una','in the land God gives you'],['yo','kí ẹ̀bi má bà yín','so guilt does not fall on you'],['de','und keine Blutschuld entsteht','and no bloodguilt arises'],['he','Velo yishafekh dam naki bekerev artzekha','let no innocent blood be shed within your land']],
  },
  {
    text: `{{he}}, {{pcm}} and {{yo}}, {{de}}. For real, refuge cannot cover a planned killing. {{fr}}.`,
    sw: [['pcm','then kill am on purpose','then kill him intentionally'],['yo','ó sá sí ìlú ìsá','he flees to a refuge city'],['de','kein Schutz für Mord','no protection for murder'],['he','Vekhi yihyeh ish sone lereehu vearav lo','if a man hates his neighbor and lies in wait for him'],['fr','la ville ne protège pas le meurtrier volontaire','the city does not protect the deliberate murderer']],
  },
  {
    text: `{{he}} {{pcm}} and hand him {{yo}} {{de}}. No cap, the town elders deliver the deliberate killer to the blood avenger for death. {{ig}}.`,
    sw: [['pcm','from refuge city bring am','bring him out from the refuge city'],['yo','fún olùgbẹ̀san ẹ̀jẹ̀ náà','to the blood avenger'],['de','damit er getötet wird','so that he is put to death'],['he','Veshalchu ziknei iro velakechu oto','the elders of his city send and take him'],['ig','Nyefee ya n’aka onye na-abọ ọbara','hand him to the blood avenger']],
  },
  {
    text: `{{he}}; {{pcm}} {{de}}, {{yo}}. For real, removing innocent bloodguilt from Israel matters so things may go well. {{ha}}.`,
    sw: [['pcm','clear innocent blood guilt away','clear guilt for innocent blood'],['yo','kí ó lè dáa fún yín','so that it may go well for you'],['de','aus der Mitte Israels','from among Israel'],['he','Lo tachos einkha alav uviarta dam hanaki','do not pity him; purge the guilt of innocent blood'],['ha','A kawar da laifin jinin marar laifi','remove guilt for innocent blood']],
  },
  {
    text: `{{he}}—{{pcm}}—{{yo}} {{de}}. No cap, leave the old boundary line in the inherited land where ancestors set it. {{jam}}.`,
    sw: [['pcm','old marker wey neighbor get','the old marker belonging to your neighbor'],['yo','ní ilẹ̀ tí ẹ jogún','in the land you inherit'],['de','von den Vorfahren gesetzt','set by the ancestors'],['he','Lo tasig gevul reekha','do not move your neighbor’s boundary'],['jam','Nuh shift yuh neighbor boundary mark','do not move your neighbor’s boundary marker']],
  },
  {
    text: `{{pcm}} {{yo}}; {{he}} {{de}}. For real, a wrongdoing or sin charge needs two or three voices.`,
    sw: [['pcm','one witness no fit settle charge','one witness cannot establish a charge'],['yo','ní ẹ̀sùn tàbí ẹ̀ṣẹ̀ kankan','in any accusation or sin'],['de','muss die Sache bestehen','the matter must be established'],['he','Al pi shnei edim o al pi shloshah edim','by two witnesses or by three witnesses']],
  },
  {
    text: `{{he}} {{pcm}} {{de}}, {{yo}}. No cap, take a false charge against a neighbor seriously. {{fr}}.`,
    sw: [['pcm','to accuse neighbor with lie','to accuse a neighbor falsely'],['yo','láti fi ẹ̀sùn èké kan án','to bring a false charge against him'],['de','vor Gericht gegen ihn','in court against him'],['he','Ki yakum ed chamas beish','if a malicious witness rises against a person'],['fr','un faux témoignage menace le prochain','false testimony harms the neighbor']],
  },
  {
    text: `{{he}} {{pcm}}, {{yo}} {{de}}. For real, both parties stand before the LORD with the priests and judges of that day. {{ig}}.`,
    sw: [['pcm','before God for this case','before God for this case'],['yo','níwájú àwọn àlùfáà Lefi','before the Levitical priests'],['de','und den Richtern jener Tage','and the judges of those days'],['he','Veamdu shnei haanashim asher lahem hariv','the two people in the dispute shall stand'],['ig','Ha abụọ guzo n’ihu ndị ikpe','both stand before the judges']],
  },
  {
    text: `{{he}} {{pcm}}; {{yo}} {{de}}. No cap, the judges dig carefully before deciding whether the witness lied against a fellow Israelite. {{ha}}.`,
    sw: [['pcm','to see if witness lie','to see if the witness lied'],['yo','tí ó jẹ́ ẹlẹ́rìí èké','who is a false witness'],['de','gegen seinen eigenen Bruder','against his own brother'],['he','Vedarshu hashofetim heitev vehineh ed sheker','judges inquire thoroughly and find a false witness'],['ha','Alƙalai su bincika sosai','judges should investigate thoroughly']],
  },
  {
    text: `{{he}}—{{pcm}}—{{yo}} {{de}}. For real, give the false witness the consequence planned for the neighbor and remove evil from among you. {{jam}}.`,
    sw: [['pcm','give liar wetin e plan','give the liar what he planned'],['yo','kí ẹ yọ ibi kúrò','so that you remove evil'],['de','aus eurer Mitte hinaus','from among you'],['he','Vaasitem lo kaasher zamam laasot leachiv','do to him as he plotted to do to his brother'],['jam','Take evil out from among unu','remove evil from among you']],
  },
  {
    text: `{{he}}—{{yo}}—{{pcm}} {{de}}. No cap, the warning travels and the evil stops. {{es}}.`,
    sw: [['pcm','dem no do am again','they do not do it again'],['yo','kí gbogbo wọn bẹ̀rù','so that all of them fear'],['de','und solches Böse lassen','and leave such evil'],['he','Vehanisharim yishmeu veyirau velo yosifu','the rest hear, fear, and do it no more'],['es','los demás oirán y temerán','the others will hear and fear']],
  },
  {
    text: `{{he}}, {{pcm}}, {{yo}}; {{de}}. For real, no pity changes the measured judgment: life, eye, tooth, hand, foot all answer in proportion. {{sw}}.`,
    sw: [['pcm','tooth for tooth no pity','tooth for tooth without pity'],['yo','ọwọ́ fún ọwọ́ ẹsẹ̀ fún ẹsẹ̀','hand for hand, foot for foot'],['de','Strafe entspricht genau dem Schaden','the penalty matches the harm'],['he','Nefesh benefesh ayin beayin','life for life, eye for eye'],['sw','jicho kwa jicho jino kwa jino','eye for eye, tooth for tooth']],
  },
];

saveDeuteronomyDraft(19, rows);
