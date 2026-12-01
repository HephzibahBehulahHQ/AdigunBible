import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

// Each row follows the saved Psalm 50 source. God speaks directly in verses 7–23.
const rows = [
  { text: `The Mighty One—God, the LORD—has spoken: {{he}}. His call goes global, for real: {{pcm}} across {{fr}}, from {{yo}} straight through {{de}}.`, sw: [
    ['he','El Elohim Adonai dibber','the Mighty One, God, the LORD has spoken'], ['pcm','don call di whole earth','has called the whole earth'], ['yo','ibi tí oòrùn ti ń yọ','where the sun rises'], ['de','bis die Sonne untergeht','until the sun sets'], ['fr','la terre entière','the whole earth'],
  ] },
  { text: `From Zion, beauty at its peak—{{yo}}—God's light breaks out, highkey: {{pcm}}, {{de}}, {{he}}, {{ig}}.`, sw: [
    ['yo','látinú Síónì ẹwà pípé','from Zion, perfection of beauty'], ['he','mi Tziyon mikhlal yofi','from Zion, perfection of beauty'], ['pcm','God dey shine bright','God shines brightly'], ['de','Gott strahlt aus Zion','God shines from Zion'], ['ig','ìhè si na Zaịọn pụta','light comes out of Zion'],
  ] },
  { text: `Our God is coming—no silent mode, for real: {{pcm}}, {{he}}. Before him, fire devours: {{yo}}, {{ha}}; around him, the storm rages: {{de}}.`, sw: [
    ['pcm','E dey come, e no go keep quiet','he is coming and will not stay silent'], ['he','Eloheinu yavo ve lo yecherash','our God comes and will not be silent'], ['yo','iná ń jó kíkankíkan níwájú rẹ̀','fire burns fiercely before him'], ['de','Sturm tobt rings um ihn','storm rages all around him'], ['ha','wuta tana gabansa','fire is before him'],
  ] },
  { text: `He calls heaven above and earth below—{{he}}, {{yo}}, {{pcm}}—and the judgment lands on his own people, for real: {{de}}, {{jam}}.`, sw: [
    ['he',"yikra el hashamayim me'al",'he calls to the heavens above'], ['pcm','e go call heaven and earth together','he will call heaven and earth together'], ['yo','pe ọ̀run àti ayé','call heaven and earth'], ['de','er richtet sein Volk','he judges his people'], ['jam','Him judge him own people','he judges his own people'],
  ] },
  { text: `God calls, “Bring my faithful ones here—{{yo}}, {{he}}—the ones who locked in covenant with me by sacrifice. {{pcm}}; {{de}}; {{fr}}.”`, sw: [
    ['pcm','Bring my people wey make covenant','gather my people who made covenant'], ['yo','kó àwọn ènìyàn májẹ̀mú mi jọ','gather my covenant people'], ['he','isfu li chasidai koretei briti','gather to me my faithful ones who made my covenant'], ['de','versammelt mein Bundesvolk zu mir','gather my covenant people to me'], ['fr','rassemble mon peuple lié par alliance','gather my people bound by covenant'],
  ] },
  { text: `Heaven speaks up: {{yo}}; it {{pcm}}—{{de}}. {{he}}: God himself is Judge. {{ig}}. Selah.`, sw: [
    ['yo','ọ̀run kéde òdodo rẹ̀','the heavens declare his righteousness'], ['pcm','dey announce say God just','announce that God is just'], ['he','ki Elohim shofet hu','for God himself is judge'], ['de','der Himmel verkündet seine Gerechtigkeit','the heavens proclaim his righteousness'], ['ig','Chineke bụ onye ikpe','God is judge'],
  ] },
  { text: `God says, “My people, listen up—{{he}}, {{yo}}, {{ha}}. Israel, I testify against you: {{pcm}}, {{de}}. I am God, your God.”`, sw: [
    ['he',"shim'ah ammi va'adabberah Yisrael",'hear, my people; I will speak, O Israel'], ['yo','gbọ́ mi ìwọ Ísírẹ́lì','hear me, O Israel'], ['pcm','I go testify against una','I will testify against you'], ['de','ich bezeuge gegen dich','I testify against you'], ['ha','Ku ji ya mutanena','hear, O my people'],
  ] },
  { text: `“Your burnt offerings keep showing up before me—{{de}}. Let's be clear: I'm not calling you out over those sacrifices—{{pcm}}, {{yo}}, {{he}}, {{jam}}.”`, sw: [
    ['pcm','no be your sacrifice I dey blame','I am not rebuking you for your sacrifices'], ['yo','èmi kì í bá ọ wí nítorí ẹbọ','I do not rebuke you because of sacrifices'], ['de','deine Opfer stehen stets vor mir','your offerings are continually before me'], ['he','lo al zevacheikha ochichekha','I do not rebuke you for your sacrifices'], ['jam','Mi nah call yuh out fi yuh sacrifice dem','I am not rebuking you for your sacrifices'],
  ] },
  { text: `“I'm not taking a bull from your house—{{he}}, {{pcm}}, {{yo}}. Goat from your fold? Same answer: {{de}}, {{fr}}.”`, sw: [
    ['he','lo ekach mibeitekha par','I will take no bull from your house'], ['pcm','I no go carry your bull comot your house','I will not take a bull from your house'], ['yo','èmi kò ní gba akọ màlúù rẹ','I will not take your bull'], ['de','auch keine Böcke aus deinem Stall','nor any goats from your fold'], ['fr','pas de bouc de ton enclos','no goat from your fold'],
  ] },
  { text: `“Every forest creature is already mine—{{he}}, {{yo}}, {{pcm}}. The cattle across a thousand hills? {{de}}. {{ig}}.”`, sw: [
    ['he',"ki li kol chayto ya'ar",'for every beast of the forest is mine'], ['yo','gbogbo ẹranko igbó jẹ́ tèmi','all forest animals are mine'], ['pcm','every bush animal na my own','every forest animal is mine'], ['de','das Vieh auf tausend Hügeln gehört mir','the cattle on a thousand hills belong to me'], ['ig','anụ ọhịa niile bụ nke m','all wild animals are mine'],
  ] },
  { text: `“Mountain birds? I know every last one—{{pcm}}, {{he}}, {{ha}}, {{yo}}. Wild creatures out in the fields? {{de}}. Mine too, every one.”`, sw: [
    ['he','yadati kol of harim','I know every bird of the mountains'], ['pcm','I sabi every bird for mountain','I know every mountain bird'], ['yo','mo mọ gbogbo ẹyẹ òkè','I know every bird of the mountains'], ['de','alle wilden Tiere gehören mir','all wild animals belong to me'], ['ha','na san tsuntsayen duwatsu','I know the birds of the mountains'],
  ] },
  { text: `“Even if I were hungry, I wouldn't tell you—{{pcm}}. This whole world, every last thing in it, is mine: {{yo}}, {{he}}, {{de}}, {{jam}}.”`, sw: [
    ['pcm','I no go tell you','I would not tell you'], ['yo','ayé àti ohun gbogbo inú rẹ̀ jẹ́ tèmi','the world and all within it are mine'], ['he','ki li tevel umeloah','for the world and its fullness are mine'], ['de','die Welt und ihre Fülle gehören mir','the world and its fullness belong to me'], ['jam','Di whole world belong to mi','the whole world belongs to me'],
  ] },
  { text: `“Do you really think I eat bulls? {{he}}—{{pcm}}? Drink goat blood? {{yo}}? {{de}}, {{es}}?”`, sw: [
    ['he','ha okhal besar abirim','would I eat the flesh of bulls'], ['pcm','you think say I dey chop bull','do you think I eat bull meat'], ['yo','ṣé èmi ń mu ẹ̀jẹ̀ ewúrẹ́','would I drink the blood of goats'], ['de','esse ich Fleisch von Stieren','do I eat the flesh of bulls'], ['es','comería carne de toros','would I eat bull meat'],
  ] },
  { text: `“Bring me thanksgiving—{{yo}}, {{sw}}. What you vowed to the Most High, pay it: {{de}}. {{pcm}}; {{he}}. Keep your word before me.”`, sw: [
    ['yo','fi ọpẹ́ rúbọ sí Ọlọ́run','offer thanksgiving to God'], ['he','zevach lelohim todah veshalem neder','offer God thanks and fulfill your vow'], ['pcm','bring thanks come pay wetin you promise','bring thanksgiving and fulfill what you promised'], ['de','erfülle deine Gelübde dem Höchsten','fulfill your vows to the Most High'], ['sw','mtolee Mungu sadaka ya shukrani','offer God a sacrifice of thanksgiving'],
  ] },
  { text: `“Trouble comes? {{pcm}}—{{yo}}, {{fr}}. {{he}}; {{de}}. Call me, and when I rescue you, give me glory.”`, sw: [
    ['yo','pè mí ní ọjọ́ ìṣòro','call me in the day of trouble'], ['he','ukraeni beyom tzarah achaltzekha','call on me in trouble; I will rescue you'], ['pcm','call me when wahala land','call me when trouble arrives'], ['de','ich rette dich, dann ehrst du mich','I rescue you, then you honor me'], ['fr','invoque-moi au jour de détresse','call on me in the day of distress'],
  ] },
  { text: `God turns to the wicked: “{{he}}—what business do you have declaring my statutes or carrying my covenant in your mouth? {{pcm}}; {{yo}}, {{de}}, {{ig}}?”`, sw: [
    ['he','velarasha amar Elohim mah lekha','but to the wicked God says: what right have you'], ['pcm','why you dey quote my covenant','why do you quote my covenant'], ['yo','kí ló dé tí o ń sọ òfin mi','why do you recite my statutes'], ['de','warum sprichst du von meinem Bund','why do you speak of my covenant'], ['ig','gịnị mere ị ji ekwu ọgbụgba ndụ m','why do you speak of my covenant'],
  ] },
  { text: `“You hate correction—{{ha}}, {{yo}}—and my words end up behind your back: {{pcm}}, {{de}}. {{he}}.”`, sw: [
    ['he','veata saneta musar vatashlekh devarai','you hate instruction and throw away my words'], ['pcm','you don throw my words for your back','you have cast my words behind you'], ['yo','o kọ́ ẹ̀kọ́ mi sílẹ̀','you reject my instruction'], ['de','du wirfst meine Worte hinter dich','you throw my words behind you'], ['ha','ka ƙi karɓar koyarwa','you refuse to receive instruction'],
  ] },
  { text: `“That thief? {{pcm}}—{{he}}, {{yo}}, {{jam}}. And the adulterers? {{de}}. That's the crowd you chose.”`, sw: [
    ['pcm','you bin see thief you side with am','you saw a thief and sided with him'], ['he','im raita ganav vatiretzu imo','when you saw a thief you approved of him'], ['yo','o fọwọ́ sí olè náà','you approve of that thief'], ['de','mit Ehebrechern machst du gemeinsame Sache','you make common cause with adulterers'], ['jam','Yuh side wid di thief','you side with the thief'],
  ] },
  { text: `“Your mouth? {{pcm}}; your tongue? {{yo}}. {{he}}—{{de}}, {{es}}. Evil talk and deceit have the mic.”`, sw: [
    ['pcm','your mouth dey spill bad things','your mouth pours out evil things'], ['yo','ahọ́n rẹ ń hun ẹ̀tàn','your tongue weaves deceit'], ['he','hapeh shelkha medaber ra','your mouth speaks evil'], ['de','deine Zunge webt den Betrug','your tongue weaves deceit'], ['es','tu lengua trama engaños','your tongue plots deceit'],
  ] },
  { text: `“There you sit—{{pcm}}—and the one you tear down is your mother's very son. {{yo}}; {{he}}—{{de}}, {{sw}}.”`, sw: [
    ['pcm','you sit dey drag your own brother','you sit and slander your own brother'], ['yo','o ń sọ̀rọ̀ ìbàjẹ́ nípa arákùnrin rẹ','you speak harmful words about your brother'], ['he','beachikha tedaber ben imekha','you speak against your brother, your mother’s son'], ['de','du verleumdest den Sohn deiner Mutter','you slander your mother’s son'], ['sw','unamsingizia ndugu yako','you slander your brother'],
  ] },
  { text: `“You did all this while {{pcm}}—{{yo}}. You imagined I was like you: {{he}}, {{fr}}. Now I confront you; {{de}}. I lay each charge before your eyes.”`, sw: [
    ['pcm','I bin keep quiet you bin think say we be same','I was silent and you thought we were alike'], ['yo','mo dákẹ́ o rò pé a jọra','I was silent and you thought we were alike'], ['he','dimita heyot ehyeh kamokha','you thought I was altogether like you'], ['de','ich lege dir deine Taten der Reihe nach vor Augen','I lay your deeds in order before your eyes'], ['fr','tu pensais que je te ressemblais','you thought I was like you'],
  ] },
  { text: `“You who have forgotten God, take this seriously—{{he}}, {{ig}}, {{yo}}. {{pcm}}—or I will tear you apart. {{de}}.”`, sw: [
    ['he','binu na zot shocheche Eloah','consider this, you who forget God'], ['yo','ẹ ronú sí èyí ẹ̀yin tí ẹ ń gbàgbé Ọlọ́run','consider this, you who forget God'], ['pcm','Make una think well before I tear una','consider carefully before I tear you apart'], ['de','Niemand wird euch dann retten','no one will then rescue you'], ['ig','Tụgharịanụ uche na nke a unu ndị na-echefu Chineke','consider this, you who forget God'],
  ] },
  { text: `“Who honors me? The one who brings thanksgiving—{{pcm}}, {{yo}}, {{ha}}. Whoever sets their path right—{{de}}, {{he}}—I will show them God's salvation, for real.”`, sw: [
    ['he','zoveach todah yekhabbedaneni vesam derekh','one who offers thanksgiving honors me; one who orders a way'], ['pcm','wen you bring thanks you dey honor me','when you bring thanks, you honor me'], ['yo','ẹni tí ń fi ọpẹ́ bọ mi','the one who offers me thanksgiving'], ['de','Wer seinen Weg ordnet, dem zeige ich Gottes Heil','whoever sets their way right, I will show them God’s salvation'], ['ha','mai miƙa godiya yana ɗaukaka ni','one who offers thanks glorifies me'],
  ] },
];

if (rows.length !== 23) throw new Error(`Psalm 50 draft incomplete: ${rows.length}/23 verses`);
writePsalmsDraft(50, rows, 'saved bible.zip Psalm 50 (23 verses)');
