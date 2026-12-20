import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`{{pcm}}; {{yo}}. {{de}}—{{he}}. {{fr}}; {{ig}}; {{ha}}.`,
    ['God im foundation dey for holy hills','God’s foundation is on holy hills'], ['ìpìlẹ̀ rẹ̀ wà lórí òkè mímọ́','his foundation is on holy mountains'], ['sein Grund liegt auf heiligen Bergen','his foundation lies on holy mountains'], ['yesudato nitzav beharerei kodesh','his foundation stands on holy mountains'], [['fr','sur les montagnes saintes','on holy mountains'], ['ig','ntọala ya dị n’ugwu nsọ','his foundation is on holy hills'], ['ha','tushensa yana duwatsu masu tsarki','his foundation is on holy mountains']]),
  row(`The Lord {{pcm}}; {{yo}}. {{de}}—{{he}}. {{fr}}; {{ig}}; {{jam}}.`,
    ['e love Zion gate pass Jacob houses','he loves Zion’s gates more than Jacob’s homes'], ['fẹ́ ẹnu-ọ̀nà Síónì jù gbogbo ilé Jakọbu','loves Zion’s gates more than all Jacob’s dwellings'], ['liebt Zions Tore mehr als Jakobs Wohnungen','loves Zion’s gates more than Jacob’s homes'], ['ohev Adonai shaarei Tziyon mikol mishkenot Yaakov','the LORD loves Zion’s gates more than all dwellings of Jacob'], [['fr','les portes de Sion','the gates of Zion'], ['ig','ọnụ ụzọ Zaịọn ka ọ hụrụ n’anya','he loves Zion’s gates'], ['jam','Lord love Zion gate most','the LORD loves Zion’s gates most']]),
  row(`City of God, {{pcm}} about you! {{yo}}—{{de}}. {{he}}. Selah. {{fr}}; {{ha}}; {{jam}}; {{es}}.`,
    ['dem speak glorious things','they speak glorious things'], ['ọ̀rọ̀ ògo ni wọ́n ń sọ','they speak words of glory'], ['herrliche Dinge hört man von dir','people hear glorious things about you'], ['nikhbadot medubar bakh ir haElohim','glorious things are spoken of you, city of God'], [['fr','des choses glorieuses de toi','glorious things about you'], ['ha','ana faɗin abubuwan ɗaukaka','glorious things are spoken'], ['jam','Glory talk bout yuh city','glorious things are said of you, city'], ['es','ciudad de Dios gloriosa','glorious city of God']]),
  row(`{{pcm}} among those who know me; look—{{de}}. {{yo}}; {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['I go mention Rahab and Babylon','I will mention Rahab and Babylon'], ['a bí ọkùnrin yìí níbẹ̀','this man was born there'], ['Philisterland Tyrus und Äthiopien','Philistia, Tyre, and Ethiopia'], ['azkir Rahav uVavel leyodai hinneh Peleshet veTzor im Kush','I mention Rahab and Babylon to those knowing me; behold Philistia, Tyre, and Cush'], [['fr','cet homme est né là','this man was born there'], ['ig','a mụrụ nwoke a n’ebe ahụ','this man was born there'], ['ha','an haifi mutumin nan a can','this man was born there'], ['jam','Dis man born right deh','this man was born there']]),
  row(`And Zion? {{pcm}}: “This one and that one were born there.” {{yo}}; {{de}}—{{he}}. {{ig}}; {{ha}}.`,
    ['pipol go talk say for Zion','people will say of Zion'], ['Ẹni Gíga Jù Lọ yóò fi í múlẹ̀','the Most High will establish her'], ['beide wurden in ihr geboren','both were born in her'], ['uleTziyon yeamar ish veish yulad bah vehu yekhoneneha Elyon','of Zion it is said this and that person were born in her and the Most High establishes her'], [['ig','Onye Kasị Elu ga-eme ka o sie ike','the Most High will establish her'], ['ha','Maɗaukaki zai tabbatar da ita','the Most High will establish her']]),
  row(`The Lord {{pcm}} as he writes up the peoples: “{{yo}}.” {{de}}—{{he}}. Selah. {{ha}}; {{jam}}.`,
    ['go count dem one by one','will count them one by one'], ['a bí ọkùnrin yìí níbẹ̀','this man was born there'], ['schreibt die Völker einzeln auf','writes the peoples down individually'], ['Adonai yispor bichtov amim zeh yulad sham','the LORD counts while recording the peoples: this one was born there'], [['ha','an haifi wannan a can','this one was born there'], ['jam','Dis one born right deh','this one was born there']]),
  row(`Singers and musicians {{pcm}}; {{yo}}. {{de}}—{{he}}. {{ig}}; {{jam}}; {{sw}}.`,
    ['go join for Zion','will gather in Zion'], ['gbogbo ìsun mi wà nínú rẹ','all my springs are in you'], ['Sänger und Spieler sind dort','singers and players are there'], ['vesharim kecholelim kol maayanai bakh','singers and players say all my springs are in you'], [['ig','isi iyi m niile dị n’ime gị','all my springs are in you'], ['jam','All mi springs deh in yuh','all my springs are in you'], ['sw','chemchemi zangu zote zimo kwako','all my springs are in you']]),
];

const voice = [
  `God's foundation is right there on the holy hills—{{pcm}}, {{yo}}, {{de}}. Look at those mountains: {{fr}}, {{ig}}, {{ha}}; {{he}}—the foundation stands on holy ground.`,
  `The LORD's love lands on Zion's gates, {{pcm}}. Even all Jacob's homes cannot match that place in his heart: {{yo}}, {{de}}, {{fr}}, {{ig}}, {{jam}}; {{he}}.`,
  `City of God, your reputation is glowing: {{pcm}}, {{yo}}. The praise keeps travelling, {{de}}, {{fr}}, {{ha}}, {{jam}}, {{es}}; {{he}}. Selah.`,
  `God says, “{{pcm}} to those who know me.” Then comes the roll call: {{de}}. Rahab, Babylon, Philistia, Tyre, Cush—and for each, “{{yo}},” {{fr}}, {{ig}}, {{ha}}, {{jam}}. {{he}}.`,
  `Zion hears it too: “This one and that one were born in her,” {{pcm}}, {{de}}. The Most High himself makes her stand, {{yo}}, {{ig}}, {{ha}}; {{he}}.`,
  `The LORD writes the peoples into his register, {{de}}; {{pcm}}. Beside this person's name: “{{yo}},” {{ha}}, {{jam}}. {{he}}. Selah.`,
  `The singers and the players all show up, {{pcm}}, {{de}}. The words ringing there are, “All my springs are in you,” {{yo}}, {{ig}}, {{jam}}, {{sw}}; {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 7) throw new Error(`Psalm 87 draft incomplete: ${rows.length}/7 verses`);
writePsalmsDraft(87, rows, 'saved local Psalm 87 (7 verses)');
