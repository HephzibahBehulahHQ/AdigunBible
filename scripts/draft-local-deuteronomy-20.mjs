import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `Even with {{pcm}} and {{yo}} facing you, {{he}}—he is the God {{de}}. Stay strong, you are not alone. {{fr}}.`,
    sw: [['pcm','dem horse plenty pass una','their horses outnumber yours'],['yo','kẹ̀kẹ́ ogun àti ènìyàn pọ̀','chariots and people are numerous'],['de','der euch aus Ägypten führte','who led you out of Egypt'],['he','Lo tira mehem ki Adonai Elohekha imakh','do not fear them, for the LORD your God is with you'],['fr','Dieu marche avec vous au combat','God goes with you into battle']],
  },
  {
    text: `{{pcm}}, {{he}} {{yo}} {{de}}. For real, the priest speaks before the fight begins. {{ig}}.`,
    sw: [['pcm','as dem near di battle','as they near the battle'],['yo','níwájú àwọn ọmọ Israẹli','before the people of Israel'],['de','mit ernsten Worten zu ihnen','with serious words to them'],['he','Venigash hakohen vediber el haam','the priest shall approach and speak to the people'],['ig','Onye nchụàjà gwara ndị mmadụ okwu','the priest spoke to the people']],
  },
  {
    text: `He says, “{{he}}; {{pcm}}, {{yo}}, {{de}}.” Stay strong: danger is real, but courage is commanded. {{ha}}.`,
    sw: [['pcm','make una heart no fail','do not let your hearts fail'],['yo','má ṣe bẹ̀rù ọ̀tá','do not fear the enemy'],['de','zittert nicht vor ihnen','do not tremble before them'],['he','Shema Yisrael atem kerevim hayom lamilchamah','hear, Israel, you approach battle today'],['ha','Kada ku ji tsoro','do not be afraid']],
  },
  {
    text: `“{{he}}; {{pcm}} {{de}} {{yo}},” the priest tells them. No cap, the LORD fights against your enemies and saves you. {{jam}}.`,
    sw: [['pcm','God go fight for una','God will fight for you'],['yo','kí ó gbà yín là','so that he saves you'],['de','gegen eure Feinde kämpfen','fight against your enemies'],['he','Ki Adonai Eloheikhem haholekh imakhem','for the LORD your God goes with you'],['jam','God deh wid unu inna fight','God is with you in the battle']],
  },
  {
    text: `The officers ask, “{{he}} {{pcm}}? {{yo}}, lest he die in battle {{de}}.” For real, that man goes home. {{fr}}.`,
    sw: [['pcm','wey never dedicate am yet','who has not dedicated it yet'],['yo','jẹ́ kí ó padà sílé','let him return home'],['de','und ein anderer es einweiht','and someone else dedicates it'],['he','Mi haish asher banah bayit chadash','who is the man who built a new house'],['fr','retourne consacrer ta maison neuve','return to dedicate your new house']],
  },
  {
    text: `“{{he}} {{pcm}}? {{yo}}, lest he die in battle and {{de}}.” No cap, that first harvest matters. {{ig}}.`,
    sw: [['pcm','but never chop di fruit','but has not eaten the fruit'],['yo','jẹ́ kí ó padà sílé','let him return home'],['de','ein anderer die Frucht isst','someone else eats the fruit'],['he','Mi haish asher nata kerem','who is the man who planted a vineyard'],['ig','Laghachi rie mkpụrụ ubi vaịn gị','return and eat your vineyard’s fruit']],
  },
  {
    text: `“{{he}} {{pcm}}? {{yo}}, lest he fall in battle and {{de}}.” For real, the betrothal is remembered. {{ha}}.`,
    sw: [['pcm','but never marry am yet','but has not married her yet'],['yo','jẹ́ kí ó padà sílé','let him return home'],['de','ein anderer sie heiratet','someone else marries her'],['he','Mi haish asher eras ishah','who is the man who betrothed a woman'],['ha','Ya koma gida kafin ya mutu','he should go home before he dies']],
  },
  {
    text: `The officers ask, “{{he}}?” {{pcm}} {{yo}} {{de}}. Hold up, fear can melt a companion's heart too. {{jam}}.`,
    sw: [['pcm','make e go back home','let him go back home'],['yo','kí ó má bà ọkàn wọn jẹ́','so he does not weaken their hearts'],['de','damit Brüder nicht entmutigt werden','so brothers are not discouraged'],['he','Mi haish hayare verakh halevav','who is the man who is afraid and fainthearted'],['jam','Fear can shake other people heart','fear can shake other people’s hearts']],
  },
  {
    text: `{{pcm}}, {{he}}—{{yo}} {{de}}. For real, the army moves under those leaders. {{fr}}.`,
    sw: [['pcm','after officers don finish talk','after the officers finish speaking'],['yo','yan olórí ogun fún wọn','appoint army commanders for them'],['de','an die Spitze des Heeres','at the head of the army'],['he','Ufakdu sarei tzevaot berosh haam','appoint army commanders at the head of the people'],['fr','nommez des chefs pour guider armée','appoint leaders to guide the army']],
  },
  {
    text: `{{he}} {{pcm}}, {{yo}} {{de}}. No cap, offer peace before the fight or siege begins. {{ig}}.`,
    sw: [['pcm','before fight start at all','before any fighting begins'],['yo','kéde àlàáfíà sí ìlú náà','proclaim peace to that city'],['de','als erstes Angebot dort','as the first offer there'],['he','Ki tikrav el ir vekarata eleha leshalom','when you approach a city, call to it for peace'],['ig','Buru ụzọ kwusaa udo n’obodo','first proclaim peace to the city']],
  },
  {
    text: `{{he}}, {{pcm}}—{{yo}} {{de}}. For real, surrender here means forced labor for that city's people. {{ha}}.`,
    sw: [['pcm','all di people go work for una','all the people will work for you'],['yo','wọ́n yóò ṣiṣẹ́ lábẹ́ yín','they will work under you'],['de','als verpflichtete Arbeitskräfte dienen','serve as obligated laborers'],['he','Veim shalom taaneh lekha ufatchah lakh','if it answers you with peace and opens to you'],['ha','Mutanen birnin za su yi aiki','the city’s people will work']],
  },
  {
    text: `{{he}}, {{pcm}}—{{yo}} {{de}}. Hold up, siege follows the refused peace offer. {{jam}}.`,
    sw: [['pcm','then make una surround am','then surround the city'],['yo','kí ẹ dó ti i mọ́','so that you besiege it'],['de','mit einer Belagerung antworten','respond with a siege'],['he','Veim lo tashlim imakh veastah imakh milchamah','if it does not make peace with you but wages war'],['jam','If dem refuse peace lay siege','if they refuse peace, lay siege']],
  },
  {
    text: `{{he}}, {{pcm}} {{de}}—{{yo}}. Seriously, the command to kill every male in the captured city is severe. {{fr}}.`,
    sw: [['pcm','strike every male with sword','strike every male with the sword'],['yo','pa gbogbo akọ nínú ìlú','kill all males in the city'],['de','mit der Schärfe des Schwertes','with the edge of the sword'],['he','Unetanah Adonai Elohekha beyadekha','the LORD your God gives it into your hand'],['fr','la consigne de guerre est sévère','the war command is severe']],
  },
  {
    text: `{{he}} {{pcm}}; {{yo}} {{de}}. For real, the command includes women, children, livestock, and other spoil from the city the LORD gives. {{ig}}.`,
    sw: [['pcm','take everytin else for spoil','take everything else as spoil'],['yo','gẹ́gẹ́ bí ohun tí Olúwa fún','as what the LORD gave'],['de','und nutzt die Beute','and use the spoil'],['he','Rak hanashim vehataf vehabehemah tikach lakh','but women, children, and livestock you take for yourself'],['ig','Were ụmụ nwanyị ụmụaka na anụ ụlọ','take women, children, and livestock']],
  },
  {
    text: `{{he}} {{pcm}}, {{yo}} {{de}}. For real, this rule applies to distant cities, outside the peoples of your inherited land. {{ha}}.`,
    sw: [['pcm','wey far from una land','which are far from your land'],['yo','kì í ṣe ìlú àwọn ènìyàn wọ̀nyí','not the cities of these peoples'],['de','im Land eures Erbes','in the land of your inheritance'],['he','Ken taaseh lekhol hearim harechokot mimekha','do this to all cities far from you'],['ha','Hakan ga biranen da suke nesa','this applies to cities far away']],
  },
  {
    text: `But {{pcm}} {{yo}}, {{he}}—{{de}}. Seriously, the command for those inherited cities is harsher. {{jam}}.`,
    sw: [['pcm','for cities God give una','for cities God gives you'],['yo','ní ilẹ̀ yín gẹ́gẹ́ bí ogún','in your land as an inheritance'],['de','kein lebendes Wesen verschonen','spare no living being'],['he','Lo techayeh kol neshamah','do not keep any breathing thing alive'],['jam','Dis command harsher fi di land','this command is harsher for this land']],
  },
  {
    text: `{{he}}—{{pcm}}—{{yo}} {{de}}. Seriously, the LORD names Hittites, Amorites, Canaanites, Perizzites, Hivites, and Jebusites for complete destruction. {{es}}.`,
    sw: [['pcm','God command make una destroy dem','God commands you to destroy them'],['yo','pátápátá láìfi ẹnikẹ́ni sílẹ̀','completely without leaving anyone'],['de','die sechs genannten Völker','the six named peoples'],['he','Hacharem tacharimem hachiti vehaemori vehaknaani vehaperizi hachivi vehayevusi','utterly destroy the Hittite, Amorite, Canaanite, Perizzite, Hivite, and Jebusite'],['es','destruye por completo esos seis pueblos','destroy those six peoples completely']],
  },
  {
    text: `{{he}} {{pcm}} {{de}}, {{yo}}. For real, the stated reason is to prevent their worship practices from leading Israel into sin against the LORD. {{sw}}.`,
    sw: [['pcm','dem bad worship wey God hate','their detestable worship practices'],['yo','kí ẹ má ṣẹ̀ sí Olúwa','so that you do not sin against the LORD'],['de','durch ihre abscheulichen Bräuche','through their detestable customs'],['he','Lemaan asher lo yelamdu etkhem laasot','so that they do not teach you to do it'],['sw','msijifunze matendo yao mabaya','do not learn their evil practices']],
  },
  {
    text: `{{pcm}}, {{he}} with an ax—{{yo}} {{de}}. No cap, fruit trees you can eat from are not siege targets.`,
    sw: [['pcm','even if siege long well well','even if the siege lasts a long time'],['yo','má gé igi èso','do not cut fruit trees'],['de','von denen ihr essen könnt','from which you can eat'],['he','Lo tashchit et etzah lindoch alav garzen','do not destroy its trees by swinging an ax against them']],
  },
  {
    text: `{{he}} {{pcm}} {{yo}} {{de}}. For real, only nonfruit trees may be cut for siege works against the city until it falls.`,
    sw: [['pcm','fit cut dem for siege','may cut them for a siege'],['yo','kí ẹ fi kọ odi ogun','to build siege works'],['de','bis die Stadt fällt','until the city falls'],['he','Rak etz asher teda ki lo etz maakhal','only a tree that you know is not a food tree']],
  },
];

saveDeuteronomyDraft(20, rows);
