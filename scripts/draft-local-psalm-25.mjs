import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const themes = {
  lift: [
    ['pcm','God I bring my soul','God, I bring my soul'],
    ['yo','sí ọ Olúwa mi','to you, my LORD'],
    ['de','ich erhebe meine Seele','I lift my soul'],
    ['he','Elekha Adonai nafshi esa','to you, LORD, I lift my soul'],
  ],
  trust: [
    ['pcm','God I trust you well','God, I trust you deeply'],
    ['yo','má jẹ́ kí n tìjú','do not let me be ashamed'],
    ['de','Feinde sollen nicht triumphieren','enemies must not triumph'],
    ['he','Elohai bekha vatachti al evoshah','my God, I trust you; let me not be ashamed'],
  ],
  wait: [
    ['pcm','people wey dey wait you','people who are waiting for you'],
    ['yo','kò ní tìjú rárá','will not be ashamed at all'],
    ['de','Treulose sollen Schande tragen','the treacherous should bear shame'],
    ['he','gam kol koveikha lo yevoshu','none who wait for you will be ashamed'],
  ],
  paths: [
    ['pcm','God show me your road','God, show me your road'],
    ['yo','kọ́ mi ní ọ̀nà rẹ','teach me your way'],
    ['de','zeig mir deinen Pfad','show me your path'],
    ['he','Derakhekha Adonai hodieni orchotekha lamdeni','show me your ways, LORD; teach me your paths'],
  ],
  truth: [
    ['pcm','God lead me for truth','God, lead me in truth'],
    ['yo','kọ́ mi lójoojúmọ́ Olúwa','teach me daily, LORD'],
    ['de','du bist Gott meiner Rettung','you are the God of my salvation'],
    ['he','otkha kiviti kol hayom','for you I wait all day'],
  ],
  mercy: [
    ['pcm','God remember your tender mercy','God, remember your tender mercy'],
    ['yo','ìfẹ́ rẹ ti pẹ́','your love is ancient'],
    ['de','seit uralten Tagen bestehend','existing since ancient days'],
    ['he','zekhor rachamekha Adonai vachasadekha','remember your compassions and mercies, LORD'],
  ],
  pardon: [
    ['pcm','no remember my youth sin','do not remember my youthful sins'],
    ['yo','tàbí àwọn ẹ̀ṣẹ̀ mi','nor my transgressions'],
    ['de','denk in Güte an mich','remember me in goodness'],
    ['he','kechasdekha zekhor li atah','remember me according to your mercy now'],
  ],
  greatSin: [
    ['pcm','my sin big no cap','my sin is great indeed'],
    ['yo','dárí ẹ̀ṣẹ̀ mi jì','forgive my sin'],
    ['de','um deines Namens willen','for your name’s sake'],
    ['he','vesalachta laavoni ki rav hu','and forgive my guilt, for it is great'],
  ],
  painSin: [
    ['pcm','God see my deep pain','God, see my deep pain'],
    ['yo','dárí gbogbo ẹ̀ṣẹ̀ jì','forgive every sin'],
    ['de','sieh meine große Not','see my great distress'],
    ['he','reeh onyi vaamali vesa lechol chatotai','see my affliction and toil, and forgive all my sins'],
  ],
  teach: [
    ['pcm','God good and straight well','God is good and upright'],
    ['yo','ó ń kọ́ ẹlẹ́ṣẹ̀','he teaches sinners'],
    ['de','auf dem rechten Weg','on the right path'],
    ['he','tov veyashar Adonai al ken','the LORD is good and upright; therefore'],
  ],
  humble: [
    ['pcm','humble people dey follow am','humble people follow him'],
    ['yo','ó ń darí onírẹ̀lẹ̀','he guides the humble'],
    ['de','mit gerechtem Urteil leitet er','with just judgment he leads'],
    ['he','vilamed anavim darko Adonai','and the LORD teaches the humble his way'],
  ],
  covenant: [
    ['pcm','God road full mercy truth','God’s path is full of mercy and truth'],
    ['yo','fún ẹni tó pa májẹ̀mú','for one who keeps the covenant'],
    ['de','seine Zeugnisse treu bewahren','faithfully keep his testimonies'],
    ['he','kol orchot Adonai chesed veemet','all the LORD’s paths are mercy and truth'],
  ],
  fear: [
    ['pcm','who dey respect God well','who reveres God deeply'],
    ['yo','Olúwa ń kọ́ ẹni náà','the LORD teaches that person'],
    ['de','den Weg den er wählt','the path he chooses'],
    ['he','mi zeh haish yerei Adonai','who is the one who fears the LORD'],
  ],
  blessing: [
    ['pcm','him soul go rest well','his soul will rest well'],
    ['yo','irú-ọmọ rẹ yóò jogún ilẹ̀','his offspring will inherit the land'],
    ['de','in Frieden wird er wohnen','he will dwell in peace'],
    ['he','vezaro yirash et haaretz','and his offspring will inherit the land'],
  ],
  secret: [
    ['pcm','God share secret with dem','God shares counsel with them'],
    ['yo','àwọn tó bẹ̀rù Olúwa','those who revere the LORD'],
    ['de','er zeigt ihnen seinen Bund','he shows them his covenant'],
    ['he','sod Adonai lireav uverito','the LORD’s counsel is for his reverent ones, and his covenant'],
  ],
  net: [
    ['pcm','my eye dey on God','my eyes are on God'],
    ['yo','ó yọ ẹsẹ̀ mi','he pulls out my feet'],
    ['de','aus dem engen Netz','out of the tight net'],
    ['he','einai tamid el Adonai','my eyes are always toward the LORD'],
  ],
  distress: [
    ['pcm','God turn face come me','God, turn toward me'],
    ['yo','ṣàánú fún mi Olúwa','show me mercy, LORD'],
    ['de','einsam und schwer bedrängt','lonely and deeply afflicted'],
    ['he','peneh elai vechoneni ki yachid','turn to me and be gracious, for I am lonely'],
  ],
  heartTrouble: [
    ['pcm','trouble for heart don plenty','trouble in my heart has grown'],
    ['yo','gbà mí jáde Olúwa','bring me out, LORD'],
    ['de','aus meiner großen Bedrängnis','out of my great distress'],
    ['he','tzarot levavi hirchivu hotzieni','my heart’s troubles have grown; bring me out'],
  ],
  enemies: [
    ['pcm','enemy dem plenty no be small','my enemies are very many'],
    ['yo','wọ́n kórìíra mi gidigidi','they hate me intensely'],
    ['de','mit grausamem und heftigem Hass','with cruel and violent hatred'],
    ['he','reeh oyvai ki rabu','see my enemies, for they are many'],
  ],
  integrity: [
    ['pcm','make my true heart guard me','may my integrity guard me'],
    ['yo','ìwà títọ́ pa mí mọ́','may uprightness preserve me'],
    ['de','während ich auf dich warte','while I wait for you'],
    ['he','tom veyosher yitzruni ki kivitekha','let integrity and uprightness preserve me, for I wait on you'],
  ],
  rescue: [
    ['pcm','God guard my soul well','God, guard my soul well'],
    ['yo','gbà mí lọ́wọ́ ìtìjú','save me from shame'],
    ['de','ich suche Zuflucht bei dir','I seek refuge in you'],
    ['he','shamrah nafshi vehatzileni al evosh','guard my soul and deliver me; let me not be shamed'],
  ],
  israel: [
    ['pcm','God rescue Israel your people','God, rescue Israel, your people'],
    ['yo','kúrò nínú gbogbo ìpọ́njú','out of every distress'],
    ['de','erlöse sie aus aller Not','redeem them out of all trouble'],
    ['he','pedeh Elohim et Yisrael mikol tzarotav','redeem Israel, God, from all its troubles'],
  ],
};

