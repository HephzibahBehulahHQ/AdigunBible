import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `You all have the floor, so let's be real: {{pcm}}? Are your judgments actually straight, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{ha}}? {{he}}.`, sw: [
    ['pcm','una really dey speak right','do you truly speak what is right'], ['yo','ń dájọ́ pẹ̀lú òdodo','judge with uprightness'], ['de','redet ihr wirklich gerecht','do you truly speak justly'], ['he','haomnam elem tzedek tedaberun meisharim tishpetu','do you indeed speak righteousness and judge uprightly'], ['fr','jugez-vous avec droiture','do you judge uprightly'], ['ig','unu na-ekpe ikpe ziri ezi','do you judge rightly'], ['ha','kuna yin hukunci da adalci','do you judge with justice'],
  ] },
  { text: `No—the wrong starts in your hearts, {{pcm}}, {{ha}}. Your hands weigh out violence across the earth as though it were a fair measure, {{yo}}, {{de}}, {{fr}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','dey plan wicked things','plan wicked things'], ['yo','ń wọn ìwà ipá','weigh out violence'], ['de','eure Hände wiegen Gewalt ab','your hands measure out violence'], ['he','af balev olot tifalun baaretz chamas yedeikhem','indeed in the heart you work wickedness; on earth your hands weigh violence'], ['fr','vos mains pèsent la violence','your hands weigh violence'], ['ha','zukatanku suna aikata mugunta','your hearts work wickedness'], ['jam','Dem hand weigh out violence','their hands weigh out violence'],
  ] },
  { text: `The wicked have been off course from the womb, {{pcm}}. As soon as they speak, the lies start coming too, {{yo}}, {{de}}, {{ig}}, {{ha}}, {{es}}. {{he}}.`, sw: [
    ['pcm','don stray from birth','have strayed from birth'], ['yo','ń sọnù kúrò lójú ọ̀nà','go astray from the way'], ['de','sprechen schon früh Lügen','speak lies from early on'], ['he','zoru reshaim merachem tau mibeten doverei khazav','the wicked are estranged from the womb and go astray speaking lies'], ['ig','ha na-ekwu okwu ụgha','they speak lies'], ['ha','sun fara ɓata tun haihuwa','they stray from birth'], ['es','hablan mentiras desde el vientre','they speak lies from the womb'],
  ] },
  { text: `Their poison is serpent poison, {{pcm}}, {{jam}}. Like a deaf adder, they stop their own ears, {{yo}}, {{de}}, {{fr}}, {{ig}}. {{he}}.`, sw: [
    ['pcm','bad like snake poison','is like a serpent’s venom'], ['yo','ń di etí wọn','stop up their ears'], ['de','sind wie eine taube Schlange','are like a deaf snake'], ['he','chamat lamo kidmut chamat nachash kemo peten cheresh','their venom resembles serpent venom, like a deaf adder'], ['fr','ferment leurs oreilles','close their ears'], ['ig','ha mechiri ntị ha','they close their ears'], ['jam','Snake venom inna dem mouth','snake venom is in their mouth'],
  ] },
  { text: `A charmer can be as wise as anyone, {{pcm}}, but they still refuse that voice, {{yo}}, {{de}}, {{fr}}, {{ha}}, {{sw}}. {{he}}.`, sw: [
    ['pcm','fit charm with wisdom','can charm skillfully'], ['yo','kì í gbọ́ ohùn rẹ̀','will not hear his voice'], ['de','hören keinen weisen Beschwörer','do not hear any skilled charmer'], ['he','asher lo yishma lekol melachashim chover chavarim','which will not listen to the voice of charmers, however skillful'], ['fr','n’écoutent pas les charmeurs','do not listen to charmers'], ['ha','ba su jin muryar mai tsafi','they do not hear the charmer’s voice'], ['sw','hawasikilizi sauti ya mchawi','they do not hear the charmer’s voice'],
  ] },
  { text: `God, break the teeth right out of their mouths, {{pcm}}, {{ig}}, {{ha}}. LORD, shatter the great fangs of these young lions, {{yo}}, {{de}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','break dem teeth inside mouth','break their teeth in their mouths'], ['yo','fọ eyín àwọn kìnnìún ọ̀dọ́','break the teeth of young lions'], ['de','zerbrich die Zähne der Löwen','break the lions’ teeth'], ['he','Elohim haros shinneimo befimo maltet kefirim netotz Adonai','God break their teeth in their mouths; Lord break young lions’ fangs'], ['ig','gbajie ezé ha n’ọnụ ha','break their teeth in their mouths'], ['ha','ka karya haƙoransu','break their teeth'], ['jam','Break di young lion fang','break the young lion’s fang'],
  ] },
  { text: `{{pcm}}; let them run away like water that will not stay. When the bow is bent, {{yo}}, let his arrows be cut apart, {{de}}, {{fr}}, {{ha}}, {{es}}. {{he}}.`, sw: [
    ['pcm','make dem dissolve like water wey dey flow','melt away like running water'], ['yo','ń fa ọfà rẹ̀','draws his arrow'], ['de','wie zerbrochene Pfeile werden','become like broken arrows'], ['he','yimmasu khemo mayim yithaleku yidrok chitzav','let them melt like running water; when he bends his bow'], ['fr','qu’ils se dissipent comme l’eau','may they dissipate like water'], ['ha','su narke kamar ruwa','may they melt like water'], ['es','como flechas quebradas','like broken arrows'],
  ] },
  { text: `{{pcm}}. Like a child lost before birth, let them pass without ever seeing the sun, {{yo}}, {{de}}, {{ig}}, {{ha}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','make dem fade like snail wey dey melt','pass away like a melting snail'], ['yo','ọmọ tí a bí ṣáájú àkókò','a child born before its time'], ['de','die Sonne niemals sehen','never see the sun'], ['he','kemo shablul temas yahalo nefel eshet bal chazu shamesh','like a snail melting away, like a stillborn child that never saw the sun'], ['ig','ha agaghị ahụ anyanwụ','they will not see the sun'], ['ha','ba za su ga rana ba','they will not see the sun'], ['jam','Dem never see di sun','they never see the sun'],
  ] },
  { text: `Before the cooking pot {{pcm}}, God will sweep the wicked off like a whirlwind, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{sw}}. The judgment comes before the thorn fire can take hold, {{he}}.`, sw: [
    ['pcm','fit feel di thorn heat','can feel the thorn heat'], ['yo','yóò gbá wọn lọ bí ìjì','will sweep them away like a storm'], ['de','wie ein Wirbelwind fortgerissen','swept off like a whirlwind'], ['he','beterem yavinu siroteikhem atad kemo chai kemo charon','before your pots feel thorns, he sweeps them away, living and in wrath'], ['fr','avant que brûlent les épines','before the thorns burn'], ['ig','ifufe ga-eburu ha','the whirlwind will carry them away'], ['sw','upepo mkali utawachukua','a strong wind will carry them away'],
  ] },
  { text: `The righteous will see God's vengeance and rejoice, {{pcm}}, {{ig}}, {{ha}}, {{jam}}. Their feet will be washed in the wicked's blood, {{yo}}, {{de}}. {{he}}.`, sw: [
    ['pcm','go rejoice when dem see God judge','will rejoice on seeing judgment'], ['yo','yóò wẹ ẹsẹ̀ rẹ̀','will wash his feet'], ['de','im Blut der Gottlosen','in the blood of the wicked'], ['he','yismach tzaddik ki chazah nakam peamav yirchatz bedam harasha','the righteous rejoices seeing vengeance; he washes his feet in the wicked’s blood'], ['ig','onye ezi omume ga-aṅụrị ọṅụ','the righteous will rejoice'], ['ha','adali zai yi farin ciki','the righteous will rejoice'], ['jam','Di righteous see vengeance','the righteous sees vengeance'],
  ] },
  { text: `Then people {{pcm}}: the righteous do receive a reward, {{yo}}, {{fr}}, {{ha}}. God really does judge here on earth, {{de}}, {{es}}. {{he}}.`, sw: [
    ['pcm','go say for real','will say, truly'], ['yo','ní èrè ní tòótọ́','indeed has a reward'], ['de','Gott richtet auf der Erde','God judges on the earth'], ['he','akh peri latzaddik akh yesh Elohim shoftim baaretz','surely the righteous have reward; surely God judges in the earth'], ['fr','il y a récompense pour le juste','there is a reward for the righteous'], ['ha','akwai lada ga adali','there is a reward for the righteous'], ['es','Dios juzga en la tierra','God judges on earth'],
  ] },
];

if (rows.length !== 11) throw new Error(`Psalm 58 draft incomplete: ${rows.length}/11 verses`);
writePsalmsDraft(58, rows, 'saved local Psalm 58 (11 verses)');
