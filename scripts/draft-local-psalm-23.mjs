import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `The LORD is my shepherd—{{he}}—so I am not left lacking what I need. {{pcm}}; {{yo}}; {{de}}. For real, he looks after me. {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm','God na my shepherd I no lack','God is my shepherd; I lack nothing'],
    ['yo','Olúwa ni olùṣọ́ àgùntàn mi kò sí àìní','the LORD is my shepherd; I have no lack'],
    ['de','Der HERR ist mein Hirte mir fehlt nichts','the LORD is my shepherd; I lack nothing'],
    ['he','Adonai roi lo echsar','the LORD is my shepherd; I shall not lack'],
    ['fr','le Seigneur est mon berger','the LORD is my shepherd'],
    ['ig','Onyenweanyị bụ onye ọzụzụ atụrụ m','the LORD is my shepherd'],
    ['ha','Ubangiji makiyayina ne ba ni rasa','the LORD is my shepherd; I lack nothing'],
  ] },
  { text: `He gets me to rest in green pasture and leads me beside waters that are calm—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, he makes room to breathe. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','He make me rest for green grass','he makes me rest in green grass'],
    ['yo','Ó mú mi sinmi ní pápá ewé','he makes me rest in green pasture'],
    ['de','Er lässt mich auf grünen Wiesen ruhen','he lets me rest on green meadows'],
    ['he','Binot deshe yarbitzeni al mei menuchot yenahaleni','he makes me lie in grassy pastures and leads me beside restful waters'],
    ['fr','il me conduit près des eaux calmes','he leads me near calm waters'],
    ['ig','Ọ na eduru m n’akụkụ mmiri dị jụụ','he leads me beside quiet water'],
    ['jam','Him lead mi beside still wata','he leads me beside still water'],
  ] },
  { text: `He brings my worn-out soul back and guides me onto right paths to honor his own name—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, I get a fresh start on his road. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','God restore my soul show right road','God restores my soul and shows the right road'],
    ['yo','Ó mú ọkàn mi padà sí ọ̀nà òdodo','he restores my soul to a right path'],
    ['de','Er stärkt meine Seele und führt mich richtig','he restores my soul and guides me rightly'],
    ['he','Nafshi yeshovev yancheni vemaglei tzedek lemaan shemo','he restores my soul and guides me in righteous paths for his name'],
    ['fr','il restaure mon âme fatiguée','he restores my weary soul'],
    ['ha','yana bishe ni kan hanyar adalci','he leads me on a righteous path'],
    ['es','me guía por caminos justos','he guides me on just paths'],
  ] },
  { text: `Even when I walk through death-shadow valley, I will not fear evil, because you are right here with me. Your rod and staff steady my heart—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, I am not walking it alone. {{fr}}; {{jam}}.`, sw: [
    ['pcm','You dey with me for dark valley','you are with me in the dark valley'],
    ['yo','Ìwọ wà pẹ̀lú mi ní àfonífojì òkùnkùn','you are with me in the dark valley'],
    ['de','Du bist bei mir im dunklen Tal','you are with me in the dark valley'],
    ['he','Gam ki elekh begei tzalmavet lo ira ra ki atah imadi','even when I walk in the death-shadow valley I fear no evil, for you are with me'],
    ['fr','tu es avec moi dans la vallée','you are with me in the valley'],
    ['jam','Yuh deh wid mi inna dark valley','you are with me in the dark valley'],
  ] },
  { text: `You set a table for me while my enemies have to watch; you pour oil over my head, and my cup spills over—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, your care is that full. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','God set table before my enemies','God sets a table before my enemies'],
    ['yo','O tẹ tábìlì síwájú mi níwájú ọ̀tá','you spread a table before me in front of enemies'],
    ['de','Du deckst mir den Tisch vor Feinden','you set a table for me before enemies'],
    ['he','Taarokh lefanai shulchan neged tzorerai dishanta vashemen roshi','you prepare a table before my enemies and anoint my head with oil'],
    ['ig','ị kwadebere m tebụl n’ihu ndị iro','you prepared a table for me before enemies'],
    ['ha','ka shirya teburi a gaban maƙiyana','you prepared a table before my enemies'],
    ['jam','Mi cup overflow wid yuh goodness','my cup overflows with your goodness'],
  ] },
  { text: `Your goodness and faithful mercy will chase after me every day I live; I will stay in the LORD's house for good—forever—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, that is where I belong. {{ig}}; {{ha}}; {{jam}}; {{sw}}.`, sw: [
    ['pcm','Goodness and mercy go follow me always','goodness and mercy will follow me always'],
    ['yo','Ìwà rere àti àánú yóò tẹ̀lé mi','goodness and mercy will follow me'],
    ['de','Güte und Gnade folgen mir mein Leben lang','goodness and grace follow me all my life'],
    ['he','Akh tov vachesed yirdefuni kol yemei chayai','surely goodness and mercy will pursue me all the days of my life'],
    ['ig','ịdị mma na ebere ga eso m','goodness and mercy will follow me'],
    ['ha','alheri da jinƙai za su bi ni','goodness and mercy will follow me'],
    ['jam','Mi ago dwell inna di LORD house','I will dwell in the LORD’s house'],
    ['sw','nitakaa nyumbani mwa Bwana milele','I will dwell in the LORD’s house forever'],
  ] },
];

if (rows.length !== 6) throw new Error(`Psalm 23 draft incomplete: ${rows.length}/6 verses`);
writePsalmsDraft(23, rows, 'saved bible.zip Psalm 23 (6 verses)');
