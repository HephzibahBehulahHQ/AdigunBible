import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Whoever {{pcm}} with the Most High {{yo}} under the Almighty's shadow. {{de}}—{{he}}. {{fr}}.`,
    ['dey stay for secret place','dwells in the secret place'], ['yóò sinmi lábẹ́ òjìji rẹ̀','will rest beneath his shadow'], ['wohnt beim Höchsten verborgen','dwells hidden with the Most High'], ['yoshev beseter Elyon betzel Shaddai yitlonan','the one dwelling in the Most High’s secret place rests in Almighty’s shadow'], [['fr','à l’ombre du Tout-Puissant','in the Almighty’s shadow']]),
  row(`I'll say this of the Lord: {{pcm}} and fortress. {{yo}} in my God; {{de}}—{{he}}. {{fr}}.`,
    ['na my safe refuge','is my safe refuge'], ['èmi yóò gbẹ́kẹ̀ lé e','I will trust in him'], ['meine Burg und Zuflucht','my fortress and refuge'], ['omar laAdonai machsi umtzudati Elohai evtach bo','I say of the LORD my refuge and fortress, my God in whom I trust'], [['fr','mon refuge et ma forteresse','my refuge and fortress']]),
  row(`He {{pcm}} from the fowler's trap and {{yo}} from deadly pestilence. {{de}}—{{he}}. {{fr}}.`,
    ['go pull you free','will pull you free'], ['gbà ọ lọ́wọ́ àjàkálẹ̀ àrùn','save you from the pestilence'], ['aus der Vogelfalle retten','rescue from the fowler’s snare'], ['ki hu yatzilekha mipach yakush middever havvot','for he delivers you from the fowler’s snare and deadly pestilence'], [['fr','de la peste destructrice','from destructive pestilence']]),
  row(`His feathers {{pcm}} you; {{yo}}. {{de}}—his truth is shield and buckler, {{he}}. {{fr}}; {{es}}.`,
    ['go cover you well','will cover you securely'], ['wá ààbò lábẹ́ ìyẹ́ rẹ̀','find refuge beneath his wings'], ['seine Treue ist dein Schild','his faithfulness is your shield'], ['be-evrato yasech lakh vetachat kenafav techseh tzinnah vesochera amitto','with his feathers he covers you; under his wings take refuge; his truth is shield'], [['fr','sous ses ailes tu te réfugies','under his wings you find refuge'], ['es','su verdad es escudo','his truth is a shield']]),
  row(`Night terror? You {{pcm}}; day-flying arrows {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['no go fear am','will not fear it'], ['kì yóò dẹ́rù bà ọ','will not frighten you'], ['keine Angst vor Tagespfeilen','no fear of daytime arrows'], ['lo tira mipachad lailah mechetz yauf yomam','you will not fear night terror or an arrow flying by day'], [['ig','atụla egwu n’abalị','do not fear at night']]),
  row(`Neither {{pcm}} in darkness nor destruction {{yo}} at noon. {{de}}—{{he}}. {{ig}}.`,
    ['pestilence wey dey move','pestilence that moves'], ['ń pa ní ọ̀sán gangan','destroys at high noon'], ['Seuche schleicht durch Dunkelheit','pestilence stalks through darkness'], ['middever baofel yahalokh miketev yashud tzohorayim','pestilence walks in darkness and destruction wastes at noon'], [['ig','ọrịa na-eje n’ọchịchịrị','pestilence walks in darkness']]),
  row(`A thousand {{pcm}} by your side, ten thousand {{yo}}—yet it won't reach you. {{de}}; {{he}}. {{ig}}.`,
    ['go fall for your side','will fall beside you'], ['ní ọwọ́ ọ̀tún rẹ','at your right hand'], ['dir kommt es nicht nahe','it does not come near you'], ['yipol mitziddekha elef urevavah mimeenekha eleikha lo yigash','a thousand fall beside you and ten thousand at your right, yet it will not approach you'], [['ig','ọ gaghị abịaru gị nso','it will not come near you']]),
  row(`Your eyes {{pcm}} and see the wicked's reward; {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['go witness am clear','will witness it clearly'], ['ìdájọ́ àwọn búburú hàn','the wicked’s judgment is visible'], ['siehst die Vergeltung der Bösen','see the wicked’s recompense'], ['rak beeinekha tabbit veshillumat reshaim tireh','only with your eyes you behold and see the wicked’s reward'], [['ig','anya gị ga-ahụ ụgwọ ndị ajọ','your eyes will see the wicked’s recompense']]),
  row(`Because you {{pcm}} the Lord your dwelling—my refuge, the Most High—{{yo}}. {{de}}; {{he}}. {{ha}}.`,
    ['make am your home','made him your home'], ['gbé inú Olúwa gẹ́gẹ́ bí ààbò','dwell in the LORD as refuge'], ['den Höchsten zur Wohnung gemacht','made the Most High your dwelling'], ['ki atah Adonai machsi Elyon samta meonekha','because you made the LORD my refuge, the Most High your habitation'], [['ha','ka mai da Ubangiji mafaka','you made the LORD your refuge']]),
  row(`{{pcm}}; no plague {{yo}}. {{de}}—{{he}}. {{ha}}.`,
    ['No evil go land on you','no evil will befall you'], ['yóò sún mọ́ ilé rẹ','will approach your home'], ['kein Unheil trifft dich','no evil befalls you'], ['lo teuneh eleikha raah venega lo yikrav beaholekha','no evil befalls you and no plague approaches your dwelling'], [['ha','masifa ba za ta kusanto ba','no plague will come near']]),
  row(`He'll {{pcm}} to his angels about you; {{yo}} in every way. {{de}}—{{he}}. {{ha}}.`,
    ['He go command im angels','he will command his angels'], ['ṣọ́ ọ ní gbogbo ọ̀nà','guard you in all ways'], ['seine Engel behüten dich','his angels guard you'], ['ki malakhav yetzaveh lakh lishmorkha bechol derakhekha','for he commands his angels concerning you to guard all your ways'], [['ha','mala’iku za su kiyaye ka','angels will protect you']]),
  row(`{{pcm}}; {{yo}}. {{de}}—{{he}}. {{ha}}.`,
    ['Dem go carry you for dem hand','they will carry you in their hands'], ['ẹsẹ̀ rẹ kì yóò lu òkúta','your foot will not strike a stone'], ['tragen dich auf Händen','carry you on hands'], ['al kapayim yissaunekha pen tiggof baeven raglekha','on their hands they lift you so your foot does not strike a stone'], [['ha','za su ɗauke ka da hannuwa','they will carry you in their hands']]),
  row(`Lion and adder? {{pcm}}; young lion and dragon {{yo}}. {{de}}—{{he}}. {{jam}}; {{sw}}.`,
    ['You go tread dem down','you will tread them down'], ['tẹ̀ wọ́n mọ́lẹ̀ ní ẹsẹ̀','trample them beneath your feet'], ['Löwen und Schlangen zertreten','trample lions and serpents'], ['al shachal vafeten tidrokh tirmos kefir vetannin','you tread on lion and adder and trample young lion and dragon'], [['jam','Yuh step pon lion','you tread on the lion'], ['sw','utawakanyaga simba na nyoka','you trample the lion and snake']]),
  row(`God says, “Because {{pcm}} and knows my name, I {{yo}}. {{de}}—{{he}}.” {{jam}}.`,
    ['he don set im love on me','he has set his love on me'], ['èmi yóò gbà á là kí n gbé e ga','I will deliver him and lift him high'], ['ich bringe ihn in Sicherheit','I bring him to safety'], ['ki vi chashak vaafaltehu asagvehu ki yada shemi','because he loves me I deliver and exalt him, for he knows my name'], [['jam','Mi wi lift him high','I will lift him high']]),
  row(`“{{pcm}} and I will answer; {{yo}}. I'll deliver and honor him, {{de}}—{{he}}.” {{jam}}.`,
    ['He go call out to me','he will call out to me'], ['èmi yóò wà pẹ̀lú rẹ̀ ní ìpọ́njú','I will be with him in trouble'], ['ihn retten und ehren','save and honor him'], ['yikraeni ve-eenehu imo anochi vetzarah achaltzehu vaachabdehu','he calls on me and I answer; I am with him in trouble, deliver and honor him'], [['jam','Mi answer when him call','I answer when he calls']]),
  row(`“{{pcm}} with long life; I {{yo}}. {{de}}—{{he}}.” {{jam}}.`,
    ['I go satisfy him','I will satisfy him'], ['èmi yóò fi ìgbàlà mi hàn án','I will show him my salvation'], ['langes Leben schenke ich','I grant long life'], ['orekh yamim asbiehu vearehu bishuati','with long life I satisfy him and show him my salvation'], [['jam','Mi show him salvation','I show him salvation']]),
];

