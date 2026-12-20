import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`It's good to {{pcm}} to the Lord and {{yo}} to your name, Most High. {{de}}—{{he}}. {{fr}}.`,
    ['we dey give God thanks','we give God thanks'], ['kọrin ìyìn sí orúkọ rẹ','sing praise to your name'], ['dem Höchsten Lob singen','sing praise to the Most High'], ['tov lehodot laAdonai ulezamer leshimkha Elyon','it is good to thank the LORD and sing praise to your name, Most High'], [['fr','rendre grâce au Très-Haut','give thanks to the Most High']]),
  row(`Morning, we {{pcm}} your mercy; every night, {{yo}}. {{de}}—{{he}}. {{fr}}.`,
    ['dey tell yuh kindness','declare your kindness'], ['kéde ìṣòtítọ́ rẹ ní òru','declare your faithfulness at night'], ['morgens deine Güte verkünden','proclaim your goodness in morning'], ['lehagid baboker chasdekha veemunatekha baleilot','declare your mercy in morning and your faithfulness every night'], [['fr','ta fidélité chaque nuit','your faithfulness each night']]),
  row(`Let the ten-string instrument {{pcm}}; {{yo}} and harp join with solemn sound. {{de}}—{{he}}. {{fr}}; {{es}}.`,
    ['join di praise song','join the praise song'], ['psálítérì àti dùùrù dún','psaltery and harp sound'], ['mit einem feierlichen Harfenklang','with a solemn harp sound'], ['alei asor vaalei navel alei higgayon bekhinor','on ten-string instrument, psaltery, and harp with a solemn sound'], [['fr','la harpe au son solennel','the harp with solemn sound'], ['es','instrumento de diez cuerdas','ten-string instrument']]),
  row(`Lord, your works {{pcm}} my heart glad; {{yo}} over what your hands made. {{de}}—{{he}}. {{fr}}.`,
    ['don make me glad','have made me glad'], ['èmi yóò yọ̀ nínú iṣẹ́ rẹ','I will rejoice in your work'], ['deine Werke machen mich froh','your works make me glad'], ['ki simachtani Adonai befoolekha bemaasei yadeikha aranen','you made me glad through your work LORD; I rejoice in your hands’ works'], [['fr','tes œuvres me réjouissent','your works gladden me']]),
  row(`Lord, your works {{pcm}}; your thoughts {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['dey mighty pass words','are greater than words'], ['jìn gan-an ní tòótọ́','are truly very deep'], ['deine Gedanken reichen tief','your thoughts reach deep'], ['mah gadlu maaseikha Adonai meod amku machshevoteikha','how great are your works LORD and how deep your thoughts'], [['ig','echiche gị dị omimi','your thoughts are deep']]),
  row(`A senseless person {{pcm}}; a fool {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['no sabi wetin dis mean','does not know what this means'], ['kò lè lóye rẹ̀','cannot understand it'], ['ein Narr begreift es nicht','a fool does not understand it'], ['ish baar lo yeda uche-sil lo yavin et zot','a brutish person does not know and a fool cannot understand this'], [['ig','onye nzuzu anaghị aghọta','a fool does not understand']]),
  row(`Wicked people {{pcm}} like grass and wrongdoers {{yo}}—only to face lasting destruction. {{de}}—{{he}}. {{ig}}.`,
    ['dey sprout up fast','sprout up quickly'], ['ń gbilẹ̀ bí koríko','flourish like grass'], ['werden für immer vernichtet','are destroyed forever'], ['bifroach reshaim kemo esev vayatzitzu kol poalei aven lehishamdam adei ad','wicked sprout like grass and evildoers flourish so they may be destroyed forever'], [['ig','ndị ajọ na-eto dịka ahịhịa','the wicked grow like grass']]),
  row(`But you, Lord, {{pcm}} forever; {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['dey high above all things','are exalted above all things'], ['ni Ọ̀gá Gíga títí láé','are Most High forever'], ['bleibst ewig hoch erhaben','remain exalted high forever'], ['veattah marom leolam Adonai','but you LORD are Most High forever'], [['ig','ị dị elu ruo mgbe ebighị ebi','you are exalted forever']]),
  row(`Look, Lord, your enemies {{pcm}}; evildoers {{yo}}. {{de}}—{{he}}. {{ha}}.`,
    ['go perish for sure','will certainly perish'], ['tú ká ní gbogbo ibi','scatter in every direction'], ['alle Übeltäter werden zerstreut','all evildoers will be scattered'], ['ki hinneh oyvekha Adonai ki hinneh oyvekha yovedu yitpardu kol poalei aven','look LORD your enemies perish and all evildoers are scattered'], [['ha','mugaye za su watse','evildoers will scatter']]),
  row(`You {{pcm}} my horn like a wild ox's; fresh oil {{yo}}. {{de}}—{{he}}. {{ha}}.`,
    ['go lift my horn high','will lift my horn high'], ['fi òróró tuntun yàn mí','anoint me with fresh oil'], ['wie ein Wildochse erhoben','raised like a wild ox'], ['vatarem kireem karni baloti beshemen raanan','you raise my horn like a wild ox and anoint me with fresh oil'], [['ha','sabon mai an shafe ni','I am anointed with fresh oil']]),
  row(`My eyes {{pcm}} upon enemies—the outcome I longed to see; my ears {{yo}} about the wicked rising against me. {{de}}—{{he}}. {{ha}}.`,
    ['go see dem outcome','will see their outcome'], ['gbọ́ ìròyìn àwọn ọ̀tá mi','hear news of my enemies'], ['meine Ohren hören es','my ears hear it'], ['vatabbet eini beshurai bakamim alai mereim tishmana oznai','my eye sees its desire on enemies; my ears hear of the wicked rising against me'], [['ha','idona za su ji labari','my ears will hear news']]),
  row(`The righteous {{pcm}} like a palm; {{yo}} like Lebanon's cedar. {{de}}—{{he}}. {{ha}}; {{jam}}.`,
    ['go flourish strong strong','will flourish strongly'], ['dàgbà bí igi kédárì','grow like a cedar'], ['wie eine Palme blühen','flourish like a palm'], ['tzaddik katamar yifrach keerez baLevanon yisgeh','the righteous flourish like a palm and grow like a Lebanon cedar'], [['ha','adali zai yi fure','the righteous will flourish'], ['jam','Righteous grow like cedar','the righteous grow like a cedar']]),
  row(`Planted in the Lord's house, they {{pcm}} in God's courts; {{yo}}. {{de}}—{{he}}. {{jam}}.`,
    ['go bloom for courtyard','will flourish in the courts'], ['dúró nínú ilé Olúwa','stand planted in the LORD’s house'], ['blühen in Gottes Höfen','flourish in God’s courts'], ['shetulim beveit Adonai bechatzrot Eloheinu yafrichu','planted in the LORD’s house, they flourish in our God’s courts'], [['jam','Dem bloom in God court','they flourish in God’s court']]),
  row(`Even in old age, they {{pcm}} fruit; {{yo}}. {{de}}—{{he}}. {{jam}}; {{sw}}.`,
    ['still dey bear good','still bear fruit'], ['tútù àti lágbára ni wọ́n','they are fresh and vigorous'], ['bleiben saftig und grün','remain fresh and green'], ['od yenuvun beseivah deshenim veraannanim yihyu','they still bear fruit in old age and remain full and flourishing'], [['jam','Old age still bear fruit','old age still bears fruit'], ['sw','watazaa matunda uzeeni','they bear fruit in old age']]),
  row(`This shows the Lord {{pcm}}; he {{yo}} and has no wrong in him. {{de}}—{{he}}. {{jam}}.`,
    ['dey upright every time','is always upright'], ['ni àpáta mi gan','is truly my rock'], ['kein Unrecht ist in ihm','no unrighteousness is in him'], ['lehagid ki yashar Adonai tzuri velo avlatah bo','to declare that the LORD is upright, my rock, with no wrong in him'], [['jam','No wrong deh in him','there is no wrong in him']]),
];

