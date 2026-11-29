import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Lord God who saves me, {{pcm}} before you day and night. {{yo}}; {{de}}—{{he}}. {{fr}}.`,
    ['I dey cry nonstop','I cry without stopping'], ['ní ọ̀sán àti ní òru','by day and by night'], ['ich rufe Tag und Nacht','I cry day and night'], ['Adonai Elohei yeshuati yom tzaakti valailah negdekha','LORD God of my salvation, I cry day and night before you'], [['fr','je crie jour et nuit','I cry day and night']]),
  row(`Please let {{pcm}} reach you; {{yo}}. {{de}}—{{he}}. {{fr}}; I'm still calling.`,
    ['my prayer come before you','my prayer come before you'], ['tẹ etí rẹ sí igbe mi','incline your ear to my cry'], ['höre meinen Hilferuf jetzt','hear my plea now'], ['tavo lefaneikha tefilati hateh oznekha lerinati','let my prayer come before you; incline your ear to my cry'], [['fr','écoute mon cri','hear my cry']]),
  row(`My soul {{pcm}}; my life {{yo}}. {{de}}—the grave feels close, {{he}}. {{fr}}.`,
    ['dey full of trouble','is full of trouble'], ['sún mọ́ ibojì gan','draws very near the grave'], ['mein Leben naht dem Grab','my life nears the grave'], ['ki saveah veraot nafshi vechayai lisheol higi-u','for my soul is full of trouble and my life approaches Sheol'], [['fr','ma vie approche du tombeau','my life nears the grave']]),
  row(`{{pcm}}—among those going down to the pit. I {{yo}}; {{de}}—{{he}}. {{fr}}.`,
    ['Dem count me with dem','they count me among them'], ['dà bí ẹni tí kò ní agbára','am like one without strength'], ['bin wie ein Kraftloser','am like a powerless person'], ['nechshavti im yordei vor hayiti kegever ein eyal','I am counted among those going to the pit; I am like a man without strength'], [['fr','je suis sans force','I have no strength']]),
  row(`I feel {{pcm}} among the dead, like the slain in graves—{{yo}}. {{de}}; {{he}}—cut off from your hand. {{ig}}.`,
    ['free like forgotten dead','free among the forgotten dead'], ['tí ìwọ kò rántí mọ́','whom you no longer remember'], ['von deiner Hand abgeschnitten','cut off from your hand'], ['bametim chofshi kemo chalalim shochevei kever asher lo zechartam od','free among the dead, like slain in graves whom you remember no more'], [['ig','ebipụrụ ha n’aka gị','they are cut off from your hand']]),
  row(`You {{pcm}} in the deepest pit; {{yo}}. {{de}}—down in the deeps, {{he}}. {{ig}}.`,
    ['don put me down low','put me down low'], ['ní inú òkùnkùn jíjìn','in deep darkness'], ['in die tiefste Grube gelegt','placed in the deepest pit'], ['shatani bevor tachtiyot bemachshakim bimtztolot','you put me in the lowest pit, in darkness and deep places'], [['ig','n’ime ọchịchịrị miri emi','in deep darkness']]),
  row(`Your wrath {{pcm}} on me; {{yo}}. {{de}}—all your waves keep hitting, {{he}}. Selah. {{ig}}.`,
    ['dey press me hard','presses hard on me'], ['gbogbo ìgbì rẹ ń pa mí','all your waves afflict me'], ['deine Wellen treffen mich','your waves strike me'], ['alai samchah chamatekha vechol mishbareikha inita','your wrath lies hard upon me and all your waves afflict me'], [['ig','ebili mmiri gị na-akụ m','your waves strike me']]),
  row(`{{pcm}}; {{yo}} to them. {{de}}—can't get out, {{he}}. {{ig}}.`,
    ['don send my friends far','sent my friends far away'], ['di ohun ìríra sí wọn','became an abomination to them'], ['ich bin eingesperrt ohne Ausgang','I am shut in without a way out'], ['hirchakta meyudai mimeni shatani toavot lamo kalu velo etze','you put acquaintances far from me and made me abominable to them; I am shut in and cannot leave'], [['ig','akpọchiri m enweghị ụzọ ọpụpụ','I am shut in with no exit']]),
  row(`My eyes {{pcm}} from affliction. Lord, {{yo}} daily, hands stretched toward you—{{de}}, {{he}}. {{ha}}.`,
    ['dey tire from crying','grow weary from weeping'], ['ń ké pè ọ lójoojúmọ́','call on you every day'], ['strecke meine Hände zu dir','stretch my hands to you'], ['eini daavah minni oni keratikha Adonai bechol yom','my eye wastes from affliction; I call on you LORD every day'], [['ha','ina miƙa hannuwana gare ka','I stretch my hands to you']]),
  row(`Will you {{pcm}}? {{yo}} to praise you? {{de}}; {{he}}. Selah. {{ha}}.`,
    ['show wonders to dead ones','show wonders to the dead'], ['ṣé òkú yóò dìde tún','will the dead rise again'], ['die Toten dich loben','the dead praise you'], ['halametim taaseh pele im refaim yakumu yodukha','will you work wonders for the dead, or will the dead rise to praise you'], [['ha','matattu za su yabe ka','the dead will praise you']]),
  row(`Can your lovingkindness {{pcm}} in the grave, or your faithfulness {{yo}}? {{de}}; {{he}}. {{ha}}.`,
    ['get announced inside grave','be declared in the grave'], ['ní ibi ìparun náà','in the place of destruction'], ['deine Treue im Abgrund verkünden','declare your faithfulness in the abyss'], ['haysupar bakever chasdekha emunatekha baavadon','is your mercy declared in the grave, your faithfulness in destruction'], [['ha','amincinka cikin hallaka','your faithfulness in destruction']]),
  row(`Will your wonders {{pcm}} in darkness, your righteousness {{yo}}? {{de}}—{{he}}. {{ha}}.`,
    ['be known for darkness','be known in darkness'], ['ní ilẹ̀ ìgbàgbé yẹn','in that land of forgetfulness'], ['Gerechtigkeit im Land des Vergessens','righteousness in the land of forgetfulness'], ['hayivada bachoshekh pil-ekha vetzidkatekha beeretz neshiyah','are your wonders known in darkness and your righteousness in the land of forgetfulness'], [['ha','adalci a ƙasar mantuwa','righteousness in the land of forgetfulness']]),
  row(`But Lord, {{pcm}}; at morning {{yo}} before you. {{de}}—{{he}}. {{jam}}.`,
    ['I dey cry call you','I cry out to you'], ['àdúrà mi ń dé sí ọ','my prayer comes to you'], ['mein Gebet erreicht dich früh','my prayer reaches you early'], ['vaani eileikha Adonai shivvati uvaboker tefilati tekadmekha','but I cry to you LORD; in the morning my prayer comes before you'], [['jam','Mi prayer reach yuh morning','my prayer reaches you in the morning']]),
  row(`Lord, {{pcm}}? Why {{yo}}? {{de}}—{{he}}. {{jam}}.`,
    ['Why you dey cast my soul off','why do you cast off my soul'], ['fi ojú rẹ pamọ́ fún mi','hide your face from me'], ['verbirgst du dein Gesicht vor mir','do you hide your face from me'], ['lamah Adonai tiznach nafshi tastir paneikha mimeni','why LORD do you cast off my soul and hide your face from me'], [['jam','Why yuh hide yuh face','why do you hide your face']]),
  row(`From youth, {{pcm}}, near death; under your terrors {{yo}}. {{de}}—{{he}}. {{jam}}.`,
    ['I don suffer long long','I have suffered for a very long time'], ['ọkàn mi ti dàrú','my mind is distraught'], ['seit Jugend dem Tod nah','near death since youth'], ['ani ani vegovea minoar nasati emeikha afunah','I am afflicted and near death from youth; suffering your terrors I am overwhelmed'], [['jam','Terror leave mi distracted','terror leaves me distraught']]),
  row(`Your fierce wrath {{pcm}}; {{yo}}. {{de}}—{{he}}. {{jam}}.`,
    ['don sweep over me','has swept over me'], ['ìbẹ̀rù rẹ ti pa mí run','your terrors have destroyed me'], ['deine Schrecken haben mich vernichtet','your terrors have destroyed me'], ['alai avru charoneikha biuteikha tzimtutuni','your fierce anger passed over me and your terrors cut me off'], [['jam','Yuh terror cut mi off','your terrors cut me off']]),
  row(`Every day they {{pcm}} like water; {{yo}} all together. {{de}}—{{he}}. {{es}}.`,
    ['dey surround me fully','surround me completely'], ['yí mi ká ní gbogbo ọjọ́','circle me every day'], ['umringen mich wie Wasser','surround me like water'], ['sabbuni chamayim kol hayom hikkifu alai yachad','they surround me like water all day and encompass me together'], [['es','me rodean como agua','they surround me like water']]),
  row(`{{pcm}}—lover and friend far off; {{yo}}. {{de}}—{{he}}. {{sw}}.`,
    ['You don carry loved ones away','you have taken loved ones away'], ['àwọn mọ̀lẹ́bí mi wà nínú òkùnkùn','my acquaintances are in darkness'], ['Freunde sind fern von mir','friends are far from me'], ['hirchakta mimeni ohev vare-a meyudai machshakh','you put lover and friend far from me; my acquaintances are darkness'], [['sw','rafiki zangu wako gizani','my friends are in darkness']]),
];

if (rows.length !== 18) throw new Error(`Psalm 88 draft incomplete: ${rows.length}/18 verses`);
writePsalmsDraft(88, rows, 'saved local Psalm 88 (18 verses)');
