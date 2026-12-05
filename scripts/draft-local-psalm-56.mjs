import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `God, {{pcm}}; people {{yo}} day after day. {{de}}—they press me hard, {{he}}. {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm','abeg show me mercy','please show me mercy'], ['yo','ń fẹ́ gbé mi mì','want to swallow me up'], ['de','kämpfen täglich gegen mich','fight against me daily'], ['he','choneni Elohim ki sheafani enosh','be gracious to me God for man would swallow me up'], ['fr','ils m’oppressent chaque jour','they oppress me every day'], ['ig','ha na-alụso m ọgụ kwa ụbọchị','they fight against me every day'], ['ha','ka yi mini jinƙai','show me mercy'],
  ] },
  { text: `Most High, {{pcm}}; {{yo}}. {{de}}—so many are fighting me, {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','dem dey swallow me daily','they try to swallow me daily'], ['yo','ọ̀pọ̀ ń bá mi jà','many fight against me'], ['de','viele kämpfen gegen mich','many fight against me'], ['he','sheafu shorerai kol hayom rabbim lochamim li','my adversaries would swallow me daily; many fight against me'], ['ig','ọtụtụ na-alụso m ọgụ','many fight against me'], ['ha','makiya suna da yawa','my enemies are many'], ['jam','Nuff enemies fight mi daily','many enemies fight me daily'],
  ] },
  { text: `When {{pcm}}, God, {{yo}}. {{de}}; {{he}}. Right then I put my trust in you. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','fear dey grip me','fear grips me'], ['yo','èmi yóò gbẹ́kẹ̀ lé ọ','I will put my trust in you'], ['de','wenn ich Angst habe','when I am afraid'], ['he','yom ira ani eleikha evtach','when I am afraid I will trust in you'], ['fr','je me confie en toi','I trust in you'], ['ha','idan na ji tsoro','when I am afraid'], ['es','confiaré en ti','I will trust in you'],
  ] },
  { text: `I {{pcm}} and praise his word; {{yo}}. {{de}}—what can mere flesh do to me? {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','dey trust God with my whole chest','trust God wholeheartedly'], ['yo','ń yin ọ̀rọ̀ rẹ̀','praise his word'], ['de','ich fürchte Menschen nicht','I do not fear people'], ['he','be-Elohim ahalel devaro lo ira','in God I praise his word; I will not fear'], ['ig','gịnị ka mmadụ ga-eme m','what can a person do to me'], ['ha','ina yabon maganarsa','I praise his word'], ['jam','Mi nah fear mere flesh','I do not fear mere flesh'],
  ] },
  { text: `Every day they {{pcm}}; {{yo}}. {{de}}—their plans all lean evil against me, {{he}}. {{fr}}; {{ig}}; {{sw}}.`, sw: [
    ['pcm','dey twist my words','twist my words'], ['yo','ń yí ọ̀rọ̀ mi padà','twist my words around'], ['de','denken Böses gegen mich','think evil against me'], ['he','kol hayom devarai yeatzevu alai machshevotam lara','all day they distort my words; all their thoughts are against me for evil'], ['fr','ils déforment mes paroles','they distort my words'], ['ig','echiche ha dị njọ megide m','their thoughts are evil against me'], ['sw','wanapotosha maneno yangu','they distort my words'],
  ] },
  { text: `{{pcm}}, then hide. {{yo}}; {{de}}—watching my every step while waiting for my life, {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','dem gather together against me','they gather together against me'], ['yo','ń tọ́pa ìṣísẹ̀ mi','track my steps'], ['de','lauern auf mein Leben','lie in wait for my life'], ['he','yaguru yitzponu hemah akevai yishmoru','they gather and hide, watching my steps'], ['ig','ha na-eche ndụ m','they wait for my life'], ['ha','suna lura da sawuna','they watch my footsteps'], ['jam','Dem hide an watch mi steps','they hide and watch my steps'],
  ] },
  { text: `Can they {{pcm}} through evil? God, {{yo}} in anger; {{de}}. {{he}}—let wrongdoing face judgment. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','escape by wicked ways','escape by wicked means'], ['yo','sọ àwọn ènìyàn sílẹ̀','cast down the peoples'], ['de','stürze die Völker im Zorn','cast down the peoples in anger'], ['he','al aven pallet lamo beaf horid amim Elohim','shall they escape by wickedness; in anger bring down the peoples, God'], ['fr','renverse les peuples','overthrow the peoples'], ['ha','ka saukar da al’ummai','bring down the peoples'], ['es','derriba a los pueblos','cast down the peoples'],
  ] },
  { text: `You {{pcm}}, God, every wandering step. {{yo}}; {{de}}—are my tears not written in your book? {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','dey count my wanderings','count my wanderings'], ['yo','kó omijé mi sínú ìgò rẹ','put my tears in your bottle'], ['de','meine Tränen stehen im Buch','my tears are recorded in the book'], ['he','nodi safarta atah simah dimati venodekha','you counted my wanderings; put my tears in your bottle'], ['ig','dekọọ anya mmiri m n’akwụkwọ gị','record my tears in your book'], ['ha','ka sa hawayena cikin kwalbarka','put my tears in your bottle'], ['jam','Yuh count mi wandering steps','you count my wandering steps'],
  ] },
  { text: `When I {{pcm}}, my enemies {{yo}}. {{de}}—God is for me, that much I know, {{he}}. {{fr}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','cry call out to you','cry out to you'], ['yo','wọn yóò padà sẹ́yìn','they will turn back'], ['de','Gott steht auf meiner Seite','God stands on my side'], ['he','az yashuvu oyevai achor yom ekra','then my enemies will turn back when I cry'], ['fr','Dieu est pour moi','God is for me'], ['ha','Allah yana tare da ni','God is with me'], ['sw','Mungu yuko upande wangu','God is on my side'],
  ] },
  { text: `In God, {{pcm}}; in the Lord, {{yo}}. {{de}}—his word gets my praise twice over, {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','I go praise im word','I will praise his word'], ['yo','ń yìn ọ̀rọ̀ Olúwa','I praise the Lord’s word'], ['de','lobe ich sein Wort','I praise his word'], ['he','be-Elohim ahalel davar ba-Adonai ahalel davar','in God I praise the word; in the Lord I praise the word'], ['ig','ana m eto okwu ya','I praise his word'], ['ha','ina yabon maganarsa','I praise his word'], ['jam','Mi praise di Lord word','I praise the Lord’s word'],
  ] },
  { text: `I {{pcm}}; {{yo}}. {{de}}—what can any person do to me? {{he}}. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','dey trust God with all my heart','trust God wholeheartedly'], ['yo','èmi kì yóò bẹ̀rù','I will not be afraid'], ['de','was kann ein Mensch tun','what can a person do'], ['he','be-Elohim batachti lo ira mah yaaseh adam li','in God I trust; I will not fear what man may do to me'], ['fr','je n’aurai pas peur','I will not be afraid'], ['ig','agaghị m atụ egwu mmadụ','I will not fear people'], ['jam','Mi nah fear people','I do not fear people'],
  ] },
  { text: `God, {{pcm}}; I owe you vows. {{yo}}; {{de}}—I'll bring the promised thanks, {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','my vows dey on me','my vows are upon me'], ['yo','èmi yóò san ìyìn fún ọ','I will render praise to you'], ['de','dir schulde ich Lob','I owe you praise'], ['he','alai Elohim nedareikha ashalem todot lakh','your vows are upon me, God; I will render thanks to you'], ['ig','aga m enye gị otuto','I will give you praise'], ['ha','zan ba ka yabo','I will praise you'], ['jam','Mi owe yuh praise','I owe you praise'],
  ] },
  { text: `You {{pcm}} from death; {{yo}}? {{de}}—so I may walk before God in the light of the living, {{he}}. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','don rescue my soul','have rescued my soul'], ['yo','ṣé ìwọ yóò gba ẹsẹ̀ mi là kúrò nínú ìṣubú','will you save my feet from falling'], ['de','im Licht der Lebenden gehen','walk in the light of the living'], ['he','ki hitzalta nafshi mimavet halo raglai middechi','for you delivered my soul from death, and my feet from falling'], ['fr','marcher devant Dieu','walk before God'], ['ha','cikin hasken masu rai','in the light of the living'], ['es','caminar ante Dios','walk before God'],
  ] },
];

if (rows.length !== 13) throw new Error(`Psalm 56 draft incomplete: ${rows.length}/13 verses`);
writePsalmsDraft(56, rows, 'saved local Psalm 56 (13 verses)');
