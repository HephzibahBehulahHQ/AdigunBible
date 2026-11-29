import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `The heavens broadcast God's glory across the sky; the wide-open vault puts his craftsmanship on display—{{yo}}. {{pcm}}; {{de}}; {{he}}. No cap, creation is showing its Maker. {{fr}}.`, sw: [
    ['pcm','Sky dey show God glory everywhere','the sky shows God’s glory everywhere'],
    ['yo','Ọ̀run ń kéde ògo Ọlọ́run','the heavens declare God’s glory'],
    ['de','Der Himmel erzählt Gottes Herrlichkeit','the heavens tell God’s glory'],
    ['he','Hashamayim mesaprim kevod el umaaseh yadav', 'the heavens tell God’s glory and his handiwork'],
    ['fr','le ciel proclame sa gloire','the sky proclaims his glory'],
  ] },
  { text: `Day hands the message to the next day, and night passes real knowledge to night—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the story keeps moving. {{ig}}.`, sw: [
    ['pcm','Day tell day night tell night','day tells day and night tells night'],
    ['yo','Ọjọ́ ń sọ fún ọjọ́ alẹ́ fún alẹ́','day tells day and night tells night'],
    ['de','Ein Tag erzählt es dem anderen','one day tells it to the next'],
    ['he','Yom leyom yabia omer velaylah lelaylah yechaveh daat','day pours speech to day and night reveals knowledge to night'],
    ['ig','Ụbọchị na agwa ụbọchị ọzọ','day tells the next day'],
  ] },
  { text: `No spoken sentence, no human language—yet their witness is heard everywhere. Hold up, {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ha}}.`, sw: [
    ['pcm','No mouth talk but world hear','no mouth speaks, yet the world hears'],
    ['yo','Kò sí ọ̀rọ̀ ṣùgbọ́n a gbọ́ wọn','there are no words, yet they are heard'],
    ['de','Keine Worte doch alle hören sie','no words, yet all hear them'],
    ['he','Ein omer veein devarim beli nishma kolam','no speech or words, yet their voice is heard'],
    ['ha','ba su magana amma ana ji','they do not speak, yet they are heard'],
  ] },
  { text: `Their reach runs across the whole earth, their message to the world's edge. God pitched a tent in the heavens for the sun—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, its route is global. {{jam}}; {{es}}.`, sw: [
    ['pcm','Dem message reach whole earth edge','their message reaches the edge of all earth'],
    ['yo','Ìhìn wọn dé òpin gbogbo ayé','their message reached the end of the whole world'],
    ['de','Ihre Botschaft erreicht das Ende der Erde','their message reaches earth’s end'],
    ['he','Bechol haaretz yatza kavam uviktze tevel mileihem','their line went through all earth, their words to its end'],
    ['jam','Dem message reach every corner a earth','their message reaches every corner of earth'],
    ['es','hasta el fin del mundo','to the end of the world'],
  ] },
  { text: `The sun bursts from its chamber like a groom stepping out for his wedding; it beams like a strong runner ready to race—{{pcm}}; {{yo}}; {{de}}; {{he}}. That's the vibe of its joyful course. {{fr}}.`, sw: [
    ['pcm','Sun come out like happy bridegroom','the sun comes out like a joyful bridegroom'],
    ['yo','Oòrùn jáde bí ọkọ ìyàwó aláyọ̀','the sun comes out like a joyful bridegroom'],
    ['de','Die Sonne läuft fröhlich ihre Bahn','the sun joyfully runs its course'],
    ['he','Vechatan yotze mechupato yasis kegibor larutz orach','like a groom leaving his chamber, a champion rejoices to run'],
    ['fr','le soleil court avec joie','the sun runs with joy'],
  ] },
  { text: `From one end of heaven the sun rises, loops to the other end, and leaves nothing outside its heat—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, no corner escapes. {{ig}}.`, sw: [
    ['pcm','Sun heat reach every hidden place','the sun’s heat reaches every hidden place'],
    ['yo','Oòrùn yí ká gbogbo ọ̀run','the sun circles all heaven'],
    ['de','Ihre Hitze erreicht jeden verborgenen Ort','its heat reaches every hidden place'],
    ['he','Miktze hashamayim motzao utkufto al kitzotam','its rising is at one end of heaven and its circuit at the other'],
    ['ig','Okpomọkụ ya ruru ebe niile','its heat reached everywhere'],
  ] },
  { text: `The LORD's teaching is complete; it turns the soul back to life. His testimony is solid, giving simple people wisdom—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, his words change people. {{ha}}.`, sw: [
    ['pcm','God law turn soul back again','God’s law restores the soul'],
    ['yo','Òfin Olúwa pé ó mú ọkàn padà','the LORD’s law is perfect; it restores the soul'],
    ['de','Das Gesetz des HERRN belebt die Seele','the LORD’s law revives the soul'],
    ['he','Torat Adonai temimah meshivat nafesh edut Adonai neemanah','the LORD’s teaching is perfect, restoring the soul; his testimony is sure'],
    ['ha','dokar Ubangiji tana gyara rai','the LORD’s law restores the soul'],
  ] },
  { text: `The LORD's directions are right and put joy in the heart; his command is pure and switches on the light in our eyes—{{he}}. {{pcm}}; {{yo}}; {{de}}. Highkey, this is clarity. {{jam}}.`, sw: [
    ['pcm','God right word make heart glad','God’s right word makes the heart glad'],
    ['yo','Àṣẹ Olúwa mọ́ ó tan ojú','the LORD’s command is pure and enlightens the eyes'],
    ['de','Sein klares Gebot erleuchtet die Augen','his clear command lights the eyes'],
    ['he','Pikudei Adonai yesharim mesamchei lev mitzvat Adonai barah','the LORD’s statutes are right, cheering the heart; his command is pure'],
    ['jam','Him right word mek mi heart glad','his right word makes my heart glad'],
  ] },
  { text: `Reverence for the LORD stays clean and lasts forever; every one of his judgments is true and righteous—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, they hold together. {{fr}}.`, sw: [
    ['pcm','Respect for God stay pure forever','reverence for God remains pure forever'],
    ['yo','Ìbẹ̀rù Olúwa mọ́ ó sì wà títí','fear of the LORD is clean and endures'],
    ['de','Die Furcht des HERRN bleibt rein für immer','fear of the LORD stays pure forever'],
    ['he','Yirat Adonai tehorah omedet laad mishpetei Adonai emet','fear of the LORD is clean and lasting; his judgments are true'],
    ['fr','ses jugements sont tous justes','his judgments are all just'],
  ] },
  { text: `Those words beat a mountain of fine gold in value and taste sweeter than honey straight from the comb—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, treasure cannot compete. {{ig}}; {{sw}}.`, sw: [
    ['pcm','God word sweet pass fresh honey','God’s word is sweeter than fresh honey'],
    ['yo','Ọ̀rọ̀ rẹ dùn ju oyin lọ','your word is sweeter than honey'],
    ['de','Sie sind kostbarer als feines Gold','they are more precious than fine gold'],
    ['he','Hanechemadim mizahav umipaz rav umetukim midvash','they are dearer than gold and sweeter than honey'],
    ['ig','okwu gị dị ụtọ karịa mmanụ aṅụ','your word is sweeter than honey'],
    ['sw','tamu kuliko asali ya sega','sweeter than honey from the comb'],
  ] },
  { text: `Your servant gets warned by them, and keeping them brings a rich reward—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, I listen and I benefit. {{ha}}.`, sw: [
    ['pcm','Your word warn me bring reward','your word warns me and brings reward'],
    ['yo','Ọ̀rọ̀ rẹ kìlọ̀ fún ìránṣẹ́ rẹ','your word warns your servant'],
    ['de','Deine Worte warnen deinen Diener','your words warn your servant'],
    ['he','Gam avdekha nizhar bahem beshamram ekev rav','your servant is warned by them; keeping them has great reward'],
    ['ha','kalmarka tana yi wa bawanka gargaɗi','your word warns your servant'],
  ] },
  { text: `Who can even spot all their own mistakes? Clean me from faults I cannot see—{{he}}. {{pcm}}; {{yo}}; {{de}}. TBH, I need your help to notice. {{jam}}.`, sw: [
    ['pcm','God clean my hidden wrong ways','God cleanses my hidden wrongs'],
    ['yo','Wẹ mí mọ́ kúrò nínú ẹ̀ṣẹ̀ ìkọ̀kọ̀','cleanse me from secret sins'],
    ['de','Reinige mich von verborgenen Fehlern','cleanse me of hidden faults'],
    ['he','Shegiot mi yavin ministarot nakeni','who can discern errors? Cleanse me from hidden faults'],
    ['jam','Clean mi from di wrong mi hide','clean me from the wrong I hide'],
  ] },
  { text: `Also hold your servant back from bold, deliberate sins. Do not let them run me; then I can stand upright and clear of great rebellion—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, I do not want sin as boss. {{fr}}; {{jam}}.`, sw: [
    ['pcm','No let proud sin rule me','do not let arrogant sin rule me'],
    ['yo','Má jẹ́ kí ẹ̀ṣẹ̀ mọ̀ọ́mọ̀ ṣàkóso mi','do not let deliberate sin rule me'],
    ['de','Lass mutwillige Sünden mich nicht beherrschen','do not let deliberate sins rule me'],
    ['he','Gam mizedim chasoch avdekha al yimshelu vi','also keep your servant from presumptuous sins; let them not rule me'],
    ['fr','ne laisse pas le péché me dominer','do not let sin rule me'],
    ['jam','Nuh mek proud sin rule mi','do not let arrogant sin rule me'],
  ] },
  { text: `LORD, my rock and rescuer, may what leaves my mouth and what turns inside my heart be welcome in your sight—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, let my whole inner voice please you. {{ig}}; {{ha}}.`, sw: [
    ['pcm','Make my mouth and heart please you','may my speech and heart please you'],
    ['yo','Kí ọ̀rọ̀ ẹnu mi wu ọ','may the words of my mouth please you'],
    ['de','Lass meine Worte dir gefallen','let my words please you'],
    ['he','Yihyu leratzon imrei fi vehegyon libi lefanekha','may the words of my mouth and meditation of my heart please you'],
    ['ig','ka okwu ọnụ m masị gị','may the words of my mouth please you'],
    ['ha','bari maganata ta yi maka daɗi','may my speech please you'],
  ] },
];

if (rows.length !== 14) throw new Error(`Psalm 19 draft incomplete: ${rows.length}/14 verses`);
writePsalmsDraft(19, rows, 'saved bible.zip Psalm 19 (14 verses)');
