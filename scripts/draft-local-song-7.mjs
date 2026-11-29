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
    text: `{{he}}—{{pcm}}, {{yo}}; {{de}} in the image. For real, his praise rests on twin young gazelles. {{ha}}.`,
    sw: [
      ['pcm', 'your two breast dey paired', 'your two breasts are a pair'],
      ['yo', 'bí ọmọ àgbọ̀nrín ìbejì', 'like twin young gazelles'],
      ['de', 'zwei junge Gazellen nebeneinander', 'two young gazelles side by side'],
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
    text: `{{he}}—{{pcm}}, my love. {{yo}}; {{de}}. For real, every bit of you brings delight. {{ig}}.`,
    sw: [
      ['pcm', 'you fine well well', 'you are very beautiful'],
      ['yo', 'ìfẹ́ rẹ dùn gan-an', 'your love is very delightful'],
      ['de', 'Liebe voller süßer Freuden', 'love full of sweet delights'],
      ['he', 'Mah yafit umah naamet ahavah bataanugim', 'how beautiful and pleasant you are, love, among delights'],
      ['ig', 'Ị mara mma nke ukwuu', 'you are very beautiful'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. Hold up, the palm-tree image keeps growing. {{ha}}.`,
    sw: [
      ['pcm', 'your body tall like palm', 'your stature is like a palm'],
      ['yo', 'ọmú rẹ dà bí ìṣùpọ̀ èso', 'your breasts are like clusters of fruit'],
      ['de', 'Fruchtbüschel hängen an der Palme', 'fruit clusters hang on the palm'],
      ['he', 'Zot komatekh damtah letamar veshadayikh leeshkolot', 'your stature is like a palm, your breasts like clusters'],
      ['ha', 'Tsayinki kamar itacen dabino', 'your stature is like a palm tree'],
    ],
  },
  {
    text: `{{he}}—{{pcm}} and {{yo}}. May your breasts cluster like fruit, while {{de}}. For real, the palm-tree image turns intimate. {{jam}}.`,
    sw: [
      ['pcm', 'I go climb di palm', 'I will climb the palm tree'],
      ['yo', 'màá di àwọn ẹ̀ka rẹ', 'I will hold its branches'],
      ['de', 'dein Atem duftet nach Äpfeln', 'your breath smells of apples'],
      ['he', 'Amarti eeleh vetamar ochazah besansinnav', 'I said I will climb the palm and take its branches'],
      ['jam', 'Mi ago climb di palm tree', 'I will climb the palm tree'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, fine wine flows toward the beloved and makes sleeping lips speak. {{fr}}.`,
    sw: [
      ['pcm', 'your mouth be finest wine', 'your mouth is like fine wine'],
      ['yo', 'ó ń ṣàn lọ́rẹ̀ẹ́rẹ̀ sí olólùfẹ́', 'it flows smoothly to the beloved'],
      ['de', 'schlafende Lippen beginnen zu sprechen', 'sleeping lips begin to speak'],
      ['he', 'Vechikekh keyein hatov holekh ledodi lemeisharim', 'your mouth is like fine wine flowing smoothly to my beloved'],
      ['fr', 'ta bouche est comme le meilleur vin', 'your mouth is like the best wine'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}, and {{de}}. For real, I know to whom I belong, and his longing turns my way. {{ig}}, {{es}}.`,
    sw: [
      ['pcm', 'I belong to my love', 'I belong to my beloved'],
      ['yo', 'ó fẹ́ mí gan-an', 'he strongly desires me'],
      ['de', 'sein Verlangen gilt mir', 'his desire is directed toward me'],
      ['he', 'Ani ledodi vealai teshukato', 'I belong to my beloved and his desire is for me'],
      ['ig', 'Abụ m nke onye m hụrụ n’anya', 'I belong to my beloved'],
      ['es', 'soy de mi amado', 'I am my beloved’s'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}, my beloved. {{yo}} and {{de}}. For real, come with me into the fields and let us spend the night in the villages. {{ha}}.`,
    sw: [
      ['pcm', 'come with me my love', 'come with me, my beloved'],
      ['yo', 'ká lọ sí pápá pọ̀', 'let us go to the field together'],
      ['de', 'übernachten wir in den Dörfern', 'let us spend the night in the villages'],
      ['he', 'Lekha dodi netze hasadeh nalinah bakfarim', 'come my beloved, let us go to the fields and stay in villages'],
      ['ha', 'Zo mu tafi zuwa filin', 'come let us go to the field'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}, {{yo}} at first light. Have the vines budded, tender grapes appeared, pomegranates flowered? There, {{de}}—no cap. {{jam}}, {{sw}}.`,
    sw: [
      ['pcm', 'make we wake early', 'let us rise early'],
      ['yo', 'lọ sí ọgbà àjàrà', 'go to the vineyard'],
      ['de', 'mein Geliebter ich schenke dir Liebe', 'my beloved, I give you love'],
      ['he', 'Nashkimah lakramim nireh im parchah hagefen', 'let us rise early to vineyards and see whether the vine blossomed'],
      ['jam', 'We wake early go a di vineyard', 'we rise early and go to the vineyard'],
      ['sw', 'Twende mapema kwenye shamba la mizabibu', 'let us go early to the vineyard'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}} at our doors; {{de}}, my beloved. For real, {{fr}}, {{ig}}, {{ha}}, {{jam}}—new and old gifts ready.`,
    sw: [
      ['pcm', 'mandrakes dey sweet for air', 'mandrakes send fragrance into the air'],
      ['yo', 'èso tuntun àti àtijọ́ wà', 'new and old fruit are here'],
      ['de', 'für dich habe ich sie bewahrt', 'I have saved them for you'],
      ['he', 'Hadudaim natnu reach veal petacheinu kol megadim', 'mandrakes give fragrance and all delights are at our doors'],
      ['fr', 'des fruits nouveaux et anciens t’attendent', 'new and old fruits await you'],
      ['ig', 'Mkpụrụ ọhụrụ na nke ochie dị', 'new and old fruits are present'],
      ['ha', 'Sabbin kayan marmari da tsofaffi', 'new and old fruits'],
      ['jam', 'New an old fruit deh yah fi yuh', 'new and old fruit are here for you'],
    ],
  },
];

writeSongDraft(7, rows);
