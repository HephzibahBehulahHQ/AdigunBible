import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Lord of hosts, {{pcm}}—{{yo}}. {{de}}; {{he}}. {{fr}}; for real, I can't get over your dwelling.`,
    ['your dwelling places dey lovely','your dwelling places are lovely'], ['àwọn àgọ́ rẹ lẹ́wà gan','your tabernacles are very lovely'], ['deine Wohnungen sind lieblich','your dwellings are lovely'], ['mah yedidot mishkenoteikha Adonai tzevaot','how lovely are your dwellings, LORD of hosts'], [['fr','tes demeures sont si belles','your dwellings are so lovely']]),
  row(`My soul {{pcm}} for your courts; heart and body {{yo}}. {{de}}—{{he}}. {{fr}}; I ache to be near the living God.`,
    ['dey long till e faint','longs until it faints'], ['ń ké pe Ọlọ́run alààyè','cry out to the living God'], ['meine Seele sehnt sich','my soul longs'], ['nikhsefah vegam kaltah nafshi lechatzrot Adonai','my soul longs and faints for the LORD’s courts'], [['fr','mon cœur crie vers Dieu','my heart cries to God']]),
  row(`Look—even a sparrow {{pcm}}, and a swallow {{yo}} near your altars. My King and God, {{de}}—{{he}}. {{fr}}; {{ig}}.`,
    ['don find house there','has found a home there'], ['rí ìtẹ́ fún àwọn ọmọ rẹ̀','finds a nest for her young'], ['bei deinen Altären wohnen','dwell near your altars'], ['gam tzippor matzeah vayit udror ken lah asher shatah efrocheha','even a bird finds a house and the swallow a nest for her young'], [['fr','près de tes autels','near your altars'], ['ig','akwụ nnụnụ maka ụmụ ya','a bird’s nest for her young']]),
  row(`The ones who {{pcm}} are blessed, Lord; they {{yo}}. {{de}}—{{he}}. Selah. {{fr}}; {{ig}}; {{es}}.`,
    ['dey dwell for your house','dwell in your house'], ['ń yìn ọ láìdáwọ́','praise you without stopping'], ['sie loben dich immerzu','they praise you continually'], ['ashrei yoshvei veitekha od yehalelukha selah','blessed are those dwelling in your house; they keep praising you'], [['fr','ils te louent sans cesse','they praise you continually'], ['ig','ha na-eto gị mgbe niile','they praise you always'], ['es','dichosos los que habitan allí','blessed are those who dwell there']]),
  row(`Blessed is anyone {{pcm}}; {{yo}}. {{de}}—{{he}}. Those pilgrimage roads run through the heart. {{ig}}; {{ha}}.`,
    ['wey get strength from you','who gets strength from you'], ['ọ̀nà mímọ́ wà nínú ọkàn','sacred ways are in the heart'], ['dessen Kraft in dir liegt','whose strength lies in you'], ['ashrei adam oz lo vakh mesillot bilvavam','blessed is the person whose strength is in you, whose heart holds the highways'], [['ig','ike ya dị n’ime gị','his strength is in you'], ['ha','ƙarfinsa yana cikinka','his strength is in you']]),
  row(`As they cross Baca's valley, they {{pcm}}; {{yo}}. {{de}}—{{he}}. Rain fills the pools, {{ig}}; {{ha}}.`,
    ['make am become well','make it become a well'], ['òjò ń kún àwọn adágún','rain fills the pools'], ['das Tal wird zur Quelle','the valley becomes a spring'], ['ovrei beemek habakha mayan yeshituhu gam berakhot yaateh moreh','passing through Baca valley they make it a spring; rain covers it with pools'], [['ig','mmiri ozuzo juru ọdọ mmiri','rain fills the pools'], ['ha','ruwan sama ya cika tafkunan','rain filled the pools']]),
  row(`They {{pcm}}—{{yo}} before God. {{de}}; {{he}}. The journey doesn't end short of Zion, {{ha}}.`,
    ['dey climb strength to strength','go from strength to strength'], ['gbogbo wọn farahàn ní Síónì','all of them appear in Zion'], ['erscheinen vor Gott in Zion','appear before God in Zion'], ['yelchu mechayil el chayil yeraeh el Elohim beTziyon','they go from strength to strength; each appears before God in Zion'], [['ha','suna bayyana gaban Allah','they appear before God']]),
  row(`Lord God of hosts, {{pcm}}; {{yo}}. {{de}}—{{he}}. Selah. {{ha}}.`,
    ['abeg hear my prayer','please hear my prayer'], ['fetí sí mi Ọlọ́run Jakọbu','listen to me, God of Jacob'], ['höre mein Gebet jetzt','hear my prayer now'], ['Adonai Elohim tzevaot shimah tefilati haazina Elohei Yaakov','LORD God of hosts, hear my prayer; give ear, God of Jacob'], [['ha','ka ji addu’ata','hear my prayer']]),
  row(`God our shield, {{pcm}}; {{yo}}. {{de}}—{{he}}. Keep your eyes on your anointed, {{jam}}; {{sw}}.`,
    ['abeg look this way','please look this way'], ['wo ojú ẹni àmì òróró rẹ','look upon the face of your anointed'], ['sieh auf deinen Gesalbten','look upon your anointed'], ['magineinu reeh Elohim vehabet pnei meshichekha','behold our shield, God; look on the face of your anointed'], [['jam','Look pon yuh anointed one','look upon your anointed one'], ['sw','mtazame mtiwa mafuta wako','look upon your anointed']]),
  row(`No cap, one day {{pcm}} than a thousand. I'd rather {{yo}} than {{de}}—{{he}}. {{jam}}.`,
    ['for your court dey better','in your court is better'], ['dúró ní ẹnu-ọ̀nà ilé Ọlọ́run','stand at God’s house door'], ['in Zelten der Bosheit wohnen','dwell in tents of wickedness'], ['ki tov yom bachatzereikha meelef bacharti histofef beveit Elohai','one day in your courts is better than a thousand; I choose the threshold of God’s house'], [['jam','One day better dan thousand','one day is better than a thousand']]),
  row(`The Lord God {{pcm}}; he {{yo}} and glory. {{de}}—he won't hold back good from those walking uprightly, {{he}}. {{jam}}.`,
    ['na sun and shield','is sun and shield'], ['ń fúnni ní oore-ọ̀fẹ́','gives grace'], ['gibt Gnade und Herrlichkeit','gives grace and glory'], ['ki shemesh umagen Adonai Elohim chen vekhavod yiten lo yimna tov laholchim betamim','the LORD God is sun and shield; he gives grace and glory and withholds no good thing from upright walkers'], [['jam','God hold back no good','God withholds no good thing']]),
  row(`Lord of hosts, {{pcm}} is blessed—{{yo}}. {{de}}; {{he}}. {{jam}}; that's the one whose trust is in you.`,
    ['person wey trust you','person who trusts you'], ['ẹni tí ń gbọ́kànlé ọ','one who trusts you'], ['dir von Herzen vertraut','trusts you from the heart'], ['Adonai tzevaot ashrei adam boteach bakh','LORD of hosts, blessed is the person trusting in you'], [['jam','Blessed who trust yuh','blessed is whoever trusts you']]),
];