const voice = [
  `Make your home in the Most High's hidden place, {{pcm}}, {{de}}; his shadow is where you can rest, {{yo}}, {{fr}}. {{he}}.`,
  `Here's what I say about the LORD: he's my safe place and my stronghold, {{pcm}}, {{de}}, {{fr}}. My God—I'm trusting him with my life, {{yo}}; {{he}}.`,
  `He can pull you out of a hunter's trap, {{pcm}}, {{de}}. Even the deadly pestilence cannot hold you, {{yo}}, {{fr}}; {{he}}.`,
  `Picture his feathers over you and his wings around you, {{pcm}}, {{yo}}, {{fr}}. His faithfulness is your shield on every side, {{de}}, {{es}}; {{he}}.`,
  `When the night brings terror, you need not panic, {{pcm}}, {{ig}}. Daylight arrows do not have to own your fear either, {{yo}}, {{de}}; {{he}}.`,
  `Disease may move unseen in the dark, {{pcm}}, {{de}}, {{ig}}; destruction may tear through noon, {{yo}}. You do not have to live afraid, {{he}}.`,
  `A thousand fall beside you, {{pcm}}; ten thousand at your right hand, {{yo}}. Yet that disaster does not reach you, {{de}}, {{ig}}; {{he}}.`,
  `You'll see with your own eyes how the wicked are repaid, {{pcm}}, {{yo}}, {{de}}, {{ig}}; {{he}}.`,
  `You chose the LORD as your home, {{pcm}}, {{de}}, {{ha}}—the Most High, the very refuge I call mine, {{yo}}. {{he}}.`,
  `So evil will not overtake you, {{pcm}}, {{de}}. No plague will come close to your tent, {{yo}}, {{ha}}; {{he}}.`,
  `He gives his angels charge over you, {{pcm}}, {{de}}, {{ha}}. They guard you along every road you take, {{yo}}; {{he}}.`,
  `Their hands will lift you up, {{pcm}}, {{de}}, {{ha}}, so your foot does not smash against a stone, {{yo}}; {{he}}.`,
  `You'll walk over lion and adder, {{pcm}}, {{de}}, {{jam}}, {{sw}}. Young lion and dragon end up beneath your feet, {{yo}}; {{he}}.`,
  `Now God speaks: “He has set his love on me and knows my name, {{pcm}}. I will rescue him and lift him to safety, {{yo}}, {{de}}, {{jam}}; {{he}}.”`,
  `“When he calls, I will answer, {{pcm}}, {{jam}}. I will stay with him in trouble, {{yo}}; I will rescue him and give him honor, {{de}}; {{he}}.”`,
  `“I will fill his years with long life, {{pcm}}, {{de}}, and let him see my salvation, {{yo}}, {{jam}}; {{he}}.”`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 16) throw new Error(`Psalm 91 draft incomplete: ${rows.length}/16 verses`);
writePsalmsDraft(91, rows, 'saved local Psalm 91 (16 verses)');
