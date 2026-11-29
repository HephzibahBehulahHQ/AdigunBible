import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const themes = {
  lift: [
    ['pcm','God I lift my whole soul to you','God, I lift my whole soul to you'],
    ['yo','Olúwa mo gbé ọkàn mi sókè sí ọ','LORD, I lift my soul up to you'],
    ['de','HERR ich erhebe meine Seele zu dir','LORD, I lift my soul to you'],
    ['he','Elekha Adonai nafshi esa','to you, LORD, I lift my soul'],
  ],
  trust: [
    ['pcm','I trust you God no shame me','I trust you, God; do not shame me'],
    ['yo','Mo gbẹ́kẹ̀lé ọ má jẹ́ kí n tìjú','I trust you; do not let me be ashamed'],
    ['de','Ich vertraue dir lass mich nicht scheitern','I trust you; do not let me fail'],
    ['he','Elohai bekha vatachti al evoshah','my God, I trust you; let me not be ashamed'],
  ],
  wait: [
    ['pcm','People wey wait for God no shame','people who wait for God are not shamed'],
    ['yo','Ẹni tó dúró de Olúwa kò ní tìjú','one who waits for the LORD will not be ashamed'],
    ['de','Wer auf den HERRN wartet wird nicht beschämt','one who waits for the LORD is not shamed'],
    ['he','Gam kol koveikha lo yevoshu','none who wait for you will be ashamed'],
  ],
  paths: [
    ['pcm','God show me your road teach me','God, show and teach me your way'],
    ['yo','Olúwa fi ọ̀nà rẹ hàn mí kọ́ mi','LORD, show me your way and teach me'],
    ['de','HERR zeig mir deinen Weg und lehre mich','LORD, show me your way and teach me'],
    ['he','Derakhekha Adonai hodieni orchotekha lamdeni','show me your ways, LORD; teach me your paths'],
  ],
  truth: [
    ['pcm','Lead me for truth all day God','lead me in truth all day, God'],
    ['yo','Darí mi nínú òtítọ́ rẹ gbogbo ọjọ́','guide me in your truth all day'],
    ['de','Führe mich den ganzen Tag in Wahrheit','guide me all day in truth'],
    ['he','Hadrikheni vaamitekha velamdeni otkha kiviti kol hayom','guide me in your truth and teach me; for you I wait all day'],
  ],
  mercy: [
    ['pcm','God remember your mercy from long ago','God, remember your mercy from long ago'],
    ['yo','Olúwa rántí àánú rẹ láti ọjọ́ ìgbàanì','LORD, remember your mercy from ancient days'],
    ['de','HERR erinnere dich an deine alte Barmherzigkeit','LORD, remember your longstanding mercy'],
    ['he','Zekhor rachamekha Adonai vachasadekha ki meolam hemah','remember your compassions and mercies, LORD, for they are ancient'],
  ],
  pardon: [
    ['pcm','God forgive my sin remember mercy','God, forgive my sin and remember mercy'],
    ['yo','Olúwa dárí ẹ̀ṣẹ̀ mi jì mí pẹ̀lú àánú','LORD, forgive my sin with mercy'],
    ['de','HERR vergib meine Schuld mit Erbarmen','LORD, forgive my guilt with mercy'],
    ['he','Al tizkor chatotai kechasdekha zekhor li atah','do not remember my sins; remember me by your mercy'],
  ],
  greatSin: [
    ['pcm','God forgive my big sin for your name','God, forgive my great sin for your name’s sake'],
    ['yo','Olúwa dárí ẹ̀ṣẹ̀ ńlá mi jì mí','LORD, forgive my great sin'],
    ['de','HERR vergib meine große Schuld um deines Namens','LORD, forgive my great guilt for your name’s sake'],
    ['he','Lemaan shimkha Adonai vesalachta laavoni ki rav hu','for your name’s sake, LORD, pardon my guilt, for it is great'],
  ],
  painSin: [
    ['pcm','God see my pain forgive all sin','God, see my pain and forgive every sin'],
    ['yo','Rí ìrora mi dárí gbogbo ẹ̀ṣẹ̀ jì','see my pain; forgive all my sins'],
    ['de','Sieh meinen Schmerz vergib alle meine Sünden','see my pain; forgive all my sins'],
    ['he','Reeh onyi vaamali vesa lechol chatotai','see my affliction and toil, and forgive all my sins'],
  ],
  teach: [
    ['pcm','Good God teach sinners right road','good God teaches sinners the right way'],
    ['yo','Olúwa rere ń kọ́ ẹlẹ́ṣẹ̀ ní ọ̀nà','the good LORD teaches sinners the way'],
    ['de','Der gute HERR lehrt Sünder den Weg','the good LORD teaches sinners the way'],
    ['he','Tov veyashar Adonai al ken yoreh chataim badarekh','the LORD is good and upright, so he teaches sinners the way'],
  ],
  humble: [
    ['pcm','God guide humble people for right road','God guides humble people on the right way'],
    ['yo','Ó ń darí onírẹ̀lẹ̀ ní ọ̀nà òdodo','he guides the humble in a right path'],
    ['de','Er führt die Demütigen auf gerechtem Weg','he guides the humble on a just path'],
    ['he','Yadrekh anavim bamishpat vilamed anavim darko','he guides the humble in justice and teaches them his way'],
  ],
  covenant: [
    ['pcm','God road carry mercy and truth','God’s path carries mercy and truth'],
    ['yo','Ọ̀nà Olúwa kún fún àánú àti òtítọ́','the LORD’s way is full of mercy and truth'],
    ['de','Gottes Wege tragen Gnade und Wahrheit','God’s ways carry grace and truth'],
    ['he','Kol orchot Adonai chesed veemet lenotzrei verito','all the LORD’s paths are mercy and truth for covenant keepers'],
  ],
  fear: [
    ['pcm','God teach person wey respect am','God teaches the person who reveres him'],
    ['yo','Olúwa ń kọ́ ẹni tó bẹ̀rù rẹ','the LORD teaches one who reveres him'],
    ['de','Der HERR lehrt den Menschen der ihn ehrt','the LORD teaches one who reveres him'],
    ['he','Mi zeh haish yerei Adonai yorenu bederekh yivchar','who fears the LORD? He teaches him the way he should choose'],
  ],
  blessing: [
    ['pcm','Him soul rest well children inherit land','his soul rests well; children inherit land'],
    ['yo','Ọkàn rẹ yóò sinmi irú-ọmọ rẹ jogún ilẹ̀','his soul will rest; his offspring inherit land'],
    ['de','Seine Seele ruht seine Kinder erben Land','his soul rests; his children inherit land'],
    ['he','Nafsho betov talin vezaro yirash aretz','his soul dwells in good, and his seed inherits the land'],
  ],
  secret: [
    ['pcm','God share him counsel with reverent people','God shares his counsel with reverent people'],
    ['yo','Olúwa fi àṣírí rẹ hàn àwọn olùbẹ̀rù rẹ','the LORD reveals his counsel to those who revere him'],
    ['de','Gott teilt seinen Rat mit Ehrfürchtigen','God shares his counsel with those who revere him'],
    ['he','Sod Adonai lireav uverito lehodi am','the LORD’s counsel is for those who fear him; he makes known his covenant'],
  ],
  net: [
    ['pcm','I keep eye on God him free feet','I keep my eyes on God; he frees my feet'],
    ['yo','Ojú mi ń wo Olúwa ó tú ẹsẹ̀ mi','my eyes look to the LORD; he frees my feet'],
    ['de','Meine Augen sehen zum HERRN er befreit mich','my eyes look to the LORD; he frees me'],
    ['he','Einai tamid el Adonai ki hu yotzi mereshet raglai','my eyes are always to the LORD; he pulls my feet from the net'],
  ],
  distress: [
    ['pcm','God see me alone for deep trouble','God, see me alone in deep trouble'],
    ['yo','Ọlọ́run rí ìpọ́njú mi àti ìdánìkanwà','God, see my distress and loneliness'],
    ['de','Gott sieh mich allein in großer Not','God, see me alone in great trouble'],
    ['he','Peneh elai vechoneni ki yachid veani ani','turn to me and be gracious, for I am lonely and afflicted'],
  ],
  heartTrouble: [
    ['pcm','Heart trouble plenty God bring me out','heart trouble has grown; God, bring me out'],
    ['yo','Ìpọ́njú ọkàn mi pọ̀ gbà mí jáde','my heart’s troubles have multiplied; bring me out'],
    ['de','Meine Herzensnot wächst hol mich heraus','my heart’s trouble grows; bring me out'],
    ['he','Tzarot levavi hirchivu mimitzukotai hotzieni','my heart’s troubles have grown; bring me out of my distress'],
  ],
  enemies: [
    ['pcm','Plenty enemies hate me with cruelty','many enemies hate me cruelly'],
    ['yo','Ọ̀pọ̀ ọ̀tá kórìíra mi pẹ̀lú ìkà','many enemies hate me cruelly'],
    ['de','Viele Feinde hassen mich mit Grausamkeit','many enemies hate me with cruelty'],
    ['he','Reeh oyvai ki rabu vesinat chamas seneuni','see how many my enemies are and the violent hatred they bear me'],
  ],
  integrity: [
    ['pcm','Make clean character guard me while I wait','may honest character guard me as I wait'],
    ['yo','Kí ìwà títọ́ pa mí mọ́ bí mo ṣe ń dúró','may integrity guard me as I wait'],
    ['de','Aufrichtigkeit bewahre mich während ich warte','may integrity preserve me while I wait'],
    ['he','Tom veyosher yitzruni ki kivitekha','let integrity and uprightness preserve me, for I wait on you'],
  ],
  israel: [
    ['pcm','God redeem Israel from all trouble','God, redeem Israel from every trouble'],
    ['yo','Ọlọ́run rà Ísírẹ́lì padà kúrò nínú ìpọ́njú','God, redeem Israel from distress'],
    ['de','Gott erlöse Israel aus aller Not','God, redeem Israel from all trouble'],
    ['he','Pedeh Elohim et Yisrael mikol tzarotav','redeem Israel, God, from all its troubles'],
  ],
};

