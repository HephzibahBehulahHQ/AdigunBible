import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, hold up—{{he}}. {{pcm}} while {{fr}}; {{yo}} and {{de}} as the crowd closes in. {{ha}}. For real, trouble keeps multiplying.`,
    sw: [
      ['pcm', 'My enemies don plenty for ground', 'my enemies have become many'],
      ['yo', 'Olúwa àwọn ọ̀tá mi pọ̀ gan', 'LORD, my enemies are very many'],
      ['de', 'Meine Feinde werden immer zahlreicher', 'my enemies keep growing in number'],
      ['he', 'Adonai mah rabu tzarai rabbim kamim alai', 'LORD, how many are my foes; many rise against me'],
      ['fr', 'mes ennemis se lèvent contre moi', 'my enemies rise against me'],
      ['ha', 'maƙiyana sun yi yawa sosai', 'my enemies have become very many'],
    ],
  },
  {
    text: `So many voices hit my soul with one taunt: “{{pcm}}—{{yo}}.” {{he}}; {{de}}, {{ig}}, {{jam}}. Selah. No cap, they have declared me beyond rescue.`,
    sw: [
      ['pcm', 'Dem say God no go save am', 'they say God will not save him'],
      ['yo', 'kò sí ìgbàlà fún un', 'there is no salvation for him'],
      ['de', 'Viele reden gegen meine Seele', 'many speak against my soul'],
      ['he', 'Rabbim omrim lenafshi ein yeshuatah lo bElohim', 'many say of me that God offers him no salvation'],
      ['ig', 'Ha na-ekwu na Chineke agaghị azọpụta ya', 'they say God will not save him'],
      ['jam', 'Dem seh God nah save him', 'they say God will not save him'],
    ],
  },
  {
    text: `But you, LORD, are my shield—{{pcm}}—and my glory, {{yo}}. You lift my lowered head—{{de}}; {{he}}, {{fr}}, {{jam}}. For real, my head comes back up.`,
    sw: [
      ['pcm', 'God na shield wey cover me', 'God is the shield that covers me'],
      ['yo', 'ìwọ ni ògo mi', 'you are my glory'],
      ['de', 'du hebst meinen Kopf wieder hoch', 'you lift my head up again'],
      ['he', 'Veatah Adonai magen baadi kevodi umerim roshi', 'but you, LORD, are a shield for me, my glory and lifter of my head'],
      ['fr', 'tu relèves ma tête', 'you lift my head'],
      ['jam', 'Yuh lift up mi head', 'you lift up my head'],
    ],
  },
  {
    text: `I called with my own voice—{{pcm}}—and {{yo}}—{{de}}. {{he}}; {{ig}}, {{ha}}. Selah. For real, he heard me from his holy hill.`,
    sw: [
      ['pcm', 'I call God e answer me', 'I called God and he answered me'],
      ['yo', 'ó sì dá mi lóhùn', 'and he answered me'],
      ['de', 'von seinem heiligen Berg her', 'from his holy hill'],
      ['he', "Koli el Adonai ekra vaya'aneni mehar kodsho", 'my voice cried to the LORD and he answered from his holy hill'],
      ['ig', 'Akpọrọ m Onyenweanyị ọ zara m', 'I called the LORD and he answered me'],
      ['ha', 'na kira Ubangiji ya amsa mini', 'I called the LORD and he answered me'],
    ],
  },
  {
    text: `I lay down—{{pcm}}—then {{yo}}, because {{de}}. {{he}}; {{fr}}, {{jam}}. No cap, that waking breath was his support.`,
    sw: [
      ['pcm', 'I sleep for night', 'I slept at night'],
      ['yo', 'mo sì jí padà', 'and I woke again'],
      ['de', 'Gott hielt mich die ganze Nacht', 'God sustained me throughout the night'],
      ['he', 'Ani shakhavti vaishanah hekitztoti ki Adonai yismekheni', 'I lay down and slept; I woke because the LORD sustains me'],
      ['fr', 'je me suis couché puis réveillé', 'I lay down and then woke'],
      ['jam', 'Mi sleep an wake God keep mi', 'I slept and woke; God kept me'],
    ],
  },
  {
    text: `Even if {{pcm}}—{{de}}—I answer {{yo}}. {{he}}; {{ig}}, {{ha}}, {{es}}. No cap, I will not hand fear the final word.`,
    sw: [
      ['pcm', 'Ten thousand people dey surround me', 'ten thousand people surround me'],
      ['yo', 'Èmi kì yóò bẹ̀rù', 'I will not fear'],
      ['de', 'von allen Seiten gegen mich', 'against me on all sides'],
      ['he', 'Lo ira merivvot am asher saviv shatu alai', 'I will not fear myriads of people set against me all around'],
      ['ig', 'Agaghị m atụ egwu ọtụtụ puku mmadụ', 'I will not fear many thousands of people'],
      ['ha', 'ba zan ji tsoron dubban mutane ba', 'I will not fear thousands of people'],
      ['es', 'no temeré a miles alrededor', 'I will not fear thousands around me'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. {{he}}; {{de}}. {{ha}} and {{jam}}—for real, LORD, the cry for rescue stays urgent even after the wicked teeth break.`,
    sw: [
      ['pcm', 'God rise save me now', 'God, arise and save me now'],
      ['yo', 'Dìde Olúwa gba mi là', 'arise, LORD, save me'],
      ['de', 'die Zähne der Bösen zerbrichst du', 'you break the teeth of the wicked'],
      ['he', 'Kumah Adonai hoshieni Elohai ki hikita et kol oyvai lechi', 'arise LORD, save me my God, for you struck all my enemies on the cheek'],
      ['ha', 'Ubangiji ka tashi ka cece ni', 'LORD, rise and save me'],
      ['jam', 'LORD rise up an save mi', 'LORD, rise and save me'],
    ],
  },
  {
    text: `Salvation belongs to the LORD—{{pcm}}, {{de}}. His blessing, {{fr}}, rests {{ig}} and {{sw}}; {{yo}}. {{he}}. Selah; for real, both rescue and blessing come from him.`,
    sw: [
      ['pcm', 'Na God get salvation', 'salvation belongs to God'],
      ['yo', 'ìbùkún rẹ wà lórí àwọn ènìyàn rẹ', 'his blessing is on his people'],
      ['de', 'Rettung gehört dem HERRN allein', 'salvation belongs to the LORD alone'],
      ['he', 'LaAdonai hayeshuah al amkha birkhatekha selah', 'salvation belongs to the LORD; your blessing is on your people; selah'],
      ['fr', 'sa bénédiction', 'his blessing'],
      ['ig', 'n’elu ndị ya', 'upon his people'],
      ['sw', 'kwa watu wake', 'for his people'],
    ],
  },
];

writePsalmsDraft(3, rows, 'saved bible.zip Psalm 3 (eight verses)');
