import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{pcm}}; {{yo}}. {{de}}? {{he}}? No cap, who gets to scare me when he is my light and stronghold? {{fr}}.`, sw: [
    ['pcm','God na my light now','God is my light now'],
    ['yo','Olúwa ni ìgbàlà mi','the LORD is my salvation'],
    ['de','wen sollte ich fürchten','whom should I fear'],
    ['he','Adonai maoz chayai mimi efchad','the LORD is my life’s strength; whom shall I dread'],
    ['fr','le Seigneur est ma lumière et mon salut','the LORD is my light and salvation'],
  ] },
  { text: `When {{pcm}}, {{he}}—{{yo}}; {{de}}. Hold up, they were the ones who fell, for real. {{ig}}.`, sw: [
    ['pcm','enemy dem rush come chop me','enemies rushed to devour me'],
    ['yo','wọ́n kọsẹ̀ wọ́n sì ṣubú','they stumbled and fell'],
    ['de','die Bösen stürzten zu Boden','the wicked fell to the ground'],
    ['he','leechol et besari khashlu venafalu','to eat my flesh, they stumbled and fell'],
    ['ig','ndị iro m sụrụ ngọngọ daa','my enemies stumbled and fell'],
  ] },
  { text: `{{pcm}}—{{yo}}. {{de}}, {{he}}; no cap, my trust holds even if war rises. {{ha}}.`, sw: [
    ['pcm','army fit camp round me','an army could camp around me'],
    ['yo','ọkàn mi kò ní bẹ̀rù','my heart will not fear'],
    ['de','selbst wenn Krieg ausbricht','even if war breaks out'],
    ['he','bezot ani voteach Adonai','in this I trust, LORD'],
    ['ha','ko sojoji sun kewaye ni ban ji tsoro','even if soldiers surround me, I do not fear'],
  ] },
  { text: `{{pcm}}: to stay {{yo}}. I want to behold {{de}}, then {{he}}—to seek him in his temple. Highkey, one request, day after day. {{jam}}.`, sw: [
    ['pcm','one thing I dey seek','one thing I seek'],
    ['yo','ní ilé Olúwa nígbà gbogbo','in the LORD’s house always'],
    ['de','die Schönheit des HERRN','the beauty of the LORD'],
    ['he','ulevaker beheikhalo kol hayamim','and inquire in his temple all the days'],
    ['jam','One ting mi seek stay inna God house','one thing I seek: to stay in God’s house'],
  ] },
  { text: `{{pcm}}; {{yo}}. {{he}}, and {{de}}. For real, he sets me on solid rock. {{fr}}; {{es}}.`, sw: [
    ['pcm','for trouble God hide me','in trouble God hides me'],
    ['yo','ní àgọ́ rẹ ni mo farapamọ́','in his tent I am hidden'],
    ['de','auf einen Felsen stellt er mich','he sets me on a rock'],
    ['he','beseter ohalo yastireni Adonai','in his tent’s shelter he hides me, LORD'],
    ['fr','il me cache dans sa tente','he hides me in his tent'],
    ['es','me pondrá sobre una roca','he will set me upon a rock'],
  ] },
  { text: `Now {{pcm}}. In his tent {{yo}}; {{de}}, {{he}}. No cap, my joy has a sound: I'll praise the LORD. {{ig}}.`, sw: [
    ['pcm','my head go rise pass enemies','my head will rise above enemies'],
    ['yo','mo rú ẹbọ pẹ̀lú ayọ̀','I offer sacrifices with joy'],
    ['de','im Zelt will ich singen','in the tent I will sing'],
    ['he','ashirah vaazamrah lAdonai beaholo','I will sing and praise the LORD in his tent'],
    ['ig','aga m abụ abụ otuto nye Onyenweanyị','I will sing praise to the LORD'],
  ] },
  { text: `{{pcm}}; {{yo}}, {{de}}. {{he}}—please answer this cry, for real. {{ha}}.`, sw: [
    ['pcm','God hear my voice now','God, hear my voice now'],
    ['yo','ṣàánú fún mi Olúwa','show me mercy, LORD'],
    ['de','antworte mir auf mein Rufen','answer me when I call'],
    ['he','shema Adonai koli ekra','hear my voice, LORD, when I cry'],
    ['ha','Ubangiji ji kukana ka ji ƙaina','LORD, hear my cry and have mercy'],
  ] },
  { text: `You said, “{{pcm}}.” {{yo}}: “{{de}}; {{he}}.” No cap, my heart answered you. {{jam}}.`, sw: [
    ['pcm','make una seek my face','you all should seek my face'],
    ['yo','ọkàn mi dá ọ lóhùn','my heart answered you'],
    ['de','dein Angesicht will ich suchen','your face I want to seek'],
    ['he','et panekha Adonai avakesh','your face, LORD, I seek'],
    ['jam','Yuh say seek yuh face mi seek','you say to seek your face; I seek'],
  ] },
  { text: `{{pcm}}; {{yo}} in anger. {{de}}; {{he}}. Seriously, don't leave me, God who saves me. {{fr}}.`, sw: [
    ['pcm','God no hide face from me','God, do not hide your face from me'],
    ['yo','má lé ìránṣẹ́ rẹ jáde','do not drive away your servant'],
    ['de','du warst meine Hilfe','you were my help'],
    ['he','al titsheni veal taazveni Elohei yishi','do not abandon or forsake me, God of my salvation'],
    ['fr','ne me cache pas ton visage','do not hide your face from me'],
  ] },
  { text: `Even {{pcm}}—{{de}}—{{yo}}. {{he}}; for real, your care takes me in. {{ig}}; {{sw}}.`, sw: [
    ['pcm','mama papa fit leave me','mother and father may leave me'],
    ['yo','Olúwa yóò gbà mí','the LORD will receive me'],
    ['de','selbst Vater und Mutter verlassen mich','even father and mother abandon me'],
    ['he','vAdonai yaasfeni ki azavuni','and the LORD will take me in if they leave me'],
    ['ig','ọ bụrụ na nne na nna ahapụ m Chineke anabata m','if my parents leave me, God receives me'],
    ['sw','wazazi wakiniacha Bwana atanipokea','if my parents leave me, the LORD will receive me'],
  ] },
  { text: `{{pcm}}, LORD; {{he}}. {{yo}} {{de}}—no cap, make the path level because enemies watch me. {{ha}}.`, sw: [
    ['pcm','God teach me your road','God, teach me your road'],
    ['yo','darí mi ní ọ̀nà pẹ̀lẹ́','guide me on a plain path'],
    ['de','wegen meiner Feinde geradeaus','straight ahead because of my enemies'],
    ['he','horeni Adonai darkekha uncheni','teach me your way, LORD, and lead me'],
    ['ha','ka bi da ni tafarki madaidaici','lead me on a straight path'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—false witnesses breathe cruelty, seriously. {{jam}}.`, sw: [
    ['pcm','no give me to enemies','do not give me over to enemies'],
    ['yo','ẹlẹ́rìí èké dìde sí mi','false witnesses rose against me'],
    ['de','sie atmen Grausamkeit aus','they breathe out cruelty'],
    ['he','al titneni benefesh tzarai','do not give me over to my foes’ will'],
    ['jam','False witness dem breathe out cruelty','false witnesses breathe out cruelty'],
  ] },
  { text: `{{de}}—I would have folded without faith. But {{pcm}}: {{he}}, {{yo}}, for real, here among the living. {{fr}}; {{jam}}.`, sw: [
    ['pcm','I believe I go see goodness','I believe I will see goodness'],
    ['yo','rere Olúwa ní ilẹ̀ alààyè','the LORD’s goodness in the land of the living'],
    ['de','sonst wäre ich verzagt','otherwise I would have despaired'],
    ['he','heemanti lirot betuv Adonai','I believed I would see the LORD’s goodness'],
    ['fr','je verrai sa bonté parmi les vivants','I will see his goodness among the living'],
    ['jam','Mi believe mi ago see God goodness','I believe I will see God’s goodness'],
  ] },
  { text: `{{pcm}}. {{de}}; {{yo}}. {{he}}—yes, wait for the LORD again. You got this; he will strengthen your heart. {{ig}}; {{ha}}.`, sw: [
    ['pcm','wait for God no give up','wait for God; do not give up'],
    ['yo','jẹ́ kí ọkàn rẹ lágbára','let your heart be strong'],
    ['de','sei mutig und standhaft','be courageous and steadfast'],
    ['he','kaveh el Adonai chazak','wait for the LORD; be strong'],
    ['ig','chere Onyenweanyị mee ka obi gị sie ike','wait for the LORD; let your heart be strong'],
    ['ha','jira Ubangiji ka zuciyarka ta ƙarfafa','wait for the LORD; let your heart be strengthened'],
  ] },
];

if (rows.length !== 14) throw new Error(`Psalm 27 draft incomplete: ${rows.length}/14 verses`);
writePsalmsDraft(27, rows, 'saved bible.zip Psalm 27 (14 verses)');
