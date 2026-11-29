import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. No cap, creation is showing its Maker. {{fr}}.`, sw: [
    ['pcm','sky dey display im handiwork','the sky displays his handiwork'],
    ['yo','àwọ̀ ọ̀run ń fi iṣẹ́ rẹ hàn','the firmament reveals his work'],
    ['de','seine Hände haben es gemacht','his hands made it'],
    ['he','Hashamayim mesaprim kevod el', 'the heavens declare God’s glory'],
    ['fr','le ciel proclame sa gloire','the sky proclaims his glory'],
  ] },
  { text: `{{he}}; {{de}}. {{pcm}} {{yo}}. For real, the story keeps moving. {{ig}}.`, sw: [
    ['pcm','night dey drop real knowledge','night brings genuine knowledge'],
    ['yo','alẹ́ ń kọ́ alẹ́ mìíràn','night teaches another night'],
    ['de','jeder Tag gibt es weiter','every day passes it onward'],
    ['he','Yom leyom yabia omer','day pours speech to day'],
    ['ig','Ụbọchị na agwa ụbọchị ọzọ','day tells the next day'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. Hold up, that silent witness still reaches people. {{ha}}.`, sw: [
    ['pcm','no language block di message','no language blocks the message'],
    ['yo','ohùn wọn ṣì ń lọ káàkiri','their voice still travels everywhere'],
    ['de','sie werden überall gehört','they are heard everywhere'],
    ['he','Ein omer veein devarim','there is no speech and there are no words'],
    ['ha','ba su magana amma ana ji','they do not speak, yet they are heard'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}} {{de}}. No cap, the sun has its place. {{jam}}; {{es}}.`, sw: [
    ['pcm','their word reach world end','their message reached the world’s end'],
    ['yo','ó dá àgọ́ fún oòrùn','he set a tent for the sun'],
    ['de','hoch oben im Himmel','high up in heaven'],
    ['he','Bechol haaretz yatza kavam','their line went throughout all earth'],
    ['jam','Dem message reach every corner a earth','their message reaches every corner of earth'],
    ['es','hasta el fin del mundo','to the end of the world'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. That's the vibe of its joyful course. {{fr}}.`, sw: [
    ['pcm','sun burst out happy','the sun bursts out joyfully'],
    ['yo','bí agbára akọni tó ń sáré','like a mighty champion who runs'],
    ['de','voll Freude läuft es seine Bahn','full of joy it runs its course'],
    ['he','Vechatan yotze mechupato yasis','like a groom leaving his chamber rejoicing'],
    ['fr','le soleil court avec joie','the sun runs with joy'],
  ] },
  { text: `{{he}} {{yo}}. {{pcm}}; {{de}}. For real, no corner escapes. {{ig}}.`, sw: [
    ['pcm','heat reach every corner','its heat reaches every corner'],
    ['yo','sí ìpẹ̀kun ọ̀run kejì','to the other end of heaven'],
    ['de','nichts bleibt vor ihr verborgen','nothing remains hidden from it'],
    ['he','Miktze hashamayim motzao utkufto','its rising is at one end of heaven and its circuit runs'],
    ['ig','Okpomọkụ ya ruru ebe niile','its heat reached everywhere'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}}; {{de}}. No cap, his words change people. {{ha}}.`, sw: [
    ['pcm','simple person dey gain wisdom','the simple person gains wisdom'],
    ['yo','ẹ̀rí Olúwa dájú gan-an','the LORD’s testimony is completely sure'],
    ['de','sie macht Einfache weise','it makes the simple wise'],
    ['he','Torat Adonai temimah meshivat nafesh','the LORD’s teaching is perfect and restores the soul'],
    ['ha','dokar Ubangiji tana gyara rai','the LORD’s law restores the soul'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. Highkey, this is clarity. {{jam}}.`, sw: [
    ['pcm','heart dey catch real joy','the heart receives real joy'],
    ['yo','Àṣẹ Olúwa mọ́ ó tan ojú','the LORD’s command is pure and enlightens the eyes'],
    ['de','die Augen sehen jetzt klar','the eyes now see clearly'],
    ['he','Pikudei Adonai yesharim mesamchei lev','the LORD’s statutes are right and gladden the heart'],
    ['jam','Him right word mek mi heart glad','his right word makes my heart glad'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}; {{de}}. For real, they hold together. {{fr}}.`, sw: [
    ['pcm','judgments no dey bend truth','his judgments do not bend the truth'],
    ['yo','gbogbo ìdájọ́ rẹ jẹ́ òdodo','all his judgments are righteous'],
    ['de','sie gelten gemeinsam als gerecht','they are altogether just'],
    ['he','Yirat Adonai tehorah omedet laad','fear of the LORD is clean and endures forever'],
    ['fr','ses jugements sont tous justes','his judgments are all just'],
  ] },
  { text: `{{he}}; {{de}}. {{pcm}} {{yo}}. No cap, treasure cannot compete. {{ig}}; {{sw}}.`, sw: [
    ['pcm','honeycomb no sweet reach dem','the honeycomb is not as sweet as them'],
    ['yo','Ọ̀rọ̀ rẹ dùn ju oyin lọ','your word is sweeter than honey'],
    ['de','Sie sind kostbarer als feines Gold','they are more precious than fine gold'],
    ['he','Hanechemadim mizahav umipaz rav','they are more desired than much fine gold'],
    ['ig','okwu gị dị ụtọ karịa mmanụ aṅụ','your word is sweeter than honey'],
    ['sw','tamu kuliko asali ya sega','sweeter than honey from the comb'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}}; {{de}}. For real, I listen and I benefit. {{ha}}.`, sw: [
    ['pcm','keep dem bring big reward','keeping them brings a great reward'],
    ['yo','Ọ̀rọ̀ rẹ kìlọ̀ fún ìránṣẹ́ rẹ','your word warns your servant'],
    ['de','das Befolgen bringt großen Lohn','obedience brings a great reward'],
    ['he','Gam avdekha nizhar bahem','your servant is warned by them'],
    ['ha','kalmarka tana yi wa bawanka gargaɗi','your word warns your servant'],
  ] },
  { text: `{{he}}? {{yo}}—{{pcm}}; {{de}}. TBH, I need your help to notice. {{jam}}.`, sw: [
    ['pcm','God wash wetin I no see','God, wash away what I cannot see'],
    ['yo','ẹ̀ṣẹ̀ ìkọ̀kọ̀ tó farapamọ́','the secret faults that stay hidden'],
    ['de','mach mich davon rein','make me clean of them'],
    ['he','Shegiot mi yavin Adonai','who can discern errors, LORD'],
    ['jam','Clean mi from wrong mi nah see','clean me from the wrong I do not see'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}; {{de}}—clear of great rebellion. No cap, I do not want sin as boss. {{fr}}; {{jam}}.`, sw: [
    ['pcm','sin no go be my boss','sin must not rule me'],
    ['yo','má jẹ́ kí n ṣubú','do not let me fall'],
    ['de','dann bleibe ich unsträflich','then I remain blameless'],
    ['he','Gam mizedim chasoch avdekha','also keep your servant from presumptuous sins'],
    ['fr','ne laisse pas le péché me dominer','do not let sin rule me'],
    ['jam','Nuh mek proud sin rule mi','do not let arrogant sin rule me'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}, {{de}}. For real, let my whole inner voice please you. {{ig}}; {{ha}}.`, sw: [
    ['pcm','heart thoughts dey come before you','the thoughts of my heart come before you'],
    ['yo','Olúwa àpáta mi ni ọ','LORD, you are my rock'],
    ['de','du bist mein Erlöser','you are my redeemer'],
    ['he','Yihyu leratzon imrei fi','may the words of my mouth be acceptable'],
    ['ig','ka okwu ọnụ m masị gị','may the words of my mouth please you'],
    ['ha','bari maganata ta yi maka daɗi','may my speech please you'],
  ] },
];

if (rows.length !== 14) throw new Error(`Psalm 19 draft incomplete: ${rows.length}/14 verses`);
writePsalmsDraft(19, rows, 'saved bible.zip Psalm 19 (14 verses)');
