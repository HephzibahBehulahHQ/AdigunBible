import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

// Each row follows the saved Psalm 50 source. God speaks directly in verses 7–23.
const rows = [
  { text: `Hold up—{{he}}; {{pcm}}. {{yo}}, the call runs edge to edge; {{de}}. {{fr}}—no corner gets left out.`, sw: [
    ['he','El Elohim Adonai dibber','the Mighty One, God, the LORD has spoken'], ['pcm','don call di whole earth','has called the whole earth'], ['yo','láti ìlà oòrùn títí wọ̀ oòrùn','from sunrise to sunset'], ['de','vom Sonnenaufgang bis zum Sonnenuntergang','from sunrise to sunset'], ['fr','du levant au couchant','from sunrise to sunset'],
  ] },
  { text: `{{yo}}—{{he}}. {{pcm}} from Zion; {{de}}. Her beauty flashes across the whole scene, for real. {{ig}}.`, sw: [
    ['yo','látinú Síónì ẹwà pípé','from Zion, perfection of beauty'], ['he','mi Tziyon mikhlal yofi','from Zion, perfection of beauty'], ['pcm','God dey shine bright','God shines brightly'], ['de','Gott strahlt aus Zion','God shines from Zion'], ['ig','ìhè si na Zaịọn pụta','light comes out of Zion'],
  ] },
  { text: `{{he}}—our God {{pcm}}. Before him, {{yo}}—fire devours; all around, {{de}}. His arrival shakes the whole scene. {{ha}}.`, sw: [
    ['pcm','dey come no keep quiet','is coming and will not stay silent'], ['he','Eloheinu yavo ve lo yecherash','our God comes and will not be silent'], ['yo','iná ń jó kíkankíkan níwájú rẹ̀','fire burns fiercely before him'], ['de','Sturm tobt rings um ihn','storm rages all around him'], ['ha','wuta tana gabansa','fire is before him'],
  ] },
  { text: `{{he}}; {{pcm}}—{{yo}}. {{de}}, and his own people must face the verdict, fr. {{jam}}.`, sw: [
    ['he',"yikra el hashamayim me'al",'he calls to the heavens above'], ['pcm','call heaven and earth witness','calls heaven and earth as witnesses'], ['yo','pe ọ̀run àti ayé','call heaven and earth'], ['de','er richtet sein Volk','he judges his people'], ['jam','Him judge him own people','he judges his own people'],
  ] },
  { text: `God calls, “{{pcm}}. {{yo}}—{{he}}; {{de}}. {{fr}}.” They sealed that covenant with sacrifice; now he is calling them in.`, sw: [
    ['pcm','bring my people wey make covenant','gather my people who made covenant'], ['yo','kó àwọn ènìyàn májẹ̀mú mi jọ','gather my covenant people'], ['he','isfu li chasidai koretei briti','gather to me my faithful ones who made my covenant'], ['de','versammelt mein Bundesvolk zu mir','gather my covenant people to me'], ['fr','rassemble mon peuple lié par alliance','gather my people bound by covenant'],
  ] },
  { text: `{{yo}}, and heaven {{pcm}}. {{he}}; {{de}}. Selah—his justice is impossible to hush. {{ig}}.`, sw: [
    ['yo','ọ̀run kéde òdodo rẹ̀','the heavens declare his righteousness'], ['pcm','dey announce say God just','announce that God is just'], ['he','ki Elohim shofet hu','for God himself is judge'], ['de','der Himmel verkündet seine Gerechtigkeit','the heavens proclaim his righteousness'], ['ig','Chineke bụ onye ikpe','God is judge'],
  ] },
  { text: `God says, “{{he}}, {{yo}}. Israel, {{pcm}}: {{de}}. I am God—your God. {{ha}}.”`, sw: [
    ['he',"shim'ah ammi va'adabberah Yisrael",'hear, my people; I will speak, O Israel'], ['yo','gbọ́ mi ìwọ Ísírẹ́lì','hear me, O Israel'], ['pcm','make una hear my own testimony','hear my own testimony'], ['de','ich bezeuge gegen dich','I testify against you'], ['ha','Ku ji ya mutanena','hear, O my people'],
  ] },
  { text: `God says, “{{pcm}}; {{yo}}. {{he}}—{{de}}. Your burnt offerings have stayed before me. {{jam}}.” The problem runs deeper, fr.`, sw: [
    ['pcm','no be your sacrifice I dey blame','I am not rebuking you for your sacrifices'], ['yo','èmi kì í bá ọ wí nítorí ẹbọ','I do not rebuke you because of sacrifices'], ['de','deine Opfer stehen stets vor mir','your offerings are continually before me'], ['he','lo al zevacheikha ochichekha','I do not rebuke you for your sacrifices'], ['jam','Mi nuh blame yuh sacrifice','I do not blame your sacrifice'],
  ] },
  { text: `“{{he}}—{{pcm}}; {{yo}}. {{de}}; {{fr}}. Not even the he-goats from your folds.”`, sw: [
    ['he','lo ekach mibeitekha par','I will take no bull from your house'], ['pcm','I no go collect bull for house','I will not take a bull from your house'], ['yo','èmi kò ní gba akọ màlúù rẹ','I will not take your bull'], ['de','auch keine Böcke aus deinem Stall','nor any goats from your fold'], ['fr','pas de bouc de ton enclos','no goat from your fold'],
  ] },
  { text: `“{{he}}—{{yo}}. {{pcm}}, and {{de}}. {{ig}}.” Every forest creature and cattle on a thousand hills are already his, for real.`, sw: [
    ['he',"ki li kol chayto ya'ar",'for every beast of the forest is mine'], ['yo','gbogbo ẹranko igbó jẹ́ tèmi','all forest animals are mine'], ['pcm','every bush animal na my own','every forest animal is mine'], ['de','das Vieh auf tausend Hügeln gehört mir','the cattle on a thousand hills belong to me'], ['ig','anụ ọhịa niile bụ nke m','all wild animals are mine'],
  ] },
  { text: `“{{he}}; {{pcm}}. {{yo}}, and {{de}}. {{ha}}.” He knows every mountain bird, and the wild creatures of the fields belong to him, for real.`, sw: [
    ['he','yadati kol of harim','I know every bird of the mountains'], ['pcm','I sabi every bird for mountain','I know every mountain bird'], ['yo','mo mọ gbogbo ẹyẹ òkè','I know every bird of the mountains'], ['de','alle wilden Tiere gehören mir','all wild animals belong to me'], ['ha','na san tsuntsayen duwatsu','I know the birds of the mountains'],
  ] },
  { text: `“Suppose I were hungry: {{pcm}}; {{he}}. {{yo}}—{{de}}. I own the whole world and everything filling it. {{jam}}.”`, sw: [
    ['pcm','I no go tell you','I would not tell you'], ['yo','ayé àti ohun gbogbo inú rẹ̀ jẹ́ tèmi','the world and all within it are mine'], ['he','ki li tevel umeloah','for the world and its fullness are mine'], ['de','die Welt und ihre Fülle gehört mir','the world and its fullness belong to me'], ['jam','Di whole world belong to mi','the whole world belongs to me'],
  ] },
  { text: `“Seriously—{{he}}? {{pcm}}? {{yo}}? {{de}}? {{es}}?” God is asking whether he feeds on bull meat or drinks goats' blood.`, sw: [
    ['he','ha okhal besar abirim','would I eat the flesh of bulls'], ['pcm','you think say I dey chop bull','do you think I eat bull meat'], ['yo','ṣé èmi ń mu ẹ̀jẹ̀ ewúrẹ́','would I drink the blood of goats'], ['de','esse ich Fleisch von Stieren','do I eat the flesh of bulls'], ['es','comería carne de toros','would I eat bull meat'],
  ] },
  { text: `“{{yo}}—{{he}}. {{pcm}}; {{de}}. {{sw}}.” The real offering is thanks; those vows to the Most High still need follow-through.`, sw: [
    ['yo','fi ọpẹ́ rúbọ sí Ọlọ́run','offer thanksgiving to God'], ['he','zevach lelohim todah veshalem neder','offer God thanks and fulfill your vow'], ['pcm','bring thanks come fulfill your vow','bring thanksgiving and fulfill your vow'], ['de','erfülle deine Gelübde dem Höchsten','fulfill your vows to the Most High'], ['sw','mtolee Mungu sadaka ya shukrani','offer God a sacrifice of thanksgiving'],
  ] },
  { text: `“When trouble hits, {{yo}}—{{he}}. {{pcm}}; {{de}}. {{fr}}.” When he rescues you, give him the credit—every bit of praise.`, sw: [
    ['yo','pè mí ní ọjọ́ ìṣòro','call me in the day of trouble'], ['he','ukraeni beyom tzarah achaltzekha','call on me in trouble; I will rescue you'], ['pcm','call me when wahala land','call me when trouble arrives'], ['de','ich rette dich dann ehrst du mich','I rescue you, then you honor me'], ['fr','invoque-moi au jour de détresse','call on me in the day of distress'],
  ] },
  { text: `Then God turns to the wicked: “{{he}}? {{pcm}}? {{yo}}; {{de}}? {{ig}}?” Reciting his covenant while defying it—let's be real, that is rebellion.`, sw: [
    ['he','velarasha amar Elohim mah lekha','but to the wicked God says: what right have you'], ['pcm','why you dey quote my covenant','why do you quote my covenant'], ['yo','kí ló dé tí o ń sọ òfin mi','why do you recite my statutes'], ['de','warum sprichst du von meinem Bund','why do you speak of my covenant'], ['ig','gịnị mere ị ji ekwu ọgbụgba ndụ m','why do you speak of my covenant'],
  ] },
  { text: `“{{he}}—{{pcm}}. {{yo}}; {{de}}. {{ha}}.” God's words are behind your back while you act like you speak for him.`, sw: [
    ['he','veata saneta musar vatashlekh devarai','you hate instruction and throw away my words'], ['pcm','you hate correction throw my word away','you hate correction and discard my word'], ['yo','o kọ́ ẹ̀kọ́ mi sílẹ̀','you reject my instruction'], ['de','du wirfst meine Worte hinter dich','you throw my words behind you'], ['ha','ka ƙi karɓar koyarwa','you refuse to receive instruction'],
  ] },
  { text: `“{{pcm}}; {{he}}. {{yo}}—{{de}}. {{jam}}.” You sign off on theft and stand with adulterers—God names both, no dodge.`, sw: [
    ['pcm','you see thief you join am','you see a thief and join him'], ['he','im raita ganav vatiretzu imo','when you saw a thief you approved of him'], ['yo','o fọwọ́ sí olè náà','you approve of that thief'], ['de','mit Ehebrechern machst du gemeinsame Sache','you make common cause with adulterers'], ['jam','Yuh link up wid thief','you join a thief'],
  ] },
  { text: `“{{pcm}}; {{yo}}. {{he}}—{{de}}. {{es}}.” Your mouth gives evil the mic, and your tongue spins lies.`, sw: [
    ['pcm','your mouth dey spill bad things','your mouth pours out evil things'], ['yo','ahọ́n rẹ ń hun ẹ̀tàn','your tongue weaves deceit'], ['he','hapeh shelkha medaber ra','your mouth speaks evil'], ['de','deine Zunge webt den Betrug','your tongue weaves deceit'], ['es','tu lengua trama engaños','your tongue plots deceit'],
  ] },
  { text: `“{{pcm}}; {{yo}}. {{he}}—{{de}}. {{sw}}.” Your target is your own mother's son, your own flesh.`, sw: [
    ['pcm','you sit dey drag your own brother','you sit and slander your own brother'], ['yo','o ń sọ̀rọ̀ ìbàjẹ́ nípa arákùnrin rẹ','you speak harmful words about your brother'], ['he','beachikha tedaber ben imekha','you speak against your brother, your mother’s son'], ['de','du verleumdest den Sohn deiner Mutter','you slander your mother’s son'], ['sw','unamsingizia ndugu yako','you slander your brother'],
  ] },
  { text: `“{{pcm}}; {{yo}}—{{he}}. But now I rebuke you and {{de}}. {{fr}}.” God's silence was never approval; he puts every deed in the open.`, sw: [
    ['pcm','I keep quiet you think we same','I was silent and you thought we were alike'], ['yo','mo dákẹ́ o rò pé a jọra','I was silent and you thought we were alike'], ['he','dimita heyot ehyeh kamokha','you thought I was altogether like you'], ['de','ich stelle dir alles vor Augen','I set everything before your eyes'], ['fr','tu pensais que je te ressemblais','you thought I was like you'],
  ] },
  { text: `“{{he}}—{{yo}}. {{pcm}}; {{de}}. {{ig}}.” Those forgetting God need to hear the warning now; after his judgment, no rescuer remains.`, sw: [
    ['he','binu na zot shocheche Eloah','consider this, you who forget God'], ['yo','ẹ rántí Ọlọ́run kí ẹ tó pẹ́','remember God before it is too late'], ['pcm','make una think well before I tear una','consider carefully before I tear you apart'], ['de','niemand wird euch dann retten','no one will then rescue you'], ['ig','chee echiche ndị chefuru Chineke','consider this, you who forgot God'],
  ] },
  { text: `“{{he}}: {{pcm}}. {{yo}}; {{de}}—and to that person I will show my salvation. {{ha}}.” Bring real thanks—that honors God. Set your steps right and he will show you his rescue.`, sw: [
    ['he','zoveach todah yekhabbedaneni vesam derekh','one who offers thanksgiving honors me; one who orders a way'], ['pcm','when you bring thanks you honor me','when you bring thanks you honor me'], ['yo','ẹni tí ń fi ọpẹ́ bọ́ mi','the one who honors me with thanksgiving'], ['de','wer seinen Weg ordnet sieht Rettung','whoever orders their way sees salvation'], ['ha','mai godiya yana ɗaukaka ni','the thankful one glorifies me'],
  ] },
];

if (rows.length !== 23) throw new Error(`Psalm 50 draft incomplete: ${rows.length}/23 verses`);
writePsalmsDraft(50, rows, 'saved bible.zip Psalm 50 (23 verses)');
