import { writeSongDraft } from './song-local-common.mjs';

const rows = [
  {
    text: `Seriously, {{pcm}}, prince's daughter—{{yo}}. Even the curves of your thighs, {{de}}, {{he}}: jewels shaped by a master craftsperson. {{fr}}.`,
    sw: [
      ['pcm', 'Your feet fine for sandals', 'your feet are beautiful in sandals'],
      ['yo', 'ọmọ ọba obìnrin lẹ́wà', 'beautiful royal daughter'],
      ['de', 'deine Hüften sind wie Juwelen', 'your hips are like jewels'],
      ['he', 'Chalaim maaseh yedei aman', 'jewels made by an artisan’s hands'],
      ['fr', 'tes pieds chaussés sont si beaux', 'your sandaled feet are so beautiful'],
    ],
  },
  {
    text: `{{pcm}}—a round cup, {{yo}}. Your belly, {{de}}, {{he}}. Hold up, wheat and lilies all in one image. {{ig}}.`,
    sw: [
      ['pcm', 'Your navel be round cup', 'your navel is a round cup'],
      ['yo', 'ọtí wáìnì kò tán nínú rẹ', 'wine does not run out inside it'],
      ['de', 'dein Bauch gleicht einem Weizenhaufen', 'your belly is like a heap of wheat'],
      ['he', 'Aremat chittim sugah bashoshanim', 'a wheat mound ringed by lilies'],
      ['ig', 'Afọ gị yiri ikpo ọka', 'your belly resembles a heap of grain'],
    ],
  },
  {
    text: `Your two breasts, {{pcm}}—{{yo}}, {{de}}, {{he}}. For real, twin young gazelles side by side. {{ha}}.`,
    sw: [
      ['pcm', 'Your two breast like twin young deer', 'your two breasts are like twin young deer'],
      ['yo', 'Ọmú rẹ méjì bí ọmọ àgbọ̀nrín ìbejì', 'your two breasts are like twin fawns'],
      ['de', 'Deine Brüste gleichen zwei jungen Rehen', 'your breasts resemble two young deer'],
      ['he', 'Shnei shadayikh kishnei ofarim teomei tzeviyah', 'your two breasts are like twin young gazelles'],
      ['ha', 'Ƙirjinki biyu kamar tagwayen barewa', 'your two breasts are like twin gazelles'],
    ],
  },
  {
    text: `{{pcm}}; {{yo}} by Bathrabbim gate. Your nose, {{de}}, {{he}} toward Damascus. No cap, the whole landscape shows up in his praise. {{jam}}.`,
    sw: [
      ['pcm', 'Your neck like ivory tower', 'your neck is like an ivory tower'],
      ['yo', 'ojú rẹ bí adágún Heṣiboni', 'your eyes are like Heshbon’s pools'],
      ['de', 'wie der Turm des Libanon', 'like the tower of Lebanon'],
      ['he', 'Migdal halevanon tzofeh pnei Damesek', 'the tower of Lebanon faces Damascus'],
      ['jam', 'Yuh neck like one ivory tower', 'your neck is like an ivory tower'],
    ],
  },
  {
    text: `{{pcm}}—Mount Carmel high; {{yo}} like purple cloth. {{de}} in those flowing locks, {{he}}. Highkey, even the king cannot look away. {{fr}}.`,
    sw: [
      ['pcm', 'Your head high like Carmel', 'your head is high like Carmel'],
      ['yo', 'irun rẹ dà bí àlùkò', 'your hair is like purple cloth'],
      ['de', 'der König bleibt darin gefangen', 'the king is caught in it'],
      ['he', 'Melekh asur barhatim bisearekha', 'the king is held by your flowing locks'],
      ['fr', 'tes cheveux brillent comme la pourpre', 'your hair shines like purple cloth'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}, my love. {{yo}}, {{de}}; every bit of you brings delight. For real, his praise is overflowing. {{ig}}.`,
    sw: [
      ['pcm', 'You fine well well my love', 'you are very beautiful, my love'],
      ['yo', 'Ìwọ lẹ́wà ó sì dùn láti fẹ́', 'you are beautiful and delightful to love'],
      ['de', 'Wie schön und wie lieblich du bist', 'how beautiful and lovely you are'],
      ['he', 'Mah yafit umah naamet ahavah bataanugim', 'how beautiful and pleasant you are, love, among delights'],
      ['ig', 'Ị mara mma nke ukwuu', 'you are very beautiful'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}; your breasts, {{he}}, clustered like fruit. {{de}}. Hold up, the palm-tree image keeps growing. {{ha}}.`,
    sw: [
      ['pcm', 'Your body tall like palm tree', 'your stature is tall like a palm tree'],
      ['yo', 'Ìdúró rẹ dà bí igi ọ̀pẹ', 'your stature is like a palm tree'],
      ['de', 'Deine Gestalt gleicht einer Palme', 'your stature resembles a palm tree'],
      ['he', 'Zot komatekh damtah letamar veshadayikh leeshkolot', 'your stature is like a palm, your breasts like clusters'],
      ['ha', 'Tsayinki kamar itacen dabino', 'your stature is like a palm tree'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}—I will take hold of its branches, {{he}}. May your breasts cluster like grapes and your breath, {{de}}, smell of apples. For real, the fruit imagery turns intimate. {{jam}}.`,
    sw: [
      ['pcm', 'I go climb palm tree hold branches', 'I will climb the palm and hold its branches'],
      ['yo', 'Màá gun igi ọ̀pẹ kí n di ẹ̀ka', 'I will climb the palm and hold its branches'],
      ['de', 'dein Atem duftet nach Äpfeln', 'your breath smells of apples'],
      ['he', 'Amarti eeleh vetamar ochazah besansinnav', 'I said I will climb the palm and take its branches'],
      ['jam', 'Mi ago climb di palm tree', 'I will climb the palm tree'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. {{he}} flows gently to my beloved; {{de}}, even sleeping lips start speaking. No cap, this sweetness has a voice. {{fr}}.`,
    sw: [
      ['pcm', 'Your mouth sweet like best wine', 'your mouth is sweet like the best wine'],
      ['yo', 'Ẹnu rẹ bí ọtí wáìnì dídùn jù', 'your mouth is like the sweetest wine'],
      ['de', 'schlafende Lippen beginnen zu sprechen', 'sleeping lips begin to speak'],
      ['he', 'Vechikekh keyein hatov holekh ledodi lemeisharim', 'your mouth is like fine wine flowing smoothly to my beloved'],
      ['fr', 'ta bouche est comme le meilleur vin', 'your mouth is like the best wine'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}, {{de}}; his desire turns toward me. For real, she knows where her heart stands. {{ig}}, {{es}}.`,
    sw: [
      ['pcm', 'I belong to my love e want me', 'I belong to my beloved and he desires me'],
      ['yo', 'Èmi jẹ́ ti olólùfẹ́ mi ó fẹ́ mí', 'I belong to my beloved and he desires me'],
      ['de', 'Ich gehöre meinem Geliebten er verlangt nach mir', 'I belong to my beloved and he desires me'],
      ['he', 'Ani ledodi vealai teshukato', 'I belong to my beloved and his desire is for me'],
      ['ig', 'Abụ m nke onye m hụrụ n’anya', 'I belong to my beloved'],
      ['es', 'soy de mi amado', 'I am my beloved’s'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. {{he}}, beloved; {{de}} and spend the night in the villages. For real, come with me. {{ha}}.`,
    sw: [
      ['pcm', 'Come my love make we go field', 'come, my beloved, let us go into the fields'],
      ['yo', 'Wá olólùfẹ́ mi ká lọ sí pápá', 'come, my beloved, let us go to the field'],
      ['de', 'Komm mein Geliebter wir gehen aufs Feld', 'come my beloved, we go into the field'],
      ['he', 'Lekha dodi netze hasadeh nalinah bakfarim', 'come my beloved, let us go to the fields and stay in villages'],
      ['ha', 'Zo mu tafi zuwa filin', 'come let us go to the field'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}} at first light. {{he}}: have the vines budded, tender grapes appeared, pomegranates flowered? There, {{de}}, I will give you my affection—no cap. {{jam}}, {{sw}}.`,
    sw: [
      ['pcm', 'Make we wake early go vineyard', 'let us wake early and go to the vineyard'],
      ['yo', 'Ká jí kutukutu lọ sí ọgbà àjàrà', 'let us rise early and go to the vineyard'],
      ['de', 'mein Geliebter ich schenke dir Liebe', 'my beloved, I give you love'],
      ['he', 'Nashkimah lakramim nireh im parchah hagefen', 'let us rise early to vineyards and see whether the vine blossomed'],
      ['jam', 'We wake early go a di vineyard', 'we rise early and go to the vineyard'],
      ['sw', 'Twende mapema kwenye shamba la mizabibu', 'let us go early to the vineyard'],
    ],
  },
  {
    text: `{{he}}—mandrakes perfume the air. {{pcm}} at our doors; {{yo}}, {{de}}, all saved for you, my beloved. For real, {{fr}}, {{ig}}, {{ha}}, {{jam}}—new and old gifts ready.`,
    sw: [
      ['pcm', 'New and old fruit dey our door', 'new and old fruit are at our door'],
      ['yo', 'Èso tuntun àti àtijọ́ wà lẹ́nu ibodè', 'new and old fruit are by the gate'],
      ['de', 'Neue und alte Früchte liegen vor unseren Türen', 'new and old fruit lie before our doors'],
      ['he', 'Hadudaim natnu reach veal petacheinu kol megadim', 'mandrakes give fragrance and all delights are at our doors'],
      ['fr', 'des fruits nouveaux et anciens t’attendent', 'new and old fruits await you'],
      ['ig', 'Mkpụrụ ọhụrụ na nke ochie dị', 'new and old fruits are present'],
      ['ha', 'Sabbin kayan marmari da tsofaffi', 'new and old fruits'],
      ['jam', 'New an old fruit deh yah fi yuh', 'new and old fruit are here for you'],
    ],
  },
];

writeSongDraft(7, rows);