// Read each line aloud without emojis: praise, warning, and rooted old age keep their own cadence.
const voice = [
  `What a good thing to thank the LORD, {{pcm}}! Most High, let your name hear us singing, {{yo}}, {{fr}}, {{de}}; {{he}}.`,
  `At sunrise I want your steadfast love on my lips, {{pcm}}. After dark, I'm still telling of your faithfulness, {{yo}}, {{fr}}, {{de}}; {{he}}.`,
  `Let ten strings join the praise, {{es}}, and bring the psaltery too, {{pcm}}. Hear the harp's full sound, {{yo}}, {{fr}}, {{de}}; {{he}}.`,
  `LORD, seeing what your hands have done puts joy right in me, {{pcm}}, {{yo}}. I can't keep that triumph quiet, {{fr}}, {{de}}; {{he}}.`,
  `Your works are huge, LORD, {{pcm}}, {{de}}. And your thoughts? They run deeper than I can see, {{yo}}, {{ig}}; {{he}}.`,
  `A senseless person can look straight at this and still miss it, {{pcm}}, {{ig}}. A fool doesn't grasp what you are doing, {{yo}}, {{de}}; {{he}}.`,
  `The wicked spring up fast like grass, {{pcm}}, and evildoers look as if they're thriving, {{yo}}, {{ig}}. But their end is lasting ruin, {{de}}; {{he}}.`,
  `You are different, LORD: lifted high forever, {{pcm}}, {{yo}}, {{ig}}, {{de}}; {{he}}.`,
  `Look again, LORD—your enemies will perish, {{pcm}}, {{ha}}. Every evildoer gets scattered, {{yo}}, {{de}}; {{he}}.`,
  `You raise my horn like a wild ox's, {{pcm}}, {{ha}}. Fresh oil is poured over me, {{yo}}, {{de}}; {{he}}.`,
  `My eyes will see the outcome for the enemies who watched me, {{pcm}}, {{ha}}. My ears will hear what happens to the wicked rising against me, {{yo}}, {{de}}; {{he}}.`,
  `The righteous don't just survive; they flourish like a palm, {{pcm}}, {{jam}}. They grow tall like Lebanon's cedar, {{yo}}, {{ha}}, {{de}}; {{he}}.`,
  `They have been planted in the LORD's house, {{yo}}. Right there in our God's courts, they keep flourishing, {{pcm}}, {{jam}}, {{de}}; {{he}}.`,
  `Old age does not stop their fruit, {{pcm}}, {{sw}}. They're still full of life and green strength, {{yo}}, {{jam}}, {{de}}; {{he}}.`,
  `Their lives announce who the LORD is: upright through and through, {{pcm}}, {{de}}. He is my rock, {{yo}}, {{jam}}; there is no injustice in him, {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 15) throw new Error(`Psalm 92 draft incomplete: ${rows.length}/15 verses`);
writePsalmsDraft(92, rows, 'saved local Psalm 92 (15 verses)');