const rows = [
  [`LORD, I lift my whole soul toward you—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, all of me is reaching.`, 'lift', [['fr','Seigneur vers toi je lève mon âme','LORD, I lift my soul to you']]],
  [`My God, I trust you; do not let shame swallow me or my enemies celebrate over me—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, I am leaning on you.`, 'trust', [['ig','Chineke m atụkwasịrị m gị obi','my God, I trust you']]],
  [`Do not let anybody who waits for you end up disgraced; let those who betray without cause wear the shame—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, make that difference clear.`, 'wait', [['ha','masu jiranka ba za su kunyata ba','those waiting for you will not be shamed']]],
  [`LORD, show me your ways; teach me which path is yours—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, I need your directions.`, 'paths', [['jam','LORD show mi yuh way teach mi','LORD, show me and teach me your way']]],
  [`Guide me in your truth and teach me, because you are the God who saves me. I wait for you all day—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, keep me learning.`, 'truth', [['fr','conduis moi dans ta vérité','lead me in your truth']]],
  [`LORD, remember your tender compassion and faithful love; they have been yours since ancient days—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, your mercy has a long memory.`, 'mercy', [['ig','cheta ebere gị kemgbe oge ochie','remember your mercy from ancient times']]],
  [`Do not keep a record of my youthful sins and rebellions; remember me through your mercy, because you are good—{{he}}. {{pcm}}; {{yo}}; {{de}}. Seriously, let grace speak louder.`, 'pardon', [['ha','kar ka tuna zunuban ƙuruciyata','do not remember the sins of my youth']]],
  [`The LORD is good and straight in all he does, so he even teaches sinners which road to take—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, he does not leave them lost.`, 'teach', [['jam','Good God teach sinner dem di way','good God teaches sinners the way']]],
  [`He guides humble people toward just decisions and teaches them his own road—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the humble get instruction.`, 'humble', [['fr','il guide les humbles dans la justice','he guides the humble in justice']]],
  [`Every path the LORD takes is faithful mercy and truth for people who keep his covenant and testimony—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, he stays true to his word.`, 'covenant', [['ig','ụzọ Onyenweanyị juputara n’ebere na eziokwu','the LORD’s way is full of mercy and truth']]],
  [`LORD, for the sake of your name, forgive my guilt—yes, it is big—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, I am not hiding its size.`, 'greatSin', [['ha','ka gafarta mini babban laifina','forgive my great guilt']]],
  [`Who is the person who reveres the LORD? He will teach that person the way to choose—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, reverence comes with guidance.`, 'fear', [['jam','God teach dem weh respect Him','God teaches those who revere him']]],
  [`That person's soul will rest in good things, and their descendants will inherit the land—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the blessing reaches the next generation.`, 'blessing', [['fr','ses enfants hériteront de la terre','his children will inherit the land']]],
  [`The LORD shares his close counsel with those who revere him and lets them know his covenant—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, he brings them in close.`, 'secret', [['ig','Chineke na egosi ndị na atụ egwu ya ọgbụgba ndụ','God shows his covenant to those who fear him']]],
  [`My eyes stay on the LORD, because he will pull my feet out of the trap—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, I am watching for his rescue.`, 'net', [['ha','zai fitar da ƙafafuna daga tarko','he will pull my feet from the trap']]],
  [`Turn toward me and show mercy; I am alone and hurting—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, I need your face turned this way.`, 'distress', [['jam','Turn to mi God show mi mercy','turn to me, God, and show mercy']]],
  [`The troubles in my heart keep getting bigger; bring me out of this tight place—{{he}}. {{pcm}}; {{yo}}; {{de}}. Seriously, I need space to breathe.`, 'heartTrouble', [['es','sácame de mis angustias','bring me out of my distress']]],
  [`Look at my hurt and hardship, and forgive every one of my sins—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, see the pain and wash the guilt.`, 'painSin'],
  [`Look at my enemies—there are so many—and see how cruelly they hate me—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, this hatred is real.`, 'enemies'],
  [`Guard my life and rescue me; do not let me end in shame, because I take refuge in you—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, my trust is with you.`, 'trust'],
  [`Let integrity and uprightness keep me safe while I wait for you—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, I will stay on that road.`, 'integrity'],
  [`God, redeem Israel from every last trouble—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, bring your whole people out.`, 'israel', [['sw','Mungu ukomboe Israeli kutoka taabu zote','God, redeem Israel from all troubles']]],
];

if (rows.length !== 22) throw new Error(`Psalm 25 draft incomplete: ${rows.length}/22 verses`);
writePsalmsDraft(25, rows.map(([text, theme, extra = []]) => ({
  text: `${text}${extra.map(([lang]) => ` {{${lang}}}.`).join('')}`,
  sw: [...themes[theme], ...extra],
})), 'saved bible.zip Psalm 25 (22 verses)');
