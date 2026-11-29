import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `What a weight off the heart: blessed is the person whose rebellion is forgiven, whose sin is covered—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, mercy changes the whole story. {{fr}}.`, sw: [
    ['pcm','God forgive wrong cover sin bless person','God forgives wrongdoing and covers sin; the person is blessed'],
    ['yo','Alábùkún ni ẹni tí a dárí ẹ̀ṣẹ̀ jì','blessed is the one whose sin is forgiven'],
    ['de','Glücklich wer Vergebung für seine Sünde findet','happy is one who finds forgiveness for sin'],
    ['he','Ashrei nesui fesha kesui chataah','blessed is the one whose transgression is forgiven and sin covered'],
    ['fr','heureux celui dont le péché est pardonné','happy is one whose sin is forgiven'],
  ] },
  { text: `Blessed is the one the LORD does not charge with guilt, with a spirit that is not running a con—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, nothing fake is hiding inside. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God no count guilt for honest person','God does not count guilt against an honest person'],
    ['yo','Olúwa kò ka ẹ̀ṣẹ̀ sí ẹni olóòótọ́','the LORD does not count sin against an honest person'],
    ['de','Der HERR rechnet dem Ehrlichen keine Schuld an','the LORD does not count guilt against the honest'],
    ['he','Ashrei adam lo yachshov Adonai lo avon veein berucho remiyah','blessed is one to whom the LORD counts no guilt and in whose spirit is no deceit'],
    ['ig','Onyenweanyị anaghị agụ onye eziokwu ikpe','the LORD does not count guilt against an honest one'],
    ['jam','God nah count guilt when spirit honest','God does not count guilt when the spirit is honest'],
  ] },
  { text: `When I kept my sin locked inside, my bones felt worn out; I groaned the whole day through—{{he}}. {{pcm}}; {{yo}}; {{de}}. Seriously, silence was draining me. {{ha}}.`, sw: [
    ['pcm','I hide sin bones grow tired','I hid sin; my bones grew weary'],
    ['yo','Mo dákẹ́ egungun mi sì rẹ̀','I stayed silent and my bones grew weary'],
    ['de','Ich schwieg und meine Knochen wurden müde','I was silent and my bones grew weary'],
    ['he','Ki hecherashti balu atzamai beshaagati kol hayom','when I kept silent my bones wore away as I groaned all day'],
    ['ha','na yi shiru ƙasusuwana suka gaji','I was silent; my bones grew weary'],
  ] },
  { text: `Day and night your hand weighed on me; my strength dried up like summer ground. Selah—sit with that—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, I was parched inside. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God hand heavy day and night','God’s hand was heavy day and night'],
    ['yo','Ọwọ́ rẹ wúwo lórí mi ọ̀sán àti alẹ́','your hand weighed on me by day and night'],
    ['de','Deine Hand lag schwer Tag und Nacht','your hand lay heavy by day and night'],
    ['he','Ki yomam valaylah tikhbad alai yadekha','for day and night your hand weighed heavily on me'],
    ['fr','ma force séchait comme en été','my strength dried like in summer'],
    ['jam','Mi strength dry up like summer ground','my strength dried like summer ground'],
  ] },
  { text: `Then I stopped hiding. I told you my sin and said, “I will confess my rebellion to the LORD.” You forgave the guilt of it. Selah—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, confession opened the door to mercy. {{ig}}; {{es}}.`, sw: [
    ['pcm','I confess my sin God forgive me','I confessed my sin; God forgave me'],
    ['yo','Mo jẹ́wọ́ ẹ̀ṣẹ̀ mi Olúwa dárí jì','I confessed my sin; the LORD forgave'],
    ['de','Ich bekannte meine Sünde du vergabst mir','I confessed my sin; you forgave me'],
    ['he','Chatati odiekha vaavoni lo khisiti vatah nasata','I acknowledged my sin, did not hide guilt, and you forgave'],
    ['ig','ekwupụtara m mmehie m ị gbaghaara m','I confessed my sin; you forgave me'],
    ['es','confesé mi pecado y me perdonaste','I confessed my sin and you forgave me'],
  ] },
  { text: `So let every faithful person pray while you may be found. Even when great waters surge, they will not reach that person—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, come to him while the door is open. {{ha}}.`, sw: [
    ['pcm','Faithful people pray flood no reach dem','faithful people pray; the flood will not reach them'],
    ['yo','Ẹni olóòótọ́ gbàdúrà omi púpọ̀ kò dé','the faithful pray; many waters do not reach'],
    ['de','Treue beten große Wasser erreichen sie nicht','the faithful pray; great waters do not reach them'],
    ['he','Al zot yitpalel kol chasid elekha leet metzo','for this every faithful one prays to you while you may be found'],
    ['ha','masu aminci su yi addu’a ruwa ba zai kai su ba','the faithful pray; water will not reach them'],
  ] },
  { text: `You are my hiding place: you keep trouble off me and wrap me round with songs of rescue. Selah—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, safety has a sound now. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God my hiding place save me from trouble','God is my hiding place and saves me from trouble'],
    ['yo','Ìwọ ni ibi ìpamọ́ mi o gbà mí','you are my hiding place; you save me'],
    ['de','Du bist mein Versteck schützt mich vor Not','you are my refuge and protect me from trouble'],
    ['he','Atah seter li mitzar titzreni ronei falet tesoveveni','you are my hiding place, guarding from trouble and surrounding with rescue songs'],
    ['fr','tu es mon refuge dans la détresse','you are my refuge in distress'],
    ['jam','Yuh hide mi surround mi wid rescue song','you hide me and surround me with rescue songs'],
  ] },
  { text: `“I will teach you the road to take—no guessing in the dark. I will guide you with my eye on you”—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, the guidance is close and watchful. {{ig}}.`, sw: [
    ['pcm','I go teach you road guide you','I will teach and guide you on the road'],
    ['yo','Èmi yóò kọ́ ọ ní ọ̀nà tí o lọ','I will teach you the way to go'],
    ['de','Ich lehre dich den Weg und leite dich','I teach you the way and guide you'],
    ['he','Askilekha veorekha bederekh zu telekh iatzah alekha eini','I will instruct and teach your way, with my eye on you'],
    ['ig','aga m akụziri gị ụzọ ị ga eso','I will teach you the way to follow'],
  ] },
  { text: `Do not be a horse or mule that refuses understanding, needing bit and bridle just to be brought near—{{he}}. {{pcm}}; {{yo}}; {{de}}. Let's be real: do not make guidance a wrestling match. {{ha}}.`, sw: [
    ['pcm','No be mule wey need bridle','do not be a mule needing a bridle'],
    ['yo','Má ṣe bí ìbaaka tí a fi ìjá kó','do not be like a mule controlled by a bridle'],
    ['de','Seid nicht wie Maultiere mit Zaumzeug','do not be like mules needing bridles'],
    ['he','Al tihyu kesus kefered ein havin bemeteg varesen','do not be like horse or mule lacking understanding, needing bit and bridle'],
    ['ha','kar ku zama kamar alfadari marar fahimta','do not be like a mule without understanding'],
  ] },
  { text: `The wicked collect sorrow after sorrow, but mercy wraps right around the one who trusts the LORD—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, trust changes what surrounds you. {{fr}}; {{jam}}.`, sw: [
    ['pcm','Bad people get sorrow God mercy surround trust','wicked people have sorrow; God’s mercy surrounds trust'],
    ['yo','Ìbànújẹ́ pọ̀ fún búburú àánú yí olùgbàgbọ́ ká','the wicked suffer much; mercy surrounds the trusting'],
    ['de','Böse leiden viel Vertrauen umgibt Gottes Gnade','the wicked suffer greatly; God’s mercy surrounds trust'],
    ['he','Rabim makhovim larasha vehaboteach bAdonai chesed yesovevenu','many sorrows belong to the wicked; mercy surrounds one trusting the LORD'],
    ['fr','la bonté entoure celui qui espère','mercy surrounds one who hopes'],
    ['jam','Mercy surround dem weh trust di LORD','mercy surrounds those who trust the LORD'],
  ] },
  { text: `You who live right before God, let joy out in the LORD! Every upright heart, shout it loud—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, rejoice without holding back. {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','Righteous people shout joy for God','righteous people shout joy to God'],
    ['yo','Ẹ̀yin olódodo yọ̀ nínú Olúwa ké ayọ̀','righteous ones, rejoice in the LORD and shout joy'],
    ['de','Ihr Gerechten jubelt im HERRN laut','you righteous, rejoice loudly in the LORD'],
    ['he','Simchu vAdonai vegilu tzadikim veharninu kol yishrei lev','be glad in the LORD, righteous ones; shout, all upright hearts'],
    ['ig','ndị ezi omume ṅụrịanụ n’ime Onyenweanyị','righteous ones, rejoice in the LORD'],
    ['ha','masu adalci ku yi murna cikin Ubangiji','righteous ones, rejoice in the LORD'],
    ['sw','wenye haki furahini katika Bwana','righteous ones, rejoice in the LORD'],
  ] },
];

if (rows.length !== 11) throw new Error(`Psalm 32 draft incomplete: ${rows.length}/11 verses`);
writePsalmsDraft(32, rows, 'saved bible.zip Psalm 32 (11 verses)');
