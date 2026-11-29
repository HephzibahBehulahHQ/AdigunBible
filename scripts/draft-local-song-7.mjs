import { writeSongDraft } from './song-local-common.mjs';

const rows = [
  {
    text: `Seriously, your feet look beautiful in sandals, prince's daughter; even the curve of your thighs is like jewels shaped by a master craftsperson. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}.`,
    sw: [
      ['pcm', 'Your feet for sandals fine well well', 'your feet look very beautiful in sandals'],
      ['yo', 'Ẹsẹ̀ rẹ lẹ́wà nínú bàtà ọmọ ọba', 'your feet are beautiful in sandals, royal daughter'],
      ['de', 'Deine Füße in Sandalen sind wunderschön', 'your feet in sandals are beautiful'],
      ['he', 'Mah yafu paamayikh banealim bat nadiv', 'how beautiful your feet in sandals, noble daughter'],
      ['fr', 'tes pieds chaussés sont si beaux', 'your sandaled feet are so beautiful'],
    ],
  },
  {
    text: `Your navel is a round cup that never runs out of wine; your belly rises like a mound of wheat framed by lilies. Hold up, each image stays bright. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ig}}.`,
    sw: [
      ['pcm', 'Your belle like heap of wheat with lilies', 'your belly is like a mound of wheat with lilies'],
      ['yo', 'Ikùn rẹ bí òkìtì ọkà pẹ̀lú lílì', 'your belly is like a mound of grain with lilies'],
      ['de', 'Dein Bauch gleicht einem Weizenhaufen mit Lilien', 'your belly is like a heap of wheat with lilies'],
      ['he', 'Shorrekh agan hasahar bitnekh aremat chittim', 'your navel is a round bowl, your belly a heap of wheat'],
      ['ig', 'Afọ gị yiri ikpo ọka', 'your belly resembles a heap of grain'],
    ],
  },
  {
    text: `Your two breasts look like twin young gazelles, side by side. For real, that is the comparison he gives. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ha}}.`,
    sw: [
      ['pcm', 'Your two breast like twin young deer', 'your two breasts are like twin young deer'],
      ['yo', 'Ọmú rẹ méjì bí ọmọ àgbọ̀nrín ìbejì', 'your two breasts are like twin fawns'],
      ['de', 'Deine Brüste gleichen zwei jungen Rehen', 'your breasts resemble two young deer'],
      ['he', 'Shnei shadayikh kishnei ofarim teomei tzeviyah', 'your two breasts are like twin young gazelles'],
      ['ha', 'Ƙirjinki biyu kamar tagwayen barewa', 'your two breasts are like twin gazelles'],
    ],
  },
  {
    text: `Your neck stands like an ivory tower; your eyes shine like Heshbon's pools by Bathrabbim gate. Your nose rises like Lebanon's tower facing Damascus. No cap, the whole landscape shows up in his praise. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{jam}}.`,
    sw: [
      ['pcm', 'Your neck like ivory tower eyes like pools', 'your neck is like an ivory tower, eyes like pools'],
      ['yo', 'Ọrùn rẹ bí ilé ìṣọ́ eyín erin', 'your neck is like an ivory tower'],
      ['de', 'Dein Hals gleicht einem Turm aus Elfenbein', 'your neck resembles an ivory tower'],
      ['he', 'Tzavarekh kemigdal hashen einayikh berekhot becheshbon', 'your neck is an ivory tower, your eyes pools in Heshbon'],
      ['jam', 'Yuh neck like one ivory tower', 'your neck is like an ivory tower'],
    ],
  },
  {
    text: `Your head has Mount Carmel's proud shape; your hair glows like purple cloth, and even the king is caught by those flowing locks. Highkey, he cannot look away. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}.`,
    sw: [
      ['pcm', 'Your head like Carmel hair shine purple', 'your head is like Carmel and hair like purple'],
      ['yo', 'Orí rẹ bí Karmeli irun rẹ bí àlùkò', 'your head is like Carmel, your hair like purple'],
      ['de', 'Dein Haupt gleicht Karmel dein Haar Purpur', 'your head resembles Carmel and your hair purple'],
      ['he', 'Roshekh alayikh kakarmel vedalat roshekh kaargaman', 'your head is like Carmel and your hair like purple'],
      ['fr', 'tes cheveux brillent comme la pourpre', 'your hair shines like purple cloth'],
    ],
  },
  {
    text: `How beautiful you are, my love; how much delight there is in you. For real, his praise is overflowing. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ig}}.`,
    sw: [
      ['pcm', 'You fine well well my love', 'you are very beautiful, my love'],
      ['yo', 'Ìwọ lẹ́wà ó sì dùn láti fẹ́', 'you are beautiful and delightful to love'],
      ['de', 'Wie schön und wie lieblich du bist', 'how beautiful and lovely you are'],
      ['he', 'Mah yafit umah naamet ahavah bataanugim', 'how beautiful and pleasant you are, love, among delights'],
      ['ig', 'Ị mara mma nke ukwuu', 'you are very beautiful'],
    ],
  },
  {
    text: `Your figure rises like a palm tree; your breasts hang like clusters of grapes. Hold up, the garden imagery keeps growing. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ha}}.`,
    sw: [
      ['pcm', 'Your body tall like palm tree', 'your stature is tall like a palm tree'],
      ['yo', 'Ìdúró rẹ dà bí igi ọ̀pẹ', 'your stature is like a palm tree'],
      ['de', 'Deine Gestalt gleicht einer Palme', 'your stature resembles a palm tree'],
      ['he', 'Zot komatekh damtah letamar veshadayikh leeshkolot', 'your stature is like a palm, your breasts like clusters'],
      ['ha', 'Tsayinki kamar itacen dabino', 'your stature is like a palm tree'],
    ],
  },
  {
    text: `He says he will climb that palm and take hold of its branches; may her breasts be like vine clusters and her breath smell of apples. For real, the fruit imagery turns intimate. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{jam}}.`,
    sw: [
      ['pcm', 'I go climb palm tree hold branches', 'I will climb the palm and hold its branches'],
      ['yo', 'Màá gun igi ọ̀pẹ kí n di ẹ̀ka', 'I will climb the palm and hold its branches'],
      ['de', 'Ich steige auf die Palme und fasse Zweige', 'I climb the palm and grasp its branches'],
      ['he', 'Amarti eeleh vetamar ochazah besansinnav', 'I said I will climb the palm and take its branches'],
      ['jam', 'Mi ago climb di palm tree', 'I will climb the palm tree'],
    ],
  },
  {
    text: `Your mouth is like the finest wine; it flows gently to my beloved and even sets sleeping lips speaking. No cap, this sweetness has a voice. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}.`,
    sw: [
      ['pcm', 'Your mouth sweet like best wine', 'your mouth is sweet like the best wine'],
      ['yo', 'Ẹnu rẹ bí ọtí wáìnì dídùn jù', 'your mouth is like the sweetest wine'],
      ['de', 'Dein Mund ist wie der beste Wein', 'your mouth is like the best wine'],
      ['he', 'Vechikekh keyein hatov holekh ledodi lemeisharim', 'your mouth is like fine wine flowing smoothly to my beloved'],
      ['fr', 'ta bouche est comme le meilleur vin', 'your mouth is like the best wine'],
    ],
  },
  {
    text: `I belong to my beloved, and his desire turns toward me. For real, she says where her heart stands. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ig}}; {{es}}.`,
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
    text: `Come on, my beloved; let us head into the fields and spend the night in the villages. For real, she invites him to go with her. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ha}}.`,
    sw: [
      ['pcm', 'Come my love make we go field', 'come, my beloved, let us go into the fields'],
      ['yo', 'Wá olólùfẹ́ mi ká lọ sí pápá', 'come, my beloved, let us go to the field'],
      ['de', 'Komm mein Geliebter wir gehen aufs Feld', 'come my beloved, we go into the field'],
      ['he', 'Lekha dodi netze hasadeh nalinah bakfarim', 'come my beloved, let us go to the fields and stay in villages'],
      ['ha', 'Zo mu tafi zuwa filin', 'come let us go to the field'],
    ],
  },
  {
    text: `At first light we will check the vineyards: have vines budded, have tender grapes appeared, have pomegranates flowered? There, my love, I will give you my affection—no cap. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{jam}}; {{sw}}.`,
    sw: [
      ['pcm', 'Make we wake early go vineyard', 'let us wake early and go to the vineyard'],
      ['yo', 'Ká jí kutukutu lọ sí ọgbà àjàrà', 'let us rise early and go to the vineyard'],
      ['de', 'Wir gehen früh in die Weinberge', 'we go early into the vineyards'],
      ['he', 'Nashkimah lakramim nireh im parchah hagefen', 'let us rise early to vineyards and see whether the vine blossomed'],
      ['jam', 'We wake early go a di vineyard', 'we rise early and go to the vineyard'],
      ['sw', 'Twende mapema kwenye shamba la mizabibu', 'let us go early to the vineyard'],
    ],
  },
  {
    text: `Mandrakes send up their fragrance; at our doors wait every kind of good fruit, new and old, saved for you, my beloved. For real, she has kept them ready. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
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
