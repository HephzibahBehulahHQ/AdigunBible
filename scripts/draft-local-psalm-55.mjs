import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `God, please don't disappear on this plea—{{pcm}}, {{yo}}. I need you to catch every word I am praying, {{de}}, {{ig}}; {{he}}. {{fr}}, {{ha}}.`, sw: [
    ['pcm','abeg hear my prayer now','please hear my prayer now'], ['yo','má ṣe fi ara rẹ pamọ́','do not hide yourself'], ['de','hör mein Flehen heute','hear my plea today'], ['he','Elohim haazina el tefilati','God give ear to my prayer'], ['fr','ne te cache pas','do not hide yourself'], ['ig','nụrụ ekpere m ugbu a','hear my prayer now'], ['ha','kada ka ɓoye kanka','do not hide yourself'],
  ] },
  { text: `God, lean toward me and answer—{{pcm}}. This isn't quiet pain: I {{yo}} and {{de}}; {{ig}}, {{jam}}. Hear the sound of it, {{he}}, {{fr}}.`, sw: [
    ['pcm','listen to me well','listen to me closely'], ['yo','ń ṣọ̀fọ̀ nínú ẹ̀dùn mi','mourn within my complaint'], ['de','ich stöhne und klage','I groan and complain'], ['he','Elohim hakshiva li vaaneini','God attend to me and answer me'], ['fr','j’agite ma plainte','I voice my complaint restlessly'], ['ig','ana m eti mkpu','I cry out'], ['jam','Mi make noise wid grief','I make noise with grief'],
  ] },
  { text: `That enemy noise is coming straight at me—my enemies {{pcm}}. The wicked {{yo}} and {{de}}; anger is driving their hate, {{fr}}, {{ha}}, {{es}}. {{he}}.`, sw: [
    ['pcm','dey shout threats at me','shout threats at me'], ['yo','ń ni mí lára','oppress me'], ['de','werfen Unrecht auf mich','cast wrongdoing upon me'], ['he','mipnei kol oyev mipnei akat rasha','because of the enemy’s voice and the wicked’s oppression'], ['fr','ils me haïssent avec colère','they hate me with anger'], ['ha','suna tsanata da fushi','they hate me in anger'], ['es','me oprimen los malvados','the wicked oppress me'],
  ] },
  { text: `My heart {{pcm}}—{{de}}. The fear of dying has landed on me, {{yo}}, {{ig}}, {{jam}}; {{he}}. This is happening inside me, {{ha}}.`, sw: [
    ['pcm','dey pain me deep inside','aches deeply within me'], ['yo','ìbẹ̀rù ikú ń bọ̀ lórí mi','the terror of death falls upon me'], ['de','mein Herz bebt in mir','my heart trembles within me'], ['he','libi yachil bekirbi v-eimot mavet','my heart is in anguish within me and the terrors of death fall on me'], ['ig','egwu ọnwụ dakwasịrị m','fear of death has fallen on me'], ['ha','zuciyata tana ciwo a cikina','my heart aches within me'], ['jam','Death fear drop pon mi','terror of death falls on me'],
  ] },
  { text: `Fear {{pcm}}; my whole body {{yo}}. Horror {{de}}, {{fr}}, {{sw}}—it has me overwhelmed, {{ha}}. {{he}}.`, sw: [
    ['pcm','don grip me tight','has gripped me tightly'], ['yo','ń mú mi gbọ̀n','makes me tremble'], ['de','überfällt mich mit Schrecken','overwhelms me with horror'], ['he','yirah varad yavo vi','fear and trembling come upon me'], ['fr','l’horreur me recouvre','horror covers me'], ['ha','tsoro ya mamaye ni','fear has overwhelmed me'], ['sw','hofu imenifunika kabisa','fear has covered me completely'],
  ] },
  { text: `I said, “If only {{pcm}}—{{yo}}. I would {{de}}, {{ig}}, {{ha}}, {{jam}}. Just fly away and finally rest.” {{he}}.`, sw: [
    ['pcm','I fit get wings like dove','I could have wings like a dove'], ['yo','ìyẹ́ bí ti àdàbà','wings like those of a dove'], ['de','weit wegfliegen und ruhen','fly far away and rest'], ['he','mi yiten li ever kayonah','oh that I had wings like a dove'], ['ig','m ga-efepụ zuru ike','I would fly away and rest'], ['ha','zan tashi in huta','I would fly and rest'], ['jam','Mi woulda fly far away','I would fly far away'],
  ] },
  { text: `I would keep going, {{pcm}}, and stay in the wilderness, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{jam}}. {{he}}. Selah.`, sw: [
    ['pcm','wander far far away','wander far away'], ['yo','dúró nínú aginjù tó jìnnà','remain in the far wilderness'], ['de','in der Wüste bleiben','remain in the wilderness'], ['he','ar chik nafod alinu vamidbar','I would wander far and lodge in the wilderness'], ['fr','je resterais au désert','I would stay in the desert'], ['ig','m ga-anọ n’ọzara','I would remain in the wilderness'], ['jam','Mi stay out inna wilderness','I would stay in the wilderness'],
  ] },
  { text: `I would move fast, {{pcm}}, away from that hard wind and storm, {{yo}}, {{de}}, {{fr}}, {{ha}}, {{es}}. {{he}}—I am trying to get clear of the tempest.`, sw: [
    ['pcm','run escape quick quick','escape very quickly'], ['yo','ìjì líle ń bọ̀','a fierce storm is coming'], ['de','dem Sturm schnell entkommen','escape the storm quickly'], ['he','achisha miflat li meruach soa','I would hasten my escape from the raging wind'], ['fr','loin de la tempête','away from the storm'], ['ha','daga guguwar iska','from the windstorm'], ['es','escapar de la tormenta','escape from the storm'],
  ] },
  { text: `Lord, bring them down and split up what they're saying—{{pcm}}, {{yo}}, {{he}}. I've seen this city turn into violence and fights, {{de}}, {{ig}}, {{ha}}, {{jam}}.`, sw: [
    ['pcm','scatter their talk apart','divide their speech'], ['yo','ba ọ̀rọ̀ wọn jẹ́','confound their speech'], ['de','Gewalt und Streit gesehen','seen violence and strife'], ['he','bala Adonai palag leshonam','destroy, Lord, divide their tongues'], ['ig','ime ihe ike dị n’obodo','violence is in the city'], ['ha','na ga tashin hankali','I have seen violence'], ['jam','Strife fill di city','strife fills the city'],
  ] },
  { text: `Day and night they {{pcm}}—{{jam}}. The city walls don't get a break, and inside them sit sorrow and trouble, {{yo}}, {{de}}, {{ig}}. {{he}}; {{fr}}.`, sw: [
    ['pcm','dey circle city walls','circle the city walls'], ['yo','ìbànújẹ́ wà ní àárín rẹ̀','sorrow is within it'], ['de','Unheil wohnt mitten darin','mischief dwells within it'], ['he','yomam valailah yesovevuha al chomoteha','day and night they go about it upon its walls'], ['fr','jour et nuit','day and night'], ['ig','ihe ọjọọ nọ n’etiti ya','evil is in its midst'], ['jam','Dem circle di walls all night','they circle the walls all night'],
  ] },
  { text: `Wickedness has moved right into the center, {{pcm}}, {{sw}}. Out in the streets, lies and deceit never clock out, {{yo}}, {{de}}, {{fr}}, {{ha}}. {{he}}.`, sw: [
    ['pcm','dey live inside city','dwells within the city'], ['yo','ẹ̀tàn kì í kúrò ní ìta rẹ̀','deceit does not leave its streets'], ['de','Betrug bleibt auf ihren Straßen','deceit remains in its streets'], ['he','havot bekirbah lo yamish merchovah toch','wickedness is within it and deceit does not leave its streets'], ['fr','la ruse reste dans ses rues','guile remains in its streets'], ['ha','yaudara tana kan titunanta','deceit is on its streets'], ['sw','uovu umo katikati mwake','wickedness is in its midst'],
  ] },
  { text: `If this were a known enemy throwing insults, I could take it—{{pcm}}, {{ha}}. If a hater {{yo}}—stood over me—I could hide, {{de}}, {{ig}}, {{jam}}. But that isn't the wound here, {{he}}.`, sw: [
    ['pcm','come mock me openly','openly reproached me'], ['yo','gbé ara rẹ̀ ga sí mi','exalted himself against me'], ['de','mich vor ihm verstecken','hide myself from him'], ['he','ki lo oyev yecharfeni vesa','for it was not an enemy reproaching me, which I could bear'], ['ig','m ga-ezo onwe m','I would hide myself'], ['ha','zan iya jurewa hakan','I could bear that'], ['jam','Mi coulda hide from him','I could have hidden from him'],
  ] },
  { text: `But it was you—{{pcm}}. Someone at my own level, my guide, the person I knew, {{yo}}, {{de}}, {{fr}}, {{ha}}. {{he}}. That is why this cuts so deep.`, sw: [
    ['pcm','you wey be my equal','you who were my equal'], ['yo','ẹni tí ń tọ́ mi sọ́nà','one who guided me'], ['de','mein vertrauter guter Freund','my trusted good friend'], ['he','ve-attah enosh ke-erki allufi ume-yudai','but you, a man my equal, my companion and acquaintance'], ['fr','mon compagnon bien connu','my well-known companion'], ['ha','abokina na kusa','my close friend'],
  ] },
  { text: `We weren't strangers; we {{pcm}}, {{es}}. We even walked into God's house together, {{yo}}, {{de}}, {{ig}}, {{ha}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','dey share sweet counsel','shared sweet counsel'], ['yo','rìn lọ sí ilé Ọlọ́run pọ̀','walked together to God’s house'], ['de','gingen gemeinsam zum Gotteshaus','went together to God’s house'], ['he','asher yachdav namtik sod','we sweetened counsel together'], ['ig','anyị jere n’ụlọ Chineke','we went to God’s house'], ['ha','mun shiga gidan Allah tare','we entered God’s house together'], ['jam','Wi walk together to God house','we walked together to God’s house'], ['es','compartíamos dulce consejo','we shared sweet counsel'],
  ] },
  { text: `{{pcm}}, {{fr}}. Let them go down alive into the grave, {{yo}}, {{he}}. Evil isn't passing through; it lives in their homes and among them, {{de}}, {{ig}}, {{jam}}.`, sw: [
    ['pcm','make death catch dem by surprise','may death seize them by surprise'], ['yo','sọ̀kalẹ̀ láàyè sínú ibojì','go down alive into the grave'], ['de','Bosheit wohnt in ihren Häusern','wickedness dwells in their homes'], ['he','yerdu sheol chayyim ki raot bim-guram','let them go down alive to Sheol for evil is in their dwellings'], ['fr','la mort les surprenne','may death surprise them'], ['ig','ihe ọjọọ bi n’etiti ha','evil dwells among them'], ['jam','Evil live inna dem home','evil lives in their homes'],
  ] },
  { text: `Me? I will call on God, {{pcm}}, {{jam}}—and the Lord will save me, {{yo}}, {{de}}, {{ig}}, {{ha}}. {{he}}.`, sw: [
    ['pcm','go call upon God','will call upon God'], ['yo','yóò gbà mí là','will save me'], ['de','der Herr wird mich retten','the Lord will save me'], ['he','ani el Elohim ekra va-Adonai yoshi-eni','I will call upon God and the Lord will save me'], ['ig','Onyenwe anyị ga-azọpụta m','the Lord will save me'], ['ha','Ubangiji zai cece ni','the Lord will save me'], ['jam','Mi call pon God','I call upon God'],
  ] },
  { text: `Evening, morning, noon—it doesn't stop; I {{pcm}}, {{yo}}, {{de}}. He will hear me, {{fr}}, {{ha}}, {{sw}}. {{he}}.`, sw: [
    ['pcm','dey pray and cry loud','pray and cry aloud'], ['yo','ní àárọ̀ àti ọ̀sán','in morning and at noon'], ['de','am Abend klage ich','in the evening I complain'], ['he','erev va-voker ve-tzohorayim asicha','evening, morning, and noon I complain'], ['fr','il entendra ma voix','he will hear my voice'], ['ha','zai ji muryata','he will hear my voice'], ['sw','atasikia sauti yangu','he will hear my voice'],
  ] },
  { text: `There were so many against me, {{de}}, {{ig}}, {{ha}}. Still, he brought my soul out of that fight in peace, {{pcm}}, {{yo}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','don rescue my soul in peace','has rescued my soul in peace'], ['yo','ogun ń bá mi jà','battle was against me'], ['de','viele standen gegen mich','many stood against me'], ['he','padah veshalom nafshi mikrav li','he redeemed my soul in peace from the battle against me'], ['ig','ọtụtụ mmadụ megidere m','many people opposed me'], ['ha','da yawa sun taso mini','many rose against me'], ['jam','God bring mi peace from battle','God brought me peace from battle'],
  ] },
  { text: `God has been there since before all this—{{pcm}}. He hears, and he will bring them low, {{yo}}, {{he}}. Their lives don't seem to change, and they still won't fear him, {{fr}}, {{de}}, {{ig}}, {{jam}}. Selah.`, sw: [
    ['pcm','God dey from long ago','God has abided from long ago'], ['yo','máa fìyà jẹ wọ́n','will afflict them'], ['de','sie fürchten Gott nicht','they do not fear God'], ['he','yishma El veya-anem yoshev kedem','God who abides of old will hear and afflict them'], ['fr','ils ne subissent aucun revers','they suffer no reversal'], ['ig','ha adịghị atụ egwu Chineke','they do not fear God'], ['jam','Dem nah fear God','they do not fear God'],
  ] },
  { text: `He turned on the very people who were at peace with him, {{pcm}}. And the promise between them? He broke it, {{yo}}, {{de}}, {{ig}}, {{ha}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','stretch hand against friends','stretched his hand against friends'], ['yo','ó fọ májẹ̀mú tirẹ̀','he broke his own covenant'], ['de','bricht seinen eigenen Bund','breaks his own covenant'], ['he','shalach yadav bishlomav chilel berito','he stretched out his hands against those at peace with him and broke his covenant'], ['ig','ọ mebiri ọgbụgba ndụ ya','he broke his covenant'], ['ha','ya karya alkawarinsa','he broke his covenant'], ['jam','Him break him own promise','he broke his own promise'],
  ] },
  { text: `His talk came smooth like butter—{{pcm}}; his words even sounded softer than oil, {{de}}. But his heart was at war, {{yo}}, {{fr}}, {{ha}}; those same words cut like unsheathed swords, {{he}}, {{es}}.`, sw: [
    ['pcm','im mouth dey talk sweet sweet','his mouth speaks very sweetly'], ['yo','ogun wà ní ọkàn rẹ̀','war is in his heart'], ['de','klingen sanfter als Öl','sound softer than oil'], ['he','raku devarav mishemen vehema petichot','his words were softer than oil yet drawn swords'], ['fr','la guerre dans son cœur','war in his heart'], ['ha','yaƙi yana cikin zuciyarsa','war is in his heart'], ['es','sus palabras son espadas','his words are swords'],
  ] },
  { text: `Take that weight off your shoulders and put it on the LORD, {{pcm}}. He will keep you standing, {{yo}}, {{he}}, {{jam}}. The righteous won't be knocked loose, {{de}}, {{ig}}, {{ha}}.`, sw: [
    ['pcm','put your wahala for God hand','put your burden in God’s hand'], ['yo','yóò gbé ọ ró','will uphold you'], ['de','lässt Gerechte niemals wanken','never lets the righteous totter'], ['he','hashlekh al Adonai yehavkha ve-hu yekhalkalekha','cast your burden upon the Lord and he will sustain you'], ['ig','ọ gaghị ekwe ka onye ezi omume daa','he will not let the righteous fall'], ['ha','ba zai bar adali ya faɗi ba','he will not let the righteous fall'], ['jam','God wi hold yuh steady','God will hold you steady'],
  ] },
  { text: `God, the pit of destruction is where you will bring them down, {{pcm}}, {{de}}. People spilling blood and living by lies won't make it to half their days, {{yo}}, {{he}}. Me? I am putting my trust in you, {{fr}}, {{ig}}, {{jam}}.`, sw: [
    ['pcm','go bring them down deep','will bring them down deep'], ['yo','apànìyàn àti àwọn ẹlẹ́tàn','murderers and deceivers'], ['de','in die Grube stürzen','cast into the pit'], ['he','anshei damim umirma lo yechetzu yemeihem','men of blood and deceit will not live half their days'], ['fr','je me confie en toi','I trust in you'], ['ig','m ga-atụkwasị gị obi','I will trust you'], ['jam','Mi put mi trust in yuh','I put my trust in you'],
  ] },
];

if (rows.length !== 23) throw new Error(`Psalm 55 draft incomplete: ${rows.length}/23 verses`);
writePsalmsDraft(55, rows, 'saved local Psalm 55 (23 verses)');
