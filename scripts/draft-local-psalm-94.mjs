import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`God, {{pcm}}—vengeance belongs to you. {{yo}}; {{de}}. Lord, {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['show your face now','show yourself now'], ['ìgbẹ̀san jẹ́ tìrẹ nìkan','vengeance belongs to you alone'], ['Gott der Vergeltung erscheine','God of vengeance, appear'], ['El neqamot Adonai El neqamot hofia','God of vengeance, LORD, God of vengeance, shine forth'], [['fr','Dieu des vengeances parais','God of vengeance appear'], ['ig','Chineke ịbọ ọbọ pụta','God of vengeance appear'], ['ha','Allah mai ɗaukar fansa bayyana','God of vengeance appear'], ['jam','God fi justice show yuhself','God of justice, show yourself']]),
  row(`Earth's Judge, {{pcm}}; {{yo}}. {{de}}—{{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['rise up and act','rise up and act'], ['san ẹ̀san àwọn agbéraga','repay the proud'], ['Richter der Erde erhebe dich','Judge of earth, rise up'], ['hinnase shofet haarets hashev gemul al geim','rise, Judge of the earth; repay the proud'], [['fr','Juge de la terre lève toi','Judge of earth, rise'], ['ig','nye ndị nganga ụgwọ ha','repay the proud'], ['ha','ka rama wa masu girman kai','repay the arrogant'], ['jam','Pay back di proud dem','repay the proud']]),
  row(`Lord, {{pcm}}? {{yo}}—{{de}}? {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['how long dem win','how long do they win'], ['títí di ìgbà wo ni','until what time'], ['wie lange triumphieren die Frevler','how long do the wicked triumph'], ['ad matai reshaim Adonai ad matai reshaim yaalozu','how long, LORD, will the wicked rejoice'], [['fr','jusques à quand les méchants','how long will the wicked'], ['ig','ruo ole mgbe ka ndị ọjọọ','how long will the wicked'], ['ha','har yaushe azzalumai za su yi nasara','how long will the wicked prevail'], ['jam','How long wicked dem rejoice','how long the wicked rejoice']]),
  row(`How long {{pcm}}, {{yo}}? {{de}}—every worker of evil brags, {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['dem mouth dey boast','they keep boasting'], ['sọ ọ̀rọ̀ líle bẹ́ẹ̀','speak such hard things'], ['sie reden frech und prahlen','they speak insolently and boast'], ['yabiu yedaberu ataq yityameru kol poale aven','they pour out hard speech and all evildoers boast'], [['fr','ils profèrent des paroles dures','they utter harsh words'], ['ig','ha na-anya isi n’ihe ọjọọ','they boast in evil'], ['ha','suna faɗin kalmomi masu tsauri','they speak harsh words'], ['jam','Dem wicked mouth too loud','their wicked mouths boast loudly']]),
  row(`Lord, {{pcm}}—{{yo}}. {{de}}; {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['dem crush your people','they crush your people'], ['wọ́n ń pọ́n ogún rẹ lójú','they oppress your inheritance'], ['sie zermalmen dein Volk','they crush your people'], ['ammekha Adonai yedakeu venakhalatekha yeannu','LORD, they crush your people and oppress your inheritance'], [['fr','ils écrasent ton peuple','they crush your people'], ['ig','ha na-emegbu ihe nketa gị','they oppress your inheritance'], ['ha','suna murƙushe mutanenka','they crush your people'], ['jam','Dem hurt yuh own people','they hurt your own people']]),
  row(`They are murdering the most vulnerable: {{pcm}}, {{yo}}, and {{de}}—{{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['dem dey kill di widows','they kill widows'], ['wọ́n pa àjèjì run','they kill the stranger'], ['sie ermorden die Waisen','they murder the fatherless'], ['almanah veger yaharogu vitomim yeratsechu','they slay widow and stranger and murder the fatherless'], [['fr','ils tuent veuves et étrangers','they kill widows and strangers'], ['ig','ha na-egbu ụmụ mgbei','they kill orphans'], ['ha','suna kashe mata gwauraye','they kill widows'], ['jam','Dem murder di fatherless pickney','they murder fatherless children']]),
  row(`Yet {{pcm}}: “{{yo}}.” They claim {{de}}; {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['dem still dey say','they still say'], ['Olúwa ò ní rí i','the LORD will not see it'], ['Jakobs Gott merkt nichts','Jacob’s God notices nothing'], ['lo yireh Yah velo yavin Elohei Yaaqov','the LORD does not see and Jacob’s God does not understand'], [['fr','le Dieu de Jacob ne voit pas','Jacob’s God does not see'], ['ig','Chineke Jekọb agaghị ahụ ya','Jacob’s God will not see it'], ['ha','Allah na Yakubu ba zai lura ba','Jacob’s God will not notice'], ['jam','Dem say God nah see','they say God does not see']]),
  row(`You senseless ones, {{pcm}}! {{yo}}? Fools, {{de}}; {{he}}.`,
    ['make una wise up','you all should wise up'], ['ẹ yóò lóye nígbà wo','when will you understand'], ['ihr Toren werdet endlich klug','you fools, finally become wise'], ['binu boarim baam ukhesilim matai taskilu','understand, senseless people; fools, when will you become wise']),
  row(`The One who {{pcm}}—could he fail to hear? {{yo}}; {{de}}? {{he}}.`,
    ['put ear for head','put an ear on the head'], ['ẹni tó dá ojú','the one who formed the eye'], ['sollte er nicht sehen','would he not see'], ['hanotea ozen halo yishma im yotser ayin halo yabit','the one who planted the ear hears; the eye’s maker sees']),
  row(`The One who {{pcm}}—won't he correct? {{yo}}; {{de}}? {{he}}.`,
    ['dey discipline nations too','also disciplines the nations'], ['ẹni tó ń kọ́ ènìyàn','the one who teaches humanity'], ['sollte er nichts wissen','would he know nothing'], ['hayoser goyim halo yokhiach hamelamed adam daat','the one who disciplines nations corrects; the teacher of humanity knows']),
  row(`{{pcm}}: the Lord knows {{yo}}. {{de}}—{{he}}.`,
    ['No cap he knows','truly he knows'], ['èrò inú gbogbo ènìyàn','the thoughts of all people'], ['sie sind nur ein Hauch','they are only a breath'], ['Adonai yodea machshevot adam ki hemah havel','the LORD knows human thoughts are vanity']),
  row(`Blessed is the person you {{pcm}}, Lord, and {{yo}}. {{de}}—{{he}}.`,
    ['dey correct with care','correct with care'], ['fi òfin rẹ kọ́','teach with your law'], ['du weist ihn zurecht','you correct him'], ['ashrei hagever asher teyasrenu Yah umitoratekha telammedennu','blessed is the person you discipline, LORD, and teach from your law']),
  row(`You {{pcm}} through hard days, until {{yo}}. {{de}}—{{he}}.`,
    ['give am rest inside','give that person rest within'], ['a gbẹ́ kòtò fún ẹni búburú','a pit is dug for the wicked'], ['Ruhe an Tagen des Unheils','rest in days of trouble'], ['lehashqit lo mimei ra ad yikkareh larasha shachat','to give him rest in bad days until a pit is dug for the wicked']),
  row(`The Lord {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['no go cast dem away','will not cast them away'], ['kì yóò kọ ogún rẹ sílẹ̀','will not abandon his inheritance'], ['er verlässt sein Volk nicht','he does not forsake his people'], ['ki lo yittosh Adonai ammo venakhalato lo yaazov','the LORD will not cast off his people or forsake his inheritance']),
  row(`Justice {{pcm}} to righteousness; {{yo}} will follow. {{de}}—{{he}}.`,
    ['go come back again','will return again'], ['gbogbo àwọn olóòótọ́ ọkàn','all the upright in heart'], ['das Recht kehrt zur Gerechtigkeit','justice returns to righteousness'], ['ki ad tsedeq yashuv mishpat veacharav kol yishrei lev','judgment returns to righteousness and all upright hearts follow']),
  row(`Who {{pcm}} for me against evildoers? {{yo}}? {{de}}—{{he}}.`,
    ['go stand up strong','will stand up firmly'], ['ta ni yóò dúró fún mi','who will stand for me'], ['wer tritt gegen Übeltäter an','who confronts evildoers'], ['mi yaqum li im mereim mi yityatsev li im poale aven','who rises for me against evildoers and stands against workers of evil']),
  row(`If the Lord {{pcm}}, {{yo}}. {{de}}—{{he}}.`,
    ['no help me then','had not helped me then'], ['ọkàn mi ìbá ti wọ ìdákẹ́jẹ','my soul would have entered silence'], ['meine Seele wohnte schon im Schweigen','my soul would already dwell in silence'], ['lule Adonai ezratah li kimat shokhnah dumah nafshi','unless the LORD helped me, my soul would almost dwell in silence']),
  row(`I said, “{{pcm}}”; Lord, {{yo}}. {{de}}—{{he}}.`,
    ['my foot dey slip','my foot is slipping'], ['àánú rẹ gbé mi ró','your mercy held me up'], ['deine Gnade hielt mich fest','your grace held me fast'], ['im amarti matah ragli chasdekha Adonai yisadeni','when I said my foot slips, LORD, your mercy supported me']),
  row(`When worries {{pcm}} inside me, {{yo}}. {{de}}—{{he}}.`,
    ['dey plenty for mind','are numerous in my mind'], ['ìtùnú rẹ mú ayọ̀ bá ọkàn mi','your comfort delighted my soul'], ['dein Trost erfreut meine Seele','your comfort gladdens my soul'], ['berov sarappai beqirbi tanchumekha yeshaasheu nafshi','when anxious thoughts multiply within, your comforts delight my soul']),
  row(`Could a corrupt throne {{pcm}} with you, the kind that {{yo}}? {{de}}—{{he}}.`,
    ['ever join hands close','ever join hands closely'], ['fi òfin dá ìṣekúṣe sílẹ̀','uses law to establish harm'], ['es schafft Unheil per Gesetz','it makes trouble by law'], ['haychaverkha kisse havvot yotser amal alei choq','can a throne of wickedness ally with you, framing harm by law']),
  row(`They {{pcm}} against the righteous and {{yo}}. {{de}}—{{he}}.`,
    ['gather against their life','gather against that life'], ['dá ẹ̀jẹ̀ aláìṣẹ̀ lẹ́bi','condemn innocent blood'], ['sie verurteilen unschuldiges Blut','they condemn innocent blood'], ['yagodu al nefesh tsaddiq vedam naqi yarshiu','they gather against a righteous life and condemn innocent blood']),
  row(`But the Lord {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['dey shield me still','still shields me'], ['Ọlọ́run mi ni àpáta ibi ìsádi mi','my God is my rock of refuge'], ['mein Gott ist mein Zufluchtsfelsen','my God is my refuge rock'], ['vayehi Adonai li lemisgav velohei letsur machsi','the LORD became my fortress and my God the rock of my refuge']),
  row(`He {{pcm}} back on them; {{yo}}. {{de}}—the Lord our God will cut them off, {{he}}. {{es}}; {{sw}}.`,
    ['go turn their evil','will turn their evil'], ['yóò pa wọ́n run nínú ìwà búburú wọn','will destroy them in their own wickedness'], ['er bringt ihre Schuld zurück','he brings back their guilt'], ['vayashev aleihem et onam uvraaatam yatsmitem yatsmitem Adonai Eloheinu','he returns their guilt upon them and destroys them in their wickedness; the LORD our God destroys them'], [['es','su maldad vuelve sobre ellos','their evil returns on them'], ['sw','Bwana Mungu wetu atawaangamiza','the LORD our God will destroy them']]),
];

if (rows.length !== 23) throw new Error(`Psalm 94 draft incomplete: ${rows.length}/23 verses`);
writePsalmsDraft(94, rows, 'saved local Psalm 94 (23 verses)');



