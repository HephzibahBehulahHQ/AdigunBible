import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, the king is lit up with joy by your strength; your rescue makes his joy overflow—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, he knows where victory came from. {{fr}}.`, sw: [
    ['pcm','King dey glad for God strength','the king rejoices in God’s strength'],
    ['yo','Ọba yọ̀ nínú agbára rẹ Olúwa','the king rejoices in your strength, LORD'],
    ['de','Der König freut sich über deine Kraft','the king rejoices over your strength'],
    ['he','Adonai beozekha yismach melekh uvishuatekha yagel meod','LORD, the king rejoices in your strength and greatly in your salvation'],
    ['fr','le roi se réjouit de ta force','the king rejoices in your strength'],
  ] },
  { text: `You gave him the desire of his heart; his lips asked, and you did not hold it back. Selah—let that land. {{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, you heard him. {{ig}}.`, sw: [
    ['pcm','God give king wetin heart ask','God gave the king what his heart asked'],
    ['yo','O fún un ní ìfẹ́ ọkàn rẹ','you gave him his heart’s desire'],
    ['de','Du gabst ihm den Wunsch seines Herzens','you gave him his heart’s desire'],
    ['he','Taavat libo natata lo vareshet sfatav bal manata','you gave his heart’s desire and did not withhold his lips’ request'],
    ['ig','I nyere ya ọchịchọ obi ya','you gave him his heart’s desire'],
  ] },
  { text: `You met him with good blessings before he even reached for them and set a crown of pure gold on his head—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, you honored him. {{ha}}.`, sw: [
    ['pcm','God meet am with better blessings','God met him with good blessings'],
    ['yo','O fi ìbùkún rere pàdé rẹ','you met him with good blessings'],
    ['de','Du kamst ihm mit guten Segnungen entgegen','you met him with good blessings'],
    ['he','Tekadmenu birkhot tov tashit lerosh o ateret paz','you meet him with good blessings and set a gold crown on his head'],
    ['ha','ka ɗora masa rawanin zinariya','you placed a gold crown on him'],
  ] },
  { text: `He asked you for life; you gave it, with days stretched on forever and ever—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, your gift kept going. {{jam}}.`, sw: [
    ['pcm','He ask life God give am long days','he asked for life; God gave him long days'],
    ['yo','Ó béèrè ìyè o fún un','he asked for life; you gave it'],
    ['de','Er bat um Leben du gabst es','he asked for life; you gave it'],
    ['he','Chayim shaal mimekha natata lo orekh yamim olam vaed','he asked you for life; you gave him length of days forever'],
    ['jam','Him ask fi life God gi him','he asked for life; God gave it'],
  ] },
  { text: `Your rescue brought the king serious glory; you wrapped him in honor and majesty—{{he}}. {{pcm}}; {{yo}}; {{de}}. Highkey, it shows. {{fr}}; {{es}}.`, sw: [
    ['pcm','God rescue bring king big honor','God’s rescue brought the king great honor'],
    ['yo','Ìgbàlà rẹ mú ògo ńlá wá','your salvation brought great glory'],
    ['de','Deine Rettung brachte ihm große Ehre','your salvation brought him great honor'],
    ['he','Gadol kevodo bishuatekha hod vehadar teshaveh alav','his glory is great through your salvation; you place honor and majesty on him'],
    ['fr','tu lui donnes honneur et majesté','you give him honor and majesty'],
    ['es','le diste honor y majestad','you gave him honor and majesty'],
  ] },
  { text: `You made him a blessing for the long haul; the light of your presence filled him with deep gladness—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, that joy came from seeing your face. {{ig}}.`, sw: [
    ['pcm','God face make king heart glad','God’s presence makes the king’s heart glad'],
    ['yo','O fi ayọ̀ ojú rẹ mú un dùn','you made him glad with joy in your presence'],
    ['de','Deine Gegenwart machte ihn voller Freude','your presence filled him with joy'],
    ['he','Teshi tehu birakhot laad techadehu besimchah et panekha','you make him blessed forever and glad with the joy of your presence'],
    ['ig','ihu gị mere ka ọ ṅụrịa','your presence made him rejoice'],
  ] },
  { text: `The king trusts the LORD; the Most High's steadfast mercy keeps him from getting shaken loose—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, that trust holds. {{ha}}.`, sw: [
    ['pcm','King trust God mercy keep am steady','the king trusts God; mercy keeps him steady'],
    ['yo','Ọba gbẹ́kẹ̀lé Olúwa àánú rẹ mú un dúró','the king trusts the LORD; his mercy keeps him standing'],
    ['de','Der König vertraut dem HERRN und bleibt fest','the king trusts the LORD and remains firm'],
    ['he','Ki hamelekh boteach bAdonai uvchesed Elyon bal yimot','the king trusts the LORD; by the Most High’s mercy he will not slip'],
    ['ha','sarki ya dogara ga Ubangiji','the king trusts in the LORD'],
  ] },
  { text: `Your hand will track down every enemy; your right hand will reach the ones who hate you—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, none slip past. {{jam}}.`, sw: [
    ['pcm','Your hand go find every enemy','your hand will find every enemy'],
    ['yo','Ọwọ́ rẹ yóò rí gbogbo ọ̀tá rẹ','your hand will find all your enemies'],
    ['de','Deine Hand findet jeden deiner Feinde','your hand finds each of your enemies'],
    ['he','Timtza yadekha lekhol oyvekha yeminekha timtza soneekha','your hand finds every enemy and your right hand those who hate you'],
    ['jam','Yuh right hand find dem weh hate yuh','your right hand finds those who hate you'],
  ] },
  { text: `When your anger comes, you will make them like a blazing furnace; the LORD's wrath will swallow them, and fire will finish them—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, this judgment burns. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God anger burn dem like furnace','God’s anger burns them like a furnace'],
    ['yo','Ìbínú rẹ yóò jó wọn bí iná','your anger will burn them like fire'],
    ['de','Dein Zorn macht sie zum Feuerofen','your anger makes them a fiery furnace'],
    ['he','Teshitemo ketanur esh leet panekha Adonai beapo yevalem','you make them a fiery oven in your anger; the LORD swallows them'],
    ['fr','le feu les dévorera entièrement','fire will devour them completely'],
    ['jam','Fire go devour dem clean','fire will consume them entirely'],
  ] },
  { text: `You will wipe their fruit from the earth and their descendants from the human family—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, their line ends under judgment. {{ig}}; {{sw}}.`, sw: [
    ['pcm','You go remove dem children from earth','you will remove their offspring from earth'],
    ['yo','O yóò pa irú-ọmọ wọn rẹ́ kúrò lórí ilẹ̀','you will erase their descendants from the earth'],
    ['de','Du tilgst ihre Nachkommen von der Erde','you erase their descendants from the earth'],
    ['he','Piryamo me eretz teabed vezaram mibnei adam','you destroy their fruit from earth and their seed from humanity'],
    ['ig','Ị ga ekpochapụ ụmụ ha n’ụwa','you will wipe out their children on earth'],
    ['sw','utawaondoa wazao wao duniani','you will remove their descendants from earth'],
  ] },
  { text: `They aimed evil at you and schemed damage, but their plan had no power to land—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, their plot fails. {{ha}}.`, sw: [
    ['pcm','Dem plan evil but e no work','they planned evil, but it did not work'],
    ['yo','Wọ́n pète ibi ṣùgbọ́n kò lè ṣẹ','they plotted evil, but it could not succeed'],
    ['de','Sie planten Böses doch es gelang nicht','they plotted evil, but it did not succeed'],
    ['he','Ki natu alekha raah chashvu mezimah bal yuchalu','they intended evil against you and devised a plan they cannot carry out'],
    ['ha','sun shirya mugunta amma sun kasa','they plotted evil but failed'],
  ] },
  { text: `You will turn them around in retreat as your bowstrings aim arrows straight toward their faces—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, they face your judgment. {{ig}}; {{jam}}.`, sw: [
    ['pcm','Dem go turn back before your arrows','they will turn back before your arrows'],
    ['yo','Wọ́n yóò sá níwájú ọfà rẹ','they will flee before your arrows'],
    ['de','Sie weichen vor deinen Pfeilen zurück','they retreat before your arrows'],
    ['he','Ki teshitemo shekhem bemeitarekha techonen al pneihem','you make them turn their backs and ready bowstrings against their faces'],
    ['ig','ha ga agbalaga n’ihu akụ gị','they will flee before your arrows'],
    ['jam','Dem turn back when yuh arrow ready','they retreat when your arrow is ready'],
  ] },
  { text: `Rise high, LORD, in your own strength; we will sing and praise your power—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the song belongs to you. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God rise high we sing your power','God rise high; we sing your power'],
    ['yo','Olúwa ga nínú agbára rẹ a ó kọrin','LORD, rise high in your strength; we will sing'],
    ['de','HERR erhebe dich wir besingen deine Kraft','LORD, be exalted; we sing your strength'],
    ['he','Rumah Adonai beuzekha nashirah unezamrah gevuratekha','be exalted, LORD, in your strength; we sing and praise your power'],
    ['fr','nous chanterons ta puissance','we will sing your power'],
    ['ha','za mu raira waƙar ƙarfinka','we will sing of your strength'],
  ] },
];

if (rows.length !== 13) throw new Error(`Psalm 21 draft incomplete: ${rows.length}/13 verses`);
writePsalmsDraft(21, rows, 'saved bible.zip Psalm 21 (13 verses)');