const voice = [
  `LORD of hosts, {{pcm}}! {{yo}}, {{de}}—{{he}}, {{fr}}.`,
  `My soul {{pcm}} for your courts; heart and body {{yo}}. {{de}}—{{he}}, {{fr}}.`,
  `Even the sparrow {{pcm}}; the swallow {{yo}} by your altars, my King and God. {{de}}—{{he}}, {{fr}}, {{ig}}.`,
  `Those who {{pcm}} are blessed; they {{yo}} and {{de}}. {{he}}—Selah. {{fr}}, {{ig}}, {{es}}.`,
  `Blessed is the person {{pcm}}; the ways toward you live in the heart, {{yo}}, {{de}}—{{he}}, {{ig}}, {{ha}}.`,
  `Passing through Baca's valley, they {{pcm}}; {{yo}}, {{de}}—{{he}}, {{ig}}, {{ha}}.`,
  `They {{pcm}}; {{yo}} before God. {{de}}—{{he}}, {{ha}}.`,
  `LORD God of hosts, {{pcm}}; {{yo}}. {{de}}—{{he}}. Selah. {{ha}}.`,
  `God our shield, {{pcm}}; {{yo}}. {{de}}—{{he}}, {{jam}}, {{sw}}.`,
  `One day {{pcm}} than a thousand; I'll take {{yo}} over {{de}} any day. {{he}}—{{jam}}.`,
  `The LORD God {{pcm}}; he {{yo}} and glory, {{de}}. He holds no good back from those who walk uprightly—{{he}}, {{jam}}.`,
  `LORD of hosts, {{pcm}} is blessed: {{yo}}, {{de}}—{{he}}, {{jam}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 12) throw new Error(`Psalm 84 draft incomplete: ${rows.length}/12 verses`);
writePsalmsDraft(84, rows, 'saved local Psalm 84 (12 verses)');
