import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}—{{yo}}. {{pcm}}; {{de}}. For real, he knows where victory came from. {{fr}}.`, sw: [
    ['pcm','salvation make am shout plenty','salvation makes him shout with joy'],
    ['yo','agbára rẹ ni ìdí ayọ̀ ọba','your strength is the reason for the king’s joy'],
    ['de','deine Rettung macht ihn froh','your salvation makes him glad'],
    ['he','Adonai beozekha yismach melekh','LORD, the king rejoices in your strength'],
    ['fr','le roi se réjouit de ta force','the king rejoices in your strength'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}}—{{de}}. Selah. No cap, you heard him. {{ig}}.`, sw: [
    ['pcm','his lip request no miss','the request of his lips did not go unanswered'],
    ['yo','ẹ̀bẹ̀ tó jáde lẹ́nu rẹ','the plea that came from his lips'],
    ['de','du hast nichts zurückgehalten','you withheld nothing'],
    ['he','Taavat libo natata lo','you gave him his heart’s desire'],
    ['ig','I nyere ya ọchịchọ obi ya','you gave him his heart’s desire'],
  ] },
  { text: `{{he}}; {{de}}. {{pcm}}—{{yo}}. For real, you honored him. {{ha}}.`, sw: [
    ['pcm','gold crown land for im head','a gold crown was set on his head'],
    ['yo','o fi wúrà mímọ́ dé e','you crowned him with pure gold'],
    ['de','mit guten Gaben kamst du zuerst','you came first with good gifts'],
    ['he','Tekadmenu birkhot tov Adonai','you met him with good blessings, LORD'],
    ['ha','ka ɗora masa rawanin zinariya','you placed a gold crown on him'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. No cap, your gift kept going. {{jam}}.`, sw: [
    ['pcm','God answer with life','God answered with life'],
    ['yo','ọjọ́ rẹ gùn títí láé','his days stretch on forever'],
    ['de','für immer und ewig','for ever and ever'],
    ['he','Chayim shaal mimekha Adonai','he asked you for life, LORD'],
    ['jam','Him ask fi life God gi him','he asked for life; God gave it'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}} {{de}}. Highkey, it shows. {{fr}}; {{es}}.`, sw: [
    ['pcm','God dress am with honor','God clothed him with honor'],
    ['yo','ògo ńlá náà wà lórí ọba','that great glory rests upon the king'],
    ['de','mit Pracht und Majestät','with splendor and majesty'],
    ['he','Gadol kevodo bishuatekha Adonai','his glory is great through your salvation, LORD'],
    ['fr','tu lui donnes honneur et majesté','you give him honor and majesty'],
    ['es','le diste honor y majestad','you gave him honor and majesty'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}}—{{de}}. For real, that joy came from seeing your face. {{ig}}.`, sw: [
    ['pcm','king joy don overflow','the king’s joy overflowed'],
    ['yo','níwájú ojú rẹ Olúwa','before your face, LORD'],
    ['de','mit großer Freude erfüllst du ihn','you fill him with great joy'],
    ['he','Teshi tehu birakhot laad','you make him a blessing forever'],
    ['ig','ihu gị mere ka ọ ṅụrịa','your presence made him rejoice'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. No cap, that trust holds. {{ha}}.`, sw: [
    ['pcm','God mercy no let am slip','God’s mercy keeps him from slipping'],
    ['yo','àánú Ọ̀gá Òkè ló dì í mú','the Most High’s mercy holds him fast'],
    ['de','darum bleibt er unerschütterlich','therefore he remains unshaken'],
    ['he','Ki hamelekh boteach bAdonai','for the king trusts in the LORD'],
    ['ha','sarki ya dogara ga Ubangiji','the king trusts in the LORD'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}}—{{de}}. For real, none slip past. {{jam}}.`, sw: [
    ['pcm','right hand go locate haters','your right hand will find those who hate you'],
    ['yo','àwọn tó kórìíra rẹ','those who hate you'],
    ['de','keiner entgeht deiner rechten Hand','no one escapes your right hand'],
    ['he','Timtza yadekha lekhol oyvekha','your hand will find all your enemies'],
    ['jam','Yuh right hand find dem weh hate yuh','your right hand finds those who hate you'],
  ] },
  { text: `{{he}} {{de}}; {{pcm}}. {{yo}}. No cap, this judgment burns. {{fr}}; {{jam}}.`, sw: [
    ['pcm','wrath go swallow dem','wrath will swallow them'],
    ['yo','iná náà yóò jẹ wọ́n','the fire will devour them'],
    ['de','wenn dein Zorn entbrennt','when your anger blazes'],
    ['he','Teshitemo ketanur esh Adonai','you make them like a fiery furnace, LORD'],
    ['fr','le feu les dévorera entièrement','fire will devour them completely'],
    ['jam','Fire go devour dem clean','fire will consume them entirely'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. For real, their line ends under judgment. {{ig}}; {{sw}}.`, sw: [
    ['pcm','their lineage no remain','their lineage does not remain'],
    ['yo','kúrò láàárín ọmọ ènìyàn','from among humankind'],
    ['de','ihre Nachkommen werden ausgetilgt','their descendants will be destroyed'],
    ['he','Piryamo me eretz teabed','you destroy their fruit from the earth'],
    ['ig','Ị ga ekpochapụ ụmụ ha n’ụwa','you will wipe out their children on earth'],
    ['sw','utawaondoa wazao wao duniani','you will remove their descendants from earth'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}}—{{de}}. No cap, their plot fails. {{ha}}.`, sw: [
    ['pcm','dem scheme no fit land','their scheme cannot succeed'],
    ['yo','wọ́n dá ète búburú','they devised an evil plan'],
    ['de','doch sie können es nicht ausführen','but they cannot carry it out'],
    ['he','Ki natu alekha raah','for they intended evil against you'],
    ['ha','sun shirya mugunta amma sun kasa','they plotted evil but failed'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. For real, they face your judgment. {{ig}}; {{jam}}.`, sw: [
    ['pcm','your bowstring don line dem up','your bowstring is lined up against them'],
    ['yo','ọfà rẹ ń tọ́ ojú wọn','your arrows target their faces'],
    ['de','deine Sehne ist gespannt','your bowstring is drawn taut'],
    ['he','Ki teshitemo shekhem Adonai','for you make them turn their backs, LORD'],
    ['ig','ha ga agbalaga n’ihu akụ gị','they will flee before your arrows'],
    ['jam','Dem turn back when yuh arrow ready','they retreat when your arrow is ready'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. For real, the song belongs to you. {{fr}}; {{ha}}.`, sw: [
    ['pcm','we go sing your power','we will sing of your power'],
    ['yo','a ó yin agbára rẹ','we will praise your strength'],
    ['de','deine Macht verdient unser Lied','your power deserves our song'],
    ['he','Rumah Adonai beuzekha Elohai','be exalted, LORD, in your strength, my God'],
    ['fr','nous chanterons ta puissance','we will sing your power'],
    ['ha','za mu raira waƙar ƙarfinka','we will sing of your strength'],
  ] },
];

if (rows.length !== 13) throw new Error(`Psalm 21 draft incomplete: ${rows.length}/13 verses`);
writePsalmsDraft(21, rows, 'saved bible.zip Psalm 21 (13 verses)');
