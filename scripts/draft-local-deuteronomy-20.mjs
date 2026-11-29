import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `When battle puts more horses, chariots, and people in front of you than you have, do not panic. The LORD your God, who brought you out of Egypt, goes with you—{{he}}. {{pcm}}; {{yo}}; {{de}}. Stay strong; you are not alone. {{fr}}.`,
    sw: [['pcm','No fear plenty horse and chariot','do not fear many horses and chariots'],['yo','Má bẹ̀rù ẹṣin àti kẹ̀kẹ́ ogun púpọ̀','do not fear many horses and chariots'],['de','Fürchte die vielen Pferde und Wagen nicht','do not fear the many horses and chariots'],['he','Lo tira mehem ki Adonai Elohekha imakh','do not fear them, for the LORD your God is with you'],['fr','Dieu marche avec vous au combat','God goes with you into battle']],
  },
  {
    text: `As the people draw near the fight, the priest steps forward to speak to them. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, hear his words before the battle begins. {{ig}}.`,
    sw: [['pcm','Priest come forward talk to people','the priest comes forward to speak to the people'],['yo','Àlùfáà sún mọ́ àwọn ènìyàn kí ó sọ̀rọ̀','the priest approaches the people to speak'],['de','Der Priester tritt vor und spricht zum Volk','the priest comes forward and speaks to the people'],['he','Venigash hakohen vediber el haam','the priest shall approach and speak to the people'],['ig','Onye nchụàjà gwara ndị mmadụ okwu','the priest spoke to the people']],
  },
  {
    text: `He says, “Hear me, Israel. Today you face your enemies in battle. Do not let your hearts collapse; do not shake or be terrified.” {{he}}; {{pcm}}; {{yo}}; {{de}}. Stay strong, even with danger ahead. {{ha}}.`,
    sw: [['pcm','Israel hear no let heart fail','Israel, listen and do not lose heart'],['yo','Israẹli gbọ́ má jẹ́ kí ọkàn rẹ rọ','Israel, listen and do not lose heart'],['de','Hört Israel verliert heute nicht den Mut','listen Israel, do not lose courage today'],['he','Shema Yisrael atem kerevim hayom lamilchamah','hear, Israel, you approach battle today'],['ha','Kada ku ji tsoro','do not be afraid']],
  },
  {
    text: `“The LORD your God is the one walking with you. He fights for you against your enemies and saves you.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the promise of help comes from him. {{jam}}.`,
    sw: [['pcm','God go fight for una save una','God will fight for you and save you'],['yo','Olúwa yóò bá yín jà kí ó gbà yín','the LORD fights for you and saves you'],['de','Der HERR kämpft für euch und rettet','the LORD fights for you and saves you'],['he','Ki Adonai Eloheikhem haholekh imakhem','for the LORD your God goes with you'],['jam','God deh wid unu inna fight','God is with you in the battle']],
  },
  {
    text: `Then the officers ask: “Did someone build a new house and never dedicate it? Go home, so you do not die in battle and leave another to dedicate it.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, that man is sent back. {{fr}}.`,
    sw: [['pcm','New house never dedicate go home','if a new house is undedicated, go home'],['yo','Ilé tuntun tí a kò yà sí mímọ́ padà sílé','for an undedicated new house, return home'],['de','Neues Haus noch nicht eingeweiht geh heim','new house not yet dedicated, go home'],['he','Mi haish asher banah bayit chadash','who is the man who built a new house'],['fr','retourne consacrer ta maison neuve','return to dedicate your new house']],
  },
  {
    text: `“Did someone plant a vineyard but never enjoy its fruit? Let him go home, or someone else may eat it after he dies in battle.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, that new harvest matters. {{ig}}.`,
    sw: [['pcm','Plant vineyard never chop fruit go home','planted a vineyard but not eaten its fruit, go home'],['yo','Gbin ọgbà àjàrà tí kò tíì jẹ èso rẹ','planted a vineyard without yet eating its fruit'],['de','Weinberg gepflanzt noch keine Frucht gegessen','planted a vineyard without eating its fruit'],['he','Mi haish asher nata kerem','who is the man who planted a vineyard'],['ig','Laghachi rie mkpụrụ ubi vaịn gị','return and eat your vineyard’s fruit']],
  },
  {
    text: `“Did someone pledge to marry a woman but has not married her? Let him return home, so another does not take her if he falls in battle.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the betrothal is not forgotten. {{ha}}.`,
    sw: [['pcm','Promise wife never marry go home','betrothed but not married, go home'],['yo','Fẹ́ obìnrin tí kò tíì fẹ́ ẹ padà sílé','betrothed a woman but not married her, return home'],['de','Verlobt aber noch nicht verheiratet geh heim','betrothed but not yet married, go home'],['he','Mi haish asher eras ishah','who is the man who betrothed a woman'],['ha','Ya koma gida kafin ya mutu','he should go home before he dies']],
  },
  {
    text: `The officers ask again: “Who is afraid and fainthearted? Go home, so your fear does not drain your companions' courage too.” {{he}}; {{pcm}}; {{yo}}; {{de}}. Hold up, their hearts matter together. {{jam}}.`,
    sw: [['pcm','If fear catch you go home','if you are afraid, go home'],['yo','Bí o bá bẹ̀rù padà sílé','if you are afraid, return home'],['de','Wer Angst hat soll nach Hause gehen','whoever is afraid should go home'],['he','Mi haish hayare verakh halevav','who is the man who is afraid and fainthearted'],['jam','Fear can shake other people heart','fear can shake other people’s hearts']],
  },
  {
    text: `Once the officers finish speaking, appoint commanders to lead the people into battle. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the army moves under those leaders. {{fr}}.`,
    sw: [['pcm','After talk appoint captains lead army','after the speech, appoint captains to lead the army'],['yo','Yan olórí ogun lẹ́yìn ọ̀rọ̀ àwọn olórí','appoint army commanders after the officers speak'],['de','Setzt Heerführer nach der Ansprache ein','appoint army commanders after the address'],['he','Ufakdu sarei tzevaot berosh haam','appoint army commanders at the head of the people'],['fr','nommez des chefs pour guider armée','appoint leaders to guide the army']],
  },
  {
    text: `When you approach a city to fight it, first offer peace to that city. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, speak that offer before siege. {{ig}}.`,
    sw: [['pcm','Reach city offer peace before fight','approach the city and offer peace before fighting'],['yo','Sún mọ́ ìlú kí o kéde àlàáfíà','approach the city and proclaim peace'],['de','Biete der Stadt zuerst Frieden an','first offer the city peace'],['he','Ki tikrav el ir vekarata eleha leshalom','when you approach a city, call to it for peace'],['ig','Buru ụzọ kwusaa udo n’obodo','first proclaim peace to the city']],
  },
  {
    text: `If it answers with peace and opens its gates, the people there become forced laborers under you. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, that is the stated condition of surrender. {{ha}}.`,
    sw: [['pcm','City open for peace people serve','the city opens for peace and its people serve'],['yo','Bí ìlú bá ṣí ilẹ̀kùn àwọn ènìyàn sin','if the city opens its gates, the people serve'],['de','Öffnet die Stadt friedlich dienen ihre Bewohner','if the city opens peacefully, its people serve'],['he','Veim shalom taaneh lekha ufatchah lakh','if it answers you with peace and opens to you'],['ha','Mutanen birnin za su yi aiki','the city’s people will work']],
  },
  {
    text: `If the city rejects peace and fights you, lay siege to it. {{he}}; {{pcm}}; {{yo}}; {{de}}. Hold up, this is the path the law gives after the offer is refused. {{jam}}.`,
    sw: [['pcm','City refuse peace fight then besiege','if the city refuses peace and fights, besiege it'],['yo','Bí ìlú kọ̀ àlàáfíà dó ti i mọ́','if the city rejects peace, besiege it'],['de','Lehnt die Stadt Frieden ab belagere sie','if the city rejects peace, besiege it'],['he','Veim lo tashlim imakh veastah imakh milchamah','if it does not make peace with you but wages war'],['jam','If dem refuse peace lay siege','if they refuse peace, lay siege']],
  },
  {
    text: `When the LORD your God gives that city into your hands, the command is to kill every male there with the sword. {{he}}; {{pcm}}; {{yo}}; {{de}}. This is a severe war command, for real. {{fr}}.`,
    sw: [['pcm','God give city kill every male','when God gives the city, kill every male'],['yo','Nígbà tí Olúwa bá fi ìlú fún yín pa akọ','when the LORD gives the city, kill the males'],['de','Wenn Gott die Stadt gibt töte alle Männer','when God gives the city, kill all the men'],['he','Unetanah Adonai Elohekha beyadekha vehikita et kol zekhurah','the LORD your God gives it into your hand and you strike all its males'],['fr','la consigne de guerre est sévère','the war command is severe']],
  },
  {
    text: `The women, children, livestock, and everything else in the city become your spoil; you may use what the LORD your God gives you. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the text names who and what is taken. {{ig}}.`,
    sw: [['pcm','Take women children cattle and goods','take women, children, cattle, and goods'],['yo','Mú obìnrin ọmọ ẹran àti ohun ìní','take women, children, cattle, and goods'],['de','Nimm Frauen Kinder Vieh und Beute','take women, children, livestock, and spoil'],['he','Rak hanashim vehataf vehabehemah tikach lakh','but women, children, and livestock you take for yourself'],['ig','Were ụmụ nwanyị ụmụaka na anụ ụlọ','take women, children, and livestock']],
  },
  {
    text: `Apply that rule to the cities far away from you, outside the cities of the peoples named for this land. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, distance marks the distinction here. {{ha}}.`,
    sw: [['pcm','Do dis for cities far away','do this for faraway cities'],['yo','Ṣe bẹ́ẹ̀ sí àwọn ìlú jíjìn','do this to the distant cities'],['de','So handle bei weit entfernten Städten','act this way with distant cities'],['he','Ken taaseh lekhol hearim harechokot mimekha','do this to all cities far from you'],['ha','Hakan ga biranen da suke nesa','this applies to cities far away']],
  },
  {
    text: `But in the cities of the peoples whose land the LORD your God gives you as an inheritance, the command is harsher: leave nothing that breathes alive. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, do not blur the difference. {{jam}}.`,
    sw: [['pcm','For dis land no leave breath alive','for this land do not leave anything breathing alive'],['yo','Ní ilẹ̀ yìí má jẹ́ kí ẹni kan yè','in this land do not let anyone survive'],['de','In diesem Land lass nichts Lebendes übrig','in this land leave no living thing'],['he','Lo techayeh kol neshamah','do not keep any breathing thing alive'],['jam','Dis command harsher fi di land','this command is harsher for this land']],
  },
  {
    text: `Destroy the Hittites, Amorites, Canaanites, Perizzites, Hivites, and Jebusites completely, as the LORD your God commanded. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the list names six peoples. {{es}}.`,
    sw: [['pcm','Destroy six nations God command','destroy the six nations God commanded'],['yo','Pa àwọn orílẹ̀ èdè mẹ́fà run pátápátá','destroy the six nations completely'],['de','Vernichte diese sechs Völker vollständig','destroy these six peoples completely'],['he','Hacharem tacharimem hachiti vehaemori vehaknaani vehaperizi hachivi vehayevusi','utterly destroy the Hittite, Amorite, Canaanite, Perizzite, Hivite, and Jebusite'],['es','destruye por completo esos seis pueblos','destroy those six peoples completely']],
  },
  {
    text: `The stated reason: they must not teach you their detestable worship practices, leading you to sin against the LORD your God. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the warning is about imitation and sin. {{sw}}.`,
    sw: [['pcm','No let dem teach una bad worship','do not let them teach you detestable worship'],['yo','Má jẹ́ kí wọ́n kọ́ yín ìṣe ìríra','do not let them teach you detestable practices'],['de','Lass sie euch ihre Bräuche nicht lehren','do not let them teach you their customs'],['he','Lemaan asher lo yelamdu etkhem laasot','so that they do not teach you to do it'],['sw','msijifunze matendo yao mabaya','do not learn their evil practices']],
  },
  {
    text: `If a siege drags on, do not hack down the fruit trees with your ax. You eat from them, so leave them standing—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the food-bearing trees are not siege targets.`,
    sw: [['pcm','No cut fruit tree for long siege','do not cut fruit trees during a long siege'],['yo','Má gé igi èso nígbà ìdótì ogun','do not cut fruit trees during a siege'],['de','Fälle keine Obstbäume bei langer Belagerung','do not fell fruit trees during a long siege'],['he','Lo tashchit et etzah lindoch alav garzen','do not destroy its trees by swinging an ax against them']],
  },
  {
    text: `Trees you know do not grow food may be cut for siege works against the city fighting you, until it falls. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the permission has that limit.`,
    sw: [['pcm','Cut only trees wey no bear food','cut only trees that do not bear food'],['yo','Gé igi tí kò so èso fún ogun','cut nonfruit trees for war'],['de','Fälle nur Bäume ohne essbare Früchte','fell only trees without edible fruit'],['he','Rak etz asher teda ki lo etz maakhal','only a tree that you know is not a food tree']],
  },
];

saveDeuteronomyDraft(20, rows);
