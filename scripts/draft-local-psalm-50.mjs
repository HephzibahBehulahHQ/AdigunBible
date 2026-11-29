import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

// Each row follows the saved Psalm 50 source. God speaks directly in verses 7–23.
const rows = [
  { text: `Hold up—{{he}}. He speaks and {{pcm}}; {{yo}}. The summons sweeps every horizon—{{de}}, {{fr}}. No corner sits outside that call.`, sw: [
    ['he','El Elohim Adonai dibber','the Mighty One, God, the LORD has spoken'], ['pcm','don call di whole earth','has called the whole earth'], ['yo','láti ìlà oòrùn títí dé ìwọ̀ oòrùn','from sunrise to sunset'], ['de','vom Sonnenaufgang bis zum Sonnenuntergang','from sunrise to sunset'], ['fr','du levant au couchant','from sunrise to sunset'],
  ] },
  { text: `{{yo}}—{{he}}. Zion's beauty hits its peak; from there {{pcm}}, {{de}}. {{ig}}.`, sw: [
    ['yo','látinú Síónì ẹwà pípé','from Zion, perfection of beauty'], ['he','mi Tziyon mikhlal yofi','from Zion, perfection of beauty'], ['pcm','God dey shine bright','God shines brightly'], ['de','Gott strahlt aus Zion','God shines from Zion'], ['ig','ìhè si na Zaịọn pụta','light comes out of Zion'],
  ] },
  { text: `{{he}}—our God {{pcm}}. Fire hits first—{{yo}}—and it devours. Around him, {{de}}; {{ha}}.`, sw: [
    ['pcm','dey come no keep quiet','is coming and will not stay silent'], ['he','Eloheinu yavo ve lo yecherash','our God comes and will not be silent'], ['yo','iná ń jó kíkankíkan níwájú rẹ̀','fire burns fiercely before him'], ['de','Sturm tobt rings um ihn','storm rages all around him'], ['ha','wuta tana gabansa','fire is before him'],
  ] },
  { text: `{{he}}; {{pcm}}—{{yo}}. Heaven and earth stand as witnesses when {{de}}; {{jam}}.`, sw: [
    ['he',"yikra el hashamayim me'al",'he calls to the heavens above'], ['pcm','call heaven and earth witness','calls heaven and earth as witnesses'], ['yo','pe ọ̀run àti ayé','call heaven and earth'], ['de','er richtet sein Volk','he judges his people'], ['jam','Him judge him own people','he judges his own people'],
  ] },
  { text: `God calls, “My faithful ones, gather here—{{pcm}}. By sacrifice you made covenant with me. {{yo}}—{{he}}; {{de}}. {{fr}}.”`, sw: [
    ['pcm','bring my people wey make covenant','gather my people who made covenant'], ['yo','kó àwọn ènìyàn májẹ̀mú mi jọ','gather my covenant people'], ['he','isfu li chasidai koretei briti','gather to me my faithful ones who made my covenant'], ['de','versammelt mein Bundesvolk zu mir','gather my covenant people to me'], ['fr','rassemble mon peuple lié par alliance','gather my people bound by covenant'],
  ] },
  { text: `{{yo}}; heaven {{pcm}}. {{de}}; {{he}}. Selah—pause on that: the Judge is God himself. {{ig}}.`, sw: [
    ['yo','ọ̀run kéde òdodo rẹ̀','the heavens declare his righteousness'], ['pcm','dey announce say God just','announce that God is just'], ['he','ki Elohim shofet hu','for God himself is judge'], ['de','der Himmel verkündet seine Gerechtigkeit','the heavens proclaim his righteousness'], ['ig','Chineke bụ onye ikpe','God is judge'],
  ] },
  { text: `God says, “Listen up, my people—{{he}}, {{yo}}. Israel, {{pcm}}; {{de}}. I am God, your own God. {{ha}}.”`, sw: [
    ['he',"shim'ah ammi va'adabberah Yisrael",'hear, my people; I will speak, O Israel'], ['yo','gbọ́ mi ìwọ Ísírẹ́lì','hear me, O Israel'], ['pcm','make una hear my own testimony','hear my own testimony'], ['de','ich bezeuge gegen dich','I testify against you'], ['ha','Ku ji ya mutanena','hear, O my people'],
  ] },
  { text: `God says, “Sacrifices? Burnt offerings? I am not calling you out for either—{{pcm}}; {{yo}}. {{de}}—{{he}}. They stay before me, always. {{jam}}.”`, sw: [
    ['pcm','no be your sacrifice I dey blame','I am not rebuking you for your sacrifices'], ['yo','èmi kì í bá ọ wí nítorí ẹbọ','I do not rebuke you because of sacrifices'], ['de','deine Opfer stehen stets vor mir','your offerings are continually before me'], ['he','lo al zevacheikha ochichekha','I do not rebuke you for your sacrifices'], ['jam','Mi nah call yuh out fi yuh sacrifice dem','I am not rebuking you for your sacrifices'],
  ] },
  { text: `“{{he}}—{{pcm}}; {{yo}}. Nor a goat from your fold: {{de}}; {{fr}}. I won't take a single one.”`, sw: [
    ['he','lo ekach mibeitekha par','I will take no bull from your house'], ['pcm','I no go carry your bull comot your house','I will not take a bull from your house'], ['yo','èmi kò ní gba akọ màlúù rẹ','I will not take your bull'], ['de','auch keine Böcke aus deinem Stall','nor any goats from your fold'], ['fr','pas de bouc de ton enclos','no goat from your fold'],
  ] },
  { text: `“Why would I take them? {{he}}; {{yo}}. {{pcm}}—and {{de}}. {{ig}}.”`, sw: [
    ['he',"ki li kol chayto ya'ar",'for every beast of the forest is mine'], ['yo','gbogbo ẹranko igbó jẹ́ tèmi','all forest animals are mine'], ['pcm','every bush animal na my own','every forest animal is mine'], ['de','das Vieh auf tausend Hügeln gehört mir','the cattle on a thousand hills belong to me'], ['ig','anụ ọhịa niile bụ nke m','all wild animals are mine'],
  ] },
  { text: `“{{he}}; {{pcm}}. {{yo}}. And those wild creatures out in the fields? {{de}}. {{ha}}. They belong to me too.”`, sw: [
    ['he','yadati kol of harim','I know every bird of the mountains'], ['pcm','I sabi every bird for mountain','I know every mountain bird'], ['yo','mo mọ gbogbo ẹyẹ òkè','I know every bird of the mountains'], ['de','alle wilden Tiere gehören mir','all wild animals belong to me'], ['ha','na san tsuntsayen duwatsu','I know the birds of the mountains'],
  ] },
  { text: `“If I were hungry, {{pcm}}; {{he}}. {{yo}}—{{de}}. {{jam}}.”`, sw: [
    ['pcm','I no go tell you','I would not tell you'], ['yo','ayé àti ohun gbogbo inú rẹ̀ jẹ́ tèmi','the world and all within it are mine'], ['he','ki li tevel umeloah','for the world and its fullness are mine'], ['de','die Welt und ihre Fülle gehören mir','the world and its fullness belong to me'], ['jam','Di whole world belong to mi','the whole world belongs to me'],
  ] },
  { text: `“You really think I eat like that? {{he}}? {{pcm}}? {{yo}}? {{de}}? {{es}}?”`, sw: [
    ['he','ha okhal besar abirim','would I eat the flesh of bulls'], ['pcm','you think say I dey chop bull','do you think I eat bull meat'], ['yo','ṣé èmi ń mu ẹ̀jẹ̀ ewúrẹ́','would I drink the blood of goats'], ['de','esse ich Fleisch von Stieren','do I eat the flesh of bulls'], ['es','comería carne de toros','would I eat bull meat'],
  ] },
  { text: `“{{yo}}—{{he}}. {{pcm}}; {{de}}. {{sw}}. Bring your thanks to me and make good on your vows to the Most High.”`, sw: [
    ['yo','fi ọpẹ́ rúbọ sí Ọlọ́run','offer thanksgiving to God'], ['he','zevach lelohim todah veshalem neder','offer God thanks and fulfill your vow'], ['pcm','bring thanks come fulfill your vow','bring thanksgiving and fulfill your vow'], ['de','erfülle deine Gelübde dem Höchsten','fulfill your vows to the Most High'], ['sw','mtolee Mungu sadaka ya shukrani','offer God a sacrifice of thanksgiving'],
  ] },
  { text: `“Trouble comes? {{yo}}—{{he}}. {{pcm}}; {{de}}. {{fr}}. Call me; I will pull you through, and you will give me glory.”`, sw: [
    ['yo','pè mí ní ọjọ́ ìṣòro','call me in the day of trouble'], ['he','ukraeni beyom tzarah achaltzekha','call on me in trouble; I will rescue you'], ['pcm','call me when wahala land','call me when trouble arrives'], ['de','ich rette dich dann ehrst du mich','I rescue you, then you honor me'], ['fr','invoque-moi au jour de détresse','call on me in the day of distress'],
  ] },
  { text: `Then God calls out the wicked: “What business do you have reciting my statutes? {{he}}? {{pcm}}? {{yo}}; {{de}}? {{ig}}?”`, sw: [
    ['he','velarasha amar Elohim mah lekha','but to the wicked God says: what right have you'], ['pcm','why you dey quote my covenant','why do you quote my covenant'], ['yo','kí ló dé tí o ń sọ òfin mi','why do you recite my statutes'], ['de','warum sprichst du von meinem Bund','why do you speak of my covenant'], ['ig','gịnị mere ị ji ekwu ọgbụgba ndụ m','why do you speak of my covenant'],
  ] },
  { text: `“{{he}}—{{pcm}}. {{yo}}; {{de}}. {{ha}}.”`, sw: [
    ['he','veata saneta musar vatashlekh devarai','you hate instruction and throw away my words'], ['pcm','you hate correction throw my word away','you hate correction and discard my word'], ['yo','o kọ́ ẹ̀kọ́ mi sílẹ̀','you reject my instruction'], ['de','du wirfst meine Worte hinter dich','you throw my words behind you'], ['ha','ka ƙi karɓar koyarwa','you refuse to receive instruction'],
  ] },
  { text: `“{{pcm}}; {{he}}. {{yo}}—{{de}}. {{jam}}. Theft gets your nod; adultery gets your company.”`, sw: [
    ['pcm','you bin see thief you side with am','you saw a thief and sided with him'], ['he','im raita ganav vatiretzu imo','when you saw a thief you approved of him'], ['yo','o fọwọ́ sí olè náà','you approve of that thief'], ['de','mit Ehebrechern machst du gemeinsame Sache','you make common cause with adulterers'], ['jam','Yuh side wid di thief','you side with the thief'],
  ] },
  { text: `“{{pcm}}; {{yo}}. {{he}}—{{de}}. {{es}}. You hand your mouth to evil and let your tongue spin deceit.”`, sw: [
    ['pcm','your mouth dey spill bad things','your mouth pours out evil things'], ['yo','ahọ́n rẹ ń hun ẹ̀tàn','your tongue weaves deceit'], ['he','hapeh shelkha medaber ra','your mouth speaks evil'], ['de','deine Zunge webt den Betrug','your tongue weaves deceit'], ['es','tu lengua trama engaños','your tongue plots deceit'],
  ] },
  { text: `“{{pcm}}; {{yo}}. {{he}}—{{de}}. {{sw}}. You sit there tearing down your own brother—your own mother's son.”`, sw: [
    ['pcm','you sit dey drag your own brother','you sit and slander your own brother'], ['yo','o ń sọ̀rọ̀ ìbàjẹ́ nípa arákùnrin rẹ','you speak harmful words about your brother'], ['he','beachikha tedaber ben imekha','you speak against your brother, your mother’s son'], ['de','du verleumdest den Sohn deiner Mutter','you slander your mother’s son'], ['sw','unamsingizia ndugu yako','you slander your brother'],
  ] },
  { text: `“You did all that; {{pcm}}; {{yo}}—{{he}}. Now I confront you; {{de}}. {{fr}}.”`, sw: [
    ['pcm','I bin keep quiet you bin think say we be same','I was silent and you thought we were alike'], ['yo','mo dákẹ́ o rò pé a jọra','I was silent and you thought we were alike'], ['he','dimita heyot ehyeh kamokha','you thought I was altogether like you'], ['de','ich stelle dir alles vor Augen','I set everything before your eyes'], ['fr','tu pensais que je te ressemblais','you thought I was like you'],
  ] },
  { text: `“{{he}}—{{yo}}. {{pcm}}; {{de}}. {{ig}}. Hear this, you who forget God, or I will tear you apart and nobody will pull you free.”`, sw: [
    ['he','binu na zot shocheche Eloah','consider this, you who forget God'], ['yo','ẹ ronú sí èyí ẹ̀yin tí ẹ ń gbàgbé Ọlọ́run','consider this, you who forget God'], ['pcm','make una think well before I tear una','consider carefully before I tear you apart'], ['de','niemand wird euch dann retten','no one will then rescue you'], ['ig','Tụgharịanụ uche na nke a unu ndị na-echefu Chineke','consider this, you who forget God'],
  ] },
  { text: `“{{he}}: {{pcm}}. {{yo}}; {{de}}. {{ha}}. Bring me praise and you honor me; set your path right, and I will show you my salvation.”`, sw: [
    ['he','zoveach todah yekhabbedaneni vesam derekh','one who offers thanksgiving honors me; one who orders a way'], ['pcm','when you bring thanks you honor me','when you bring thanks you honor me'], ['yo','ẹni tí ń fi ọpẹ́ bọ mi','the one who offers me thanksgiving'], ['de','wer seinen Weg ordnet sieht Rettung','whoever orders their way sees salvation'], ['ha','mai miƙa godiya yana ɗaukaka ni','one who offers thanks glorifies me'],
  ] },
];

if (rows.length !== 23) throw new Error(`Psalm 50 draft incomplete: ${rows.length}/23 verses`);
writePsalmsDraft(50, rows, 'saved bible.zip Psalm 50 (23 verses)');
