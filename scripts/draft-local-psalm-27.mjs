import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `The LORD lights my way and rescues me—{{he}}—so who exactly gets to scare me? He is the stronghold keeping my life safe: {{pcm}}. {{yo}}; {{de}}. For real, fear has no claim on me. {{fr}}.`, sw: [
    ['pcm','God light my road save my life','God lights my road and saves my life'],
    ['yo','Olúwa ni ìmọ́lẹ̀ àti ìgbàlà mi','the LORD is my light and salvation'],
    ['de','Der HERR ist mein Licht und Heil','the LORD is my light and salvation'],
    ['he','Adonai ori veyishi mimi ira','the LORD is my light and salvation; whom shall I fear'],
    ['fr','le Seigneur est ma lumière et mon salut','the LORD is my light and salvation'],
  ] },
  { text: `When violent enemies rushed in, hungry to tear me apart, they were the ones who lost their footing and fell—{{he}}. Hold up, {{pcm}}; {{yo}}; {{de}}. Their attack flipped on them. {{ig}}.`, sw: [
    ['pcm','Enemy rush me dem stumble fall','enemies rushed at me; they stumbled and fell'],
    ['yo','Àwọn ọ̀tá mi kọsẹ̀ wọ́n sì ṣubú','my enemies stumbled and fell'],
    ['de','Meine Feinde stolperten und fielen hin','my enemies stumbled and fell'],
    ['he','Bikrov alai mereim leechol et besari hemah khashlu venafalu','when evildoers approached to eat my flesh, they stumbled and fell'],
    ['ig','ndị iro m sụrụ ngọngọ daa','my enemies stumbled and fell'],
  ] },
  { text: `Even if an entire army camps against me, my heart will not cave. Even if war breaks loose, I am still locked in with trust—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, courage holds. {{ha}}.`, sw: [
    ['pcm','Whole army surround me I no fear','a whole army surrounds me; I do not fear'],
    ['yo','Bí ogun bá yí mi ká mi ò bẹ̀rù','though an army surrounds me, I do not fear'],
    ['de','Auch bei einem Heer habe ich keine Angst','even facing an army I am not afraid'],
    ['he','Im tachaneh alai machaneh lo yira libi','though an army camps against me, my heart will not fear'],
    ['ha','ko sojoji sun kewaye ni ban ji tsoro','even if soldiers surround me, I do not fear'],
  ] },
  { text: `One ask. One pursuit. I want to live in the LORD's house all my days, take in his beauty, and seek him in his temple—{{he}}. {{pcm}}; {{yo}}; {{de}}. Highkey, that is the place I want to stay. {{jam}}.`, sw: [
    ['pcm','One thing I want stay God house','one thing I want: to stay in God’s house'],
    ['yo','Ohun kan ni mo ń wá ilé Olúwa','one thing I seek: the LORD’s house'],
    ['de','Eines suche ich wohnen im Haus des HERRN','one thing I seek: dwelling in the LORD’s house'],
    ['he','Achat shaalti meet Adonai otah avakesh shivti beveit Adonai','one thing I asked and seek: to dwell in the LORD’s house'],
    ['jam','One ting mi seek stay inna God house','one thing I seek: to stay in God’s house'],
  ] },
  { text: `When trouble pulls up, he will tuck me inside his shelter, keep me hidden in the heart of his tent, then lift me onto a rock—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, he gives me solid ground. {{fr}}; {{es}}.`, sw: [
    ['pcm','God hide me for trouble time','God hides me in time of trouble'],
    ['yo','Ó pa mí mọ́ ní ọjọ́ ìpọ́njú','he shelters me on the day of trouble'],
    ['de','Er verbirgt mich am Tag der Not','he hides me on the day of trouble'],
    ['he','Ki yitzpeneni besukkoh beyom raah beseter ohalo','he shelters me in his pavilion during trouble, in his tent’s hiding place'],
    ['fr','il me cache dans sa tente','he hides me in his tent'],
    ['es','me pondrá sobre una roca','he will set me upon a rock'],
  ] },
  { text: `Now he lifts my head above the enemies circling me; I am bringing joy-filled sacrifices into his tent and singing praise aloud—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, this joy has a sound. {{ig}}.`, sw: [
    ['pcm','God raise my head over enemies','God raises my head above enemies'],
    ['yo','Ó gbé orí mi ga ju ọ̀tá lọ','he lifted my head above enemies'],
    ['de','Er hebt mein Haupt über Feinde','he lifts my head above enemies'],
    ['he','Veyatah yarum roshi al oyvai ashirah vaazamrah lAdonai','now my head rises above enemies; I sing and praise the LORD'],
    ['ig','aga m abụ abụ otuto nye Onyenweanyị','I will sing praise to the LORD'],
  ] },
  { text: `LORD, hear my actual voice as I call to you. Please be merciful; please answer—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, this cry is coming from me. {{ha}}.`, sw: [
    ['pcm','God hear my cry show mercy','God, hear my cry and show mercy'],
    ['yo','Olúwa gbọ́ ohùn mi ṣàánú mi','LORD, hear my voice and have mercy'],
    ['de','HERR höre meinen Ruf und erbarme dich','LORD, hear my cry and have mercy'],
    ['he','Shema Adonai koli ekra vechaneni vaaneni','hear my voice, LORD, when I call; be gracious and answer'],
    ['ha','Ubangiji ji kukana ka ji ƙaina','LORD, hear my cry and have mercy'],
  ] },
  { text: `You said, “Seek my face,” and my heart answered right back: “LORD, your face is what I am seeking”—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, I am coming toward you. {{jam}}.`, sw: [
    ['pcm','God call seek face I answer','God calls to seek his face; I answer'],
    ['yo','O pè mí wá ojú rẹ mo dáhùn','you called me to seek your face; I answered'],
    ['de','Du rufst suche mein Angesicht ich antworte','you call to seek your face; I answer'],
    ['he','Bakshu fanai et panekha Adonai avakesh','seek my face; your face, LORD, I seek'],
    ['jam','Yuh say seek yuh face mi seek','you say to seek your face; I seek'],
  ] },
  { text: `Please do not hide your face or shove your servant away in anger. You have helped me before; God who saves me, do not abandon me now—{{he}}. {{pcm}}; {{yo}}; {{de}}. Seriously, stay with me. {{fr}}.`, sw: [
    ['pcm','God no leave me you help before','God, do not leave me; you helped before'],
    ['yo','Má fi mí sílẹ̀ o ti ràn mí lọ́wọ́','do not leave me; you helped me'],
    ['de','Verlass mich nicht du hast mir geholfen','do not abandon me; you have helped me'],
    ['he','Al tastar panekha mimeni ezrati hayita al titsheni','do not hide your face from me; you were my help; do not forsake me'],
    ['fr','ne me cache pas ton visage','do not hide your face from me'],
  ] },
  { text: `Even if my father and mother walk away from me, the LORD will gather me into his care—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, I will not be left outside. {{ig}}; {{sw}}.`, sw: [
    ['pcm','Even mama papa leave God receive me','even if my parents leave, God receives me'],
    ['yo','Bí baba àti ìyá bá fi mí sílẹ̀ Olúwa gbà mí','if father and mother leave me, the LORD receives me'],
    ['de','Selbst wenn Eltern mich verlassen nimmt Gott mich auf','even if my parents leave me, God receives me'],
    ['he','Ki avi veimi azavuni vAdonai yaasfeni','though my father and mother abandon me, the LORD takes me in'],
    ['ig','ọ bụrụ na nne na nna ahapụ m Chineke anabata m','if my parents leave me, God receives me'],
    ['sw','wazazi wakiniacha Bwana atanipokea','if my parents leave me, the LORD will receive me'],
  ] },
  { text: `Teach me your way, LORD, and set my feet on a straight, level path; enemies are watching for a wrong turn—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, keep me steady. {{ha}}.`, sw: [
    ['pcm','God teach me straight road against enemies','God, teach me the straight way before enemies'],
    ['yo','Olúwa kọ́ mi ní ọ̀nà títọ́','LORD, teach me the straight way'],
    ['de','HERR führe mich auf geradem Weg','LORD, guide me on a straight path'],
    ['he','Horeni Adonai darkekha uncheni beorach mishor','teach me your way, LORD, and lead me on an even path'],
    ['ha','ka bi da ni tafarki madaidaici','lead me on a straight path'],
  ] },
  { text: `Do not hand me over to what my enemies want. False witnesses are up against me, breathing cruelty like it is air—{{pcm}}; {{yo}}; {{de}}; {{he}}. Seriously, protect me from their lies. {{jam}}.`, sw: [
    ['pcm','No give me to lying enemies','do not hand me to lying enemies'],
    ['yo','Má fi mí lé àwọn ẹlẹ́rìí èké lọ́wọ́','do not hand me to false witnesses'],
    ['de','Gib mich nicht falschen Zeugen preis','do not hand me over to false witnesses'],
    ['he','Al titneni benefesh tzarai ki kamu vi edei sheker','do not hand me to my foes, for false witnesses rose against me'],
    ['jam','False witness dem breathe out cruelty','false witnesses breathe out cruelty'],
  ] },
  { text: `I would have folded if I had not trusted that I would see the LORD's goodness while I am still here among the living—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, that hope kept me standing. {{fr}}; {{jam}}.`, sw: [
    ['pcm','I trust God goodness for living land','I trust God’s goodness in the land of the living'],
    ['yo','Mo gbàgbọ́ pé màá rí rere Olúwa láàyè','I believe I will see the LORD’s goodness while alive'],
    ['de','Ich glaube Gottes Güte im Leben zu sehen','I believe I will see God’s goodness in life'],
    ['he','Lule heemanti lirot betuv Adonai beeretz chayim','if I had not believed to see the LORD’s goodness in the land of the living'],
    ['fr','je verrai sa bonté parmi les vivants','I will see his goodness among the living'],
    ['jam','Mi believe mi ago see God goodness','I believe I will see God’s goodness'],
  ] },
  { text: `Wait for the LORD. Courage up; let him put strength back into your heart. Yes, keep waiting for the LORD—{{pcm}}; {{yo}}; {{de}}; {{he}}. You got this, because he will strengthen you. {{ig}}; {{ha}}.`, sw: [
    ['pcm','Wait for God make your heart strong','wait for God; let your heart be strong'],
    ['yo','Dúró de Olúwa mú ọkàn rẹ lágbára','wait for the LORD; strengthen your heart'],
    ['de','Warte auf den HERRN sei mutig','wait for the LORD; be courageous'],
    ['he','Kaveh el Adonai chazak veyaametz libekha','wait for the LORD; be strong and let your heart take courage'],
    ['ig','chere Onyenweanyị mee ka obi gị sie ike','wait for the LORD; let your heart be strong'],
    ['ha','jira Ubangiji ka zuciyarka ta ƙarfafa','wait for the LORD; let your heart be strengthened'],
  ] },
];

if (rows.length !== 14) throw new Error(`Psalm 27 draft incomplete: ${rows.length}/14 verses`);
writePsalmsDraft(27, rows, 'saved bible.zip Psalm 27 (14 verses)');