const rows = [
  [`{{pcm}}—all of me reaches {{yo}}. {{de}}; {{he}}. For real, my soul is turned your way; {{fr}}.`, 'lift', [['fr','Seigneur vers toi je lève mon âme','LORD, I lift my soul to you']]],
  [`{{pcm}}—my trust is yours. {{yo}}; {{de}}. {{he}}; no cap, don't let enemies celebrate over me. {{ig}}.`, 'trust', [['ig','Chineke m atụkwasịrị m gị obi','my God, I trust you']]],
  [`{{pcm}}—{{yo}}; {{he}}. But those who betray without cause? {{de}}, for real. {{ha}}.`, 'wait', [['ha','masu jiranka ba za su kunyata ba','those waiting for you will not be shamed']]],
  [`{{pcm}}, LORD; {{yo}}. {{de}}; {{he}}. No cap, I need your directions; {{jam}}.`, 'paths', [['jam','LORD show mi yuh way teach mi','LORD, show me and teach me your way']]],
  [`{{pcm}}; {{yo}}. {{de}}—my rescue is in you, and {{he}}. For real, keep me learning; {{fr}}.`, 'truth', [['fr','conduis moi dans ta vérité','lead me in your truth']]],
  [`{{pcm}}; {{he}}. Your faithful love, {{yo}}, {{de}}—for real, it reaches back through ages. {{ig}}.`, 'mercy', [['ig','cheta ebere gị kemgbe oge ochie','remember your mercy from ancient times']]],
  [`{{pcm}}, {{yo}}. Instead, {{de}}; {{he}}. Seriously, let mercy speak because you are good, LORD. {{ha}}.`, 'pardon', [['ha','kar ka tuna zunuban ƙuruciyata','do not remember the sins of my youth']]],
  [`{{pcm}}. {{he}}: {{yo}}—he teaches sinners {{de}}, for real. {{jam}}.`, 'teach', [['jam','Good God teach sinner dem di way','good God teaches sinners the way']]],
  [`{{de}}, {{yo}}. {{he}}—his way is theirs to learn. {{pcm}}; no cap. {{fr}}.`, 'humble', [['fr','il guide les humbles dans la justice','he guides the humble in justice']]],
  [`Every path of the LORD? {{pcm}}. {{he}}—for all {{yo}}, for those who {{de}}. For real, he keeps faith with his word; {{ig}}.`, 'covenant', [['ig','ụzọ Onyenweanyị juputara n’ebere na eziokwu','the LORD’s way is full of mercy and truth']]],
  [`{{de}}, LORD, {{yo}}. {{pcm}}; {{he}}. For real, I'm not hiding the size of my guilt; {{ha}}.`, 'greatSin', [['ha','ka gafarta mini babban laifina','forgive my great guilt']]],
  [`{{pcm}}? {{he}}. {{yo}}—he teaches {{de}}, for real. {{jam}}.`, 'fear', [['jam','God teach dem weh respect Him','God teaches those who revere him']]],
  [`{{pcm}}; {{yo}}. {{de}}; {{he}}. No cap, his offspring inherit the land; {{fr}}.`, 'blessing', [['fr','ses enfants hériteront de la terre','his children will inherit the land']]],
  [`The LORD's close counsel? {{pcm}}, shared with {{yo}}. {{he}}—and {{de}}. For real, he makes his covenant known; {{ig}}.`, 'secret', [['ig','Chineke na egosi ndị na atụ egwu ya ọgbụgba ndụ','God shows his covenant to those who fear him']]],
  [`{{pcm}}—my eyes stay on the LORD. {{he}}; he pulls my feet from the trap, {{yo}}, {{de}}. No cap, I look to him for rescue; {{ha}}.`, 'net', [['ha','zai fitar da ƙafafuna daga tarko','he will pull my feet from the trap']]],
  [`{{pcm}}; {{yo}}. I am {{de}}—alone and afflicted. {{he}}; for real, please turn toward me. {{jam}}.`, 'distress', [['jam','Turn to mi God show mi mercy','turn to me, God, and show mercy']]],
  [`{{pcm}}; {{he}}—my heart's troubles have grown. LORD, {{yo}} {{de}}. Seriously, bring me out of this tight place; {{es}}.`, 'heartTrouble', [['es','sácame de mis angustias','bring me out of my distress']]],
  [`{{pcm}}; {{de}}. {{he}}; {{yo}}—forgive every sin of mine, for real. Look at the pain as well.`, 'painSin'],
  [`{{pcm}}. {{he}}; {{yo}} {{de}}—they hate me cruelly. No cap, look at how many enemies surround me.`, 'enemies'],
  [`{{pcm}}; {{he}}. {{yo}}—and {{de}}. For real, I trust you to bring me through.`, 'rescue'],
  [`{{he}}—let integrity and uprightness guard me. {{pcm}}; {{yo}}. {{de}}—I wait for you, no cap.`, 'integrity'],
  [`{{pcm}}; {{he}}. {{yo}}, {{de}}—bring Israel out of every trouble, for real. {{sw}}.`, 'israel', [['sw','Mungu ukomboe Israeli kutoka taabu zote','God, redeem Israel from all troubles']]],
];

if (rows.length !== 22) throw new Error(`Psalm 25 draft incomplete: ${rows.length}/22 verses`);
writePsalmsDraft(25, rows.map(([text, theme, extra = []]) => ({
  text,
  sw: [...themes[theme], ...extra],
})), 'saved bible.zip Psalm 25 (22 verses)');
