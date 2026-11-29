import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `When the LORD your God removes the nations and you settle into their land, their cities, and their houses, remember what comes next. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, this law meets you where you live. {{fr}}.`,
    sw: [['pcm','God give una land and houses','God gives you land and houses'],['yo','Olúwa fún yín ní ilẹ̀ àti ilé','the LORD gives you land and houses'],['de','Der HERR gibt euch Land und Häuser','the LORD gives you land and houses'],['he','Ki yakhrit Adonai Elohekha et hagoyim','when the LORD your God cuts off the nations'],['fr','vous habiterez leurs villes et maisons','you will live in their cities and houses']],
  },
  {
    text: `Set apart three cities inside the land the LORD your God gives you. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, make those refuge cities real places, not just words. {{ig}}.`,
    sw: [['pcm','Set three cities apart for refuge','set three cities apart for refuge'],['yo','Ya ìlú mẹ́ta sọ́tọ̀ ní ilẹ̀','set three cities apart in the land'],['de','Sondere drei Städte im Land aus','set apart three cities in the land'],['he','Shalosh arim tavdil lakh','set apart three cities for yourself'],['ig','Kewapụ obodo atọ n’ala ahụ','set apart three cities in that land']],
  },
  {
    text: `Prepare roads and divide the land into three regions so a person who has killed can reach a refuge city. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, make the escape route reachable. {{ha}}.`,
    sw: [['pcm','Clear road divide land three ways','prepare the road and divide the land three ways'],['yo','Ṣe ọ̀nà pín ilẹ̀ sí mẹ́ta','prepare roads and divide land into three'],['de','Bereite Wege vor und teile das Land','prepare roads and divide the land'],['he','Takhin lekha haderekh veshilashta et gevul artzekha','prepare the road and divide the border of your land into thirds'],['ha','A shirya hanya zuwa biranen mafaka','prepare the road to refuge cities']],
  },
  {
    text: `Here is who can run there and live: someone who killed a neighbor by accident, with no old hatred between them. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, intent matters in this case. {{jam}}.`,
    sw: [['pcm','Person kill neighbor by mistake fit run','a person who accidentally kills a neighbor may flee'],['yo','Ẹni tó pa aládùúgbò láìmọ̀ọ́mọ̀ lè sá','one who unintentionally kills a neighbor may flee'],['de','Wer versehentlich seinen Nachbarn tötet darf fliehen','whoever accidentally kills a neighbor may flee'],['he','Asher yakeh et reehu bivli daat','one who strikes a neighbor without knowing'],['jam','No old hate between dem two','there was no previous hatred between them']],
  },
  {
    text: `Picture two neighbors cutting wood. The ax head flies off its handle, strikes one, and that neighbor dies. The other may flee to a refuge city and live—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, this is the accident the rule covers.`,
    sw: [['pcm','Axe head fly hit neighbor dead','the ax head flies off and kills the neighbor'],['yo','Orí àáké fò lu aládùúgbò','the ax head flies and strikes the neighbor'],['de','Der Axtkopf löst sich und trifft den Nachbarn','the ax head comes loose and strikes the neighbor'],['he','Venashal habarzel min haetz umatsa et reehu','the iron slips from the handle and strikes the neighbor']],
  },
  {
    text: `The blood avenger might chase in hot anger, catch the killer on a long road, and take a life that did not deserve death. There was no prior hatred—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the refuge road protects against that. {{fr}}.`,
    sw: [['pcm','Avenger vex chase innocent killer down','the angry avenger chases the unintentional killer'],['yo','Olùgbẹ̀san lè lé e pẹ̀lú ìbínú','the avenger may chase in anger'],['de','Der Bluträcher jagt ihn im Zorn','the blood avenger chases him in anger'],['he','Pen yirdof goel hadam acharei harotzeach','lest the blood avenger pursue the killer'],['fr','la route trop longue met sa vie en danger','a road too long endangers his life']],
  },
  {
    text: `That is why I command you: mark out those three cities. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, make the protection available. {{ig}}.`,
    sw: [['pcm','Mark three cities for people flee','set aside three cities where people may flee'],['yo','Ya ìlú mẹ́ta sọ́tọ̀ fún ìsá','set apart three cities for flight'],['de','Sondere drei Zufluchtsstädte für euch aus','set apart three refuge cities for yourselves'],['he','Al ken anokhi metzavekha lemor','therefore I am commanding you, saying'],['ig','Debe obodo atọ maka mgbaba','set aside three cities for refuge']],
  },
  {
    text: `If the LORD your God widens your land as he swore to your ancestors, giving everything he promised them, the refuge plan grows too. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the promise carries more responsibility. {{ha}}.`,
    sw: [['pcm','If God enlarge land like promise','if God enlarges the land as promised'],['yo','Bí Olúwa bá mú ilẹ̀ yín gbòòrò','if the LORD expands your land'],['de','Wenn der HERR euer Gebiet erweitert','if the LORD expands your territory'],['he','Veim yarchiv Adonai Elohekha et gevulekha','if the LORD your God enlarges your territory'],['ha','Idan Ubangiji ya faɗaɗa ƙasarku','if the LORD expands your land']],
  },
  {
    text: `If you keep the commands I give today, love the LORD your God, and walk his ways, add three more cities beside the first three. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, make room for more refuge. {{jam}}.`,
    sw: [['pcm','Love God obey am add three cities','love and obey God, then add three cities'],['yo','Fẹ́ Olúwa kí o sì fi ìlú mẹ́ta kún','love the LORD and add three cities'],['de','Liebe den HERRN und füge drei Städte hinzu','love the LORD and add three cities'],['he','Veahavta et Adonai Elohekha velechet bidrakhav','love the LORD your God and walk in his ways'],['jam','Add three more city fi refuge','add three more cities for refuge']],
  },
  {
    text: `The point is to stop innocent blood from being shed in the land the LORD gives you, so that guilt does not fall on you. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, protect innocent life.`,
    sw: [['pcm','No spill innocent blood for una land','do not shed innocent blood in your land'],['yo','Má ta ẹ̀jẹ̀ aláìṣẹ̀ sílẹ̀ ní ilẹ̀','do not shed innocent blood in the land'],['de','Vergieße kein unschuldiges Blut im Land','do not shed innocent blood in the land'],['he','Velo yishafekh dam naki bekerev artzekha','let no innocent blood be shed within your land']],
  },
  {
    text: `But if a man hates his neighbor, waits in ambush, attacks, and kills him, then runs to one of those cities, that is a different case. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the city cannot cover deliberate murder. {{fr}}.`,
    sw: [['pcm','Man hate neighbor ambush kill am','a man hates, ambushes, and kills his neighbor'],['yo','Ó kórìíra aládùúgbò rẹ ó sì pa á','he hates his neighbor and kills him'],['de','Ein Mann hasst lauert auf und tötet','a man hates, ambushes, and kills'],['he','Vekhi yihyeh ish sone lereehu vearav lo','if a man hates his neighbor and lies in wait for him'],['fr','la ville ne protège pas le meurtrier volontaire','the city does not protect the deliberate murderer']],
  },
  {
    text: `The elders of his own city must send for him, bring him out, and hand him to the blood avenger for the death sentence. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the deliberate killing is judged. {{ig}}.`,
    sw: [['pcm','Elders bring murderer out from refuge','elders bring the murderer out of refuge'],['yo','Àwọn àgbà ìlú mú un jáde','the town elders bring him out'],['de','Die Ältesten holen ihn aus der Stadt','the elders fetch him from the city'],['he','Veshalchu ziknei iro velakechu oto','the elders of his city send and take him'],['ig','Nyefee ya n’aka onye na-abọ ọbara','hand him to the blood avenger']],
  },
  {
    text: `Do not let pity erase this judgment. Remove the guilt of innocent blood from Israel, and things may go well for you—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, innocent life carries weight. {{ha}}.`,
    sw: [['pcm','No pity hide innocent blood guilt','do not let pity hide guilt for innocent blood'],['yo','Má ṣàánú rẹ kí ẹ̀jẹ̀ aláìṣẹ̀ lè kúrò','do not pity him so innocent blood guilt may be removed'],['de','Hab kein Mitleid bei unschuldigem Blut','do not pity when innocent blood is at issue'],['he','Lo tachos einkha alav uviarta dam hanaki','do not pity him; purge the guilt of innocent blood'],['ha','A kawar da laifin jinin marar laifi','remove guilt for innocent blood']],
  },
  {
    text: `Do not shift your neighbor's old boundary marker in the land you inherit. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, leave that inherited line where it was set. {{jam}}.`,
    sw: [['pcm','No move neighbor old land marker','do not move your neighbor’s old boundary marker'],['yo','Má yí àmì ààlà ilẹ̀ aládùúgbò','do not move your neighbor’s land boundary marker'],['de','Verschiebe den alten Grenzstein deines Nachbarn nicht','do not move your neighbor’s old boundary stone'],['he','Lo tasig gevul reekha','do not move your neighbor’s boundary'],['jam','Nuh shift yuh neighbor boundary mark','do not move your neighbor’s boundary marker']],
  },
  {
    text: `One witness alone cannot settle a charge of wrongdoing or sin. The matter stands only on two or three witnesses—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, testimony needs more than one voice.`,
    sw: [['pcm','One witness no fit settle charge','one witness cannot establish a charge'],['yo','Ẹlẹ́rìí kan kò lè fi ẹ̀sùn múlẹ̀','one witness cannot establish a charge'],['de','Ein Zeuge allein beweist keine Schuld','one witness alone proves no guilt'],['he','Al pi shnei edim o al pi shloshah edim','by two witnesses or by three witnesses']],
  },
  {
    text: `If a malicious witness rises to accuse someone falsely, take the charge seriously—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, false testimony can harm a neighbor. {{fr}}.`,
    sw: [['pcm','Bad witness lie against another person','a malicious witness lies against another person'],['yo','Ẹlẹ́rìí èké dá ẹ̀sùn irọ́','a false witness makes a lying accusation'],['de','Ein falscher Zeuge beschuldigt einen Menschen','a false witness accuses a person'],['he','Ki yakum ed chamas beish','if a malicious witness rises against a person'],['fr','un faux témoignage menace le prochain','false testimony harms the neighbor']],
  },
  {
    text: `Both people in that dispute must stand before the LORD, with the priests and judges serving then. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, put the conflict in the open for judgment. {{ig}}.`,
    sw: [['pcm','Both people stand before priest judges','both people stand before priests and judges'],['yo','Àwọn méjèèjì dúró níwájú àlùfáà','both stand before the priests'],['de','Beide stehen vor Priestern und Richtern','both stand before priests and judges'],['he','Veamdu shnei haanashim asher lahem hariv','the two people in the dispute shall stand'],['ig','Ha abụọ guzo n’ihu ndị ikpe','both stand before the judges']],
  },
  {
    text: `The judges must dig into the case carefully. If the witness lied against a fellow Israelite, the lie comes to light—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, investigate before deciding. {{ha}}.`,
    sw: [['pcm','Judges check well catch false witness','judges examine carefully and expose false testimony'],['yo','Onídàájọ́ wádìí dáadáa kí wọ́n mọ irọ́','judges inquire carefully to discover the lie'],['de','Richter prüfen gründlich den falschen Zeugen','judges carefully examine the false witness'],['he','Vedarshu hashofetim heitev vehineh ed sheker','judges inquire thoroughly and find a false witness'],['ha','Alƙalai su bincika sosai','judges should investigate thoroughly']],
  },
  {
    text: `Do to the false witness what that person meant to do to the neighbor. {{he}}; {{pcm}}; {{yo}}; {{de}}. That is how the evil is removed from among you, for real. {{jam}}.`,
    sw: [['pcm','Do liar wetin e plan for neighbor','do to the liar what he planned for the neighbor'],['yo','Ṣe sí i bí ó ti fẹ́ ṣe sí arákùnrin','do to him as he wanted to do to his brother'],['de','Tu ihm an was er dem Bruder plante','do to him what he planned for the brother'],['he','Vaasitem lo kaasher zamam laasot leachiv','do to him as he plotted to do to his brother'],['jam','Take evil out from among unu','remove evil from among you']],
  },
  {
    text: `Everyone else will hear, fear, and stop doing that evil among you. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the warning should travel. {{es}}.`,
    sw: [['pcm','Others hear fear stop same evil','others hear, fear, and stop that evil'],['yo','Àwọn tó kù gbọ́ kí wọ́n bẹ̀rù','the rest hear and fear'],['de','Die Übrigen hören fürchten sich und hören auf','the rest hear, fear, and stop'],['he','Vehanisharim yishmeu veyirau velo yosifu','the rest hear, fear, and do it no more'],['es','los demás oirán y temerán','the others will hear and fear']],
  },
  {
    text: `Do not let pity change the measured judgment: life for life, eye for eye, tooth for tooth, hand for hand, foot for foot. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the response must match the harm. {{sw}}.`,
    sw: [['pcm','Life for life eye for eye','life for life, eye for eye'],['yo','Ẹ̀mí fún ẹ̀mí ojú fún ojú','life for life, eye for eye'],['de','Leben für Leben Auge für Auge','life for life, eye for eye'],['he','Nefesh benefesh ayin beayin shen beshen yad beyad regel beregel','life for life, eye for eye, tooth for tooth, hand for hand, foot for foot'],['sw','jicho kwa jicho jino kwa jino','eye for eye, tooth for tooth']],
  },
];

saveDeuteronomyDraft(19, rows);
