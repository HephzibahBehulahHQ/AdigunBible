import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `You rulers, {{pcm}}? Do you {{yo}} among people? {{de}}; {{he}}—let's be real about what justice sounds like. {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm','una really dey speak right','do you truly speak what is right'], ['yo','ń dájọ́ pẹ̀lú òdodo','judge with uprightness'], ['de','redet ihr wirklich gerecht','do you truly speak justly'], ['he','haomnam elem tzedek tedaberun meisharim tishpetu','do you indeed speak righteousness and judge uprightly'], ['fr','jugez-vous avec droiture','do you judge uprightly'], ['ig','unu na-ekpe ikpe ziri ezi','do you judge rightly'], ['ha','kuna yin hukunci da adalci','do you judge with justice'],
  ] },
  { text: `No—your hearts {{pcm}}; your hands {{yo}} across the earth. {{de}}; {{he}}—the violence is deliberate. {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','dey plan wicked things','plan wicked things'], ['yo','ń wọn ìwà ipá','weigh out violence'], ['de','eure Hände wiegen Gewalt ab','your hands measure out violence'], ['he','af balev olot tifalun baaretz chamas yedeikhem','indeed in the heart you work wickedness; on earth your hands weigh violence'], ['fr','vos mains pèsent la violence','your hands weigh violence'], ['ha','zukatanku suna aikata mugunta','your hearts work wickedness'], ['jam','Dem hand weigh out violence','their hands weigh out violence'],
  ] },
  { text: `The wicked {{pcm}} from the womb; as soon as they're born, {{yo}}. {{de}}—their mouths speak lies, {{he}}. {{ig}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','don stray from birth','have strayed from birth'], ['yo','ń sọnù kúrò lójú ọ̀nà','go astray from the way'], ['de','sprechen schon früh Lügen','speak lies from early on'], ['he','zoru reshaim merachem tau mibeten doverei khazav','the wicked are estranged from the womb and go astray speaking lies'], ['ig','ha na-ekwu okwu ụgha','they speak lies'], ['ha','sun fara ɓata tun haihuwa','they stray from birth'], ['es','hablan mentiras desde el vientre','they speak lies from the womb'],
  ] },
  { text: `Their venom {{pcm}}; like a deaf cobra they {{yo}}. {{de}}—ears shut tight, {{he}}. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','bad like snake poison','is like a serpent’s venom'], ['yo','ń di etí wọn','stop up their ears'], ['de','sind wie eine taube Schlange','are like a deaf snake'], ['he','chamat lamo kidmut chamat nachash kemo peten cheresh','their venom resembles serpent venom, like a deaf adder'], ['fr','ferment leurs oreilles','close their ears'], ['ig','ha mechiri ntị ha','they close their ears'], ['jam','Snake venom inna dem mouth','snake venom is in their mouth'],
  ] },
  { text: `Even the skilled charmer {{pcm}}—they {{yo}}. {{de}}; {{he}}. No voice gets through those ears. {{fr}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','fit charm with wisdom','can charm skillfully'], ['yo','kì í gbọ́ ohùn rẹ̀','will not hear his voice'], ['de','hören keinen weisen Beschwörer','do not hear any skilled charmer'], ['he','asher lo yishma lekol melachashim chover chavarim','which will not listen to the voice of charmers, however skillful'], ['fr','n’écoutent pas les charmeurs','do not listen to charmers'], ['ha','ba su jin muryar mai tsafi','they do not hear the charmer’s voice'], ['sw','hawasikilizi sauti ya mchawi','they do not hear the charmer’s voice'],
  ] },
  { text: `God, {{pcm}} in their mouths; Lord, {{yo}}. {{de}}—break the young lions' fangs, {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','break dem teeth inside mouth','break their teeth in their mouths'], ['yo','fọ eyín àwọn kìnnìún ọ̀dọ́','break the teeth of young lions'], ['de','zerbrich die Zähne der Löwen','break the lions’ teeth'], ['he','Elohim haros shinneimo befimo maltet kefirim netotz Adonai','God break their teeth in their mouths; Lord break young lions’ fangs'], ['ig','gbajie ezé ha n’ọnụ ha','break their teeth in their mouths'], ['ha','ka karya haƙoransu','break their teeth'], ['jam','Break di young lion fang','break the young lion’s fang'],
  ] },
  { text: `Let them {{pcm}} like water running off; when the bow {{yo}}, let its arrows {{de}}. {{he}}—take the force out of the shot. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','melt away like flowing water','melt away like running water'], ['yo','ń fa ọfà rẹ̀','draws his arrow'], ['de','wie zerbrochene Pfeile werden','become like broken arrows'], ['he','yimmasu khemo mayim yithaleku yidrok chitzav','let them melt like running water; when he bends his bow'], ['fr','qu’ils se dissipent comme l’eau','may they dissipate like water'], ['ha','su narke kamar ruwa','may they melt like water'], ['es','como flechas quebradas','like broken arrows'],
  ] },
  { text: `Let them {{pcm}} like a snail melting away; like {{yo}}, never seeing the sun. {{de}}; {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','pass away like melting snail','pass away like a melting snail'], ['yo','ọmọ tí a bí ṣáájú àkókò','a child born before its time'], ['de','die Sonne niemals sehen','never see the sun'], ['he','kemo shablul temas yahalo nefel eshet bal chazu shamesh','like a snail melting away, like a stillborn child that never saw the sun'], ['ig','ha agaghị ahụ anyanwụ','they will not see the sun'], ['ha','ba za su ga rana ba','they will not see the sun'], ['jam','Dem never see di sun','they never see the sun'],
  ] },
  { text: `Before your pots {{pcm}} the thorn fire, God {{yo}}. {{de}}—a whirlwind sweeps them away, living or in wrath, {{he}}. {{fr}}; {{ig}}; {{sw}}.`, sw: [
    ['pcm','fit feel di thorn heat','can feel the thorn heat'], ['yo','yóò gbá wọn lọ bí ìjì','will sweep them away like a storm'], ['de','wie ein Wirbelwind fortgerissen','swept off like a whirlwind'], ['he','beterem yavinu siroteikhem atad kemo chai kemo charon','before your pots feel thorns, he sweeps them away, living and in wrath'], ['fr','avant que brûlent les épines','before the thorns burn'], ['ig','ifufe ga-eburu ha','the whirlwind will carry them away'], ['sw','upepo mkali utawachukua','a strong wind will carry them away'],
  ] },
  { text: `The righteous {{pcm}} when vengeance comes into view; {{yo}} in the wicked's blood. {{de}}; {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','go rejoice seeing judgment','will rejoice on seeing judgment'], ['yo','yóò wẹ ẹsẹ̀ rẹ̀','will wash his feet'], ['de','im Blut der Gottlosen','in the blood of the wicked'], ['he','yismach tzaddik ki chazah nakam peamav yirchatz bedam harasha','the righteous rejoices seeing vengeance; he washes his feet in the wicked’s blood'], ['ig','onye ezi omume ga-aṅụrị ọṅụ','the righteous will rejoice'], ['ha','adali zai yi farin ciki','the righteous will rejoice'], ['jam','Di righteous see vengeance','the righteous sees vengeance'],
  ] },
  { text: `Then people {{pcm}}: the righteous {{yo}}, and {{de}}. {{he}}—yes, God judges on earth. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','go say for real','will say, truly'], ['yo','ní èrè ní tòótọ́','indeed has a reward'], ['de','Gott richtet auf der Erde','God judges on the earth'], ['he','akh peri latzaddik akh yesh Elohim shoftim baaretz','surely the righteous have reward; surely God judges in the earth'], ['fr','il y a récompense pour le juste','there is a reward for the righteous'], ['ha','akwai lada ga adali','there is a reward for the righteous'], ['es','Dios juzga en la tierra','God judges on earth'],
  ] },
];

if (rows.length !== 11) throw new Error(`Psalm 58 draft incomplete: ${rows.length}/11 verses`);
writePsalmsDraft(58, rows, 'saved local Psalm 58 (11 verses)');
