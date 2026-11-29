import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, hold up—my trouble is multiplying; enemies keep rising all around me. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the crowd against me keeps growing—{{fr}}; {{ha}}.`,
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
    text: `So many voices say of me, “God will not save him.” {{he}}. {{pcm}}; {{yo}}; {{de}}. The taunt cuts deep, no cap. {{ig}}; {{jam}}. Selah.`,
    sw: [
      ['pcm', 'Dem say God no go save am', 'they say God will not save him'],
      ['yo', 'Ọ̀pọ̀ ń sọ pé kò sí ìgbàlà fún un lọ́dọ̀ Ọlọ́run', 'many say there is no salvation for him with God'],
      ['de', 'Viele sagen Gott rettet ihn nicht', 'many say God will not save him'],
      ['he', 'Rabbim omrim lenafshi ein yeshuatah lo bElohim', 'many say of me that God offers him no salvation'],
      ['ig', 'Ha na-ekwu na Chineke agaghị azọpụta ya', 'they say God will not save him'],
      ['jam', 'Dem seh God nah save him', 'they say God will not save him'],
    ],
  },
  {
    text: `But you, LORD, are my shield. {{he}}. You are my glory, the one who lifts my head when it drops—{{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'God na shield wey cover me', 'God is the shield that covers me'],
      ['yo', 'Olúwa ìwọ ni apata mi', 'LORD, you are my shield'],
      ['de', 'Du bist mein Schild und meine Ehre', 'you are my shield and my glory'],
      ['he', 'Veatah Adonai magen baadi kevodi umerim roshi', 'but you, LORD, are a shield for me, my glory and lifter of my head'],
      ['fr', 'tu relèves ma tête', 'you lift my head'],
      ['jam', 'Yuh lift up mi head', 'you lift up my head'],
    ],
  },
  {
    text: `I called out to the LORD with my own voice—{{he}}—and he answered from his holy hill. {{pcm}}; {{yo}}; {{de}}. He heard, for real; {{ig}}; {{ha}}. Selah.`,
    sw: [
      ['pcm', 'I call God e answer me', 'I called God and he answered me'],
      ['yo', 'Mo ké pe Olúwa ó sì dá mi lóhùn', 'I cried to the LORD and he answered me'],
      ['de', 'Ich rief laut und der HERR antwortete', 'I cried aloud and the LORD answered'],
      ['he', "Koli el Adonai ekra vaya'aneni mehar kodsho", 'my voice cried to the LORD and he answered from his holy hill'],
      ['ig', 'Akpọrọ m Onyenweanyị ọ zara m', 'I called the LORD and he answered me'],
      ['ha', 'na kira Ubangiji ya amsa mini', 'I called the LORD and he answered me'],
    ],
  },
  {
    text: `I lay down and slept; then I woke up. Why? The LORD kept me going through the night—{{he}}. {{pcm}}; {{yo}}; {{de}}. That waking breath is his support, no cap. {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'I sleep wake God hold me up', 'I slept and woke because God sustained me'],
      ['yo', 'Mo sùn mo sì jí Olúwa ń gbé mi ró', 'I slept and woke; the LORD sustains me'],
      ['de', 'Ich schlief und erwachte weil Gott mich stützte', 'I slept and woke because God upheld me'],
      ['he', 'Ani shakhavti vaishanah hekitztoti ki Adonai yismekheni', 'I lay down and slept; I woke because the LORD sustains me'],
      ['fr', 'je me suis couché puis réveillé', 'I lay down and then woke'],
      ['jam', 'Mi sleep an wake God keep mi', 'I slept and woke; God kept me'],
    ],
  },
  {
    text: `Even if ten thousands ring me on every side, I will not give fear the final word. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the crowd can surround me and I still refuse to panic—{{ig}}; {{ha}}; {{es}}.`,
    sw: [
      ['pcm', 'Ten thousand surround me I no fear', 'ten thousands surround me, but I do not fear'],
      ['yo', 'Èmi kì yóò bẹ̀rù ọ̀pọ̀ ẹgbẹ̀rún ènìyàn', 'I will not fear many thousands of people'],
      ['de', 'Ich fürchte die vielen Tausenden ringsum nicht', 'I do not fear the many thousands around me'],
      ['he', 'Lo ira merivvot am asher saviv shatu alai', 'I will not fear myriads of people set against me all around'],
      ['ig', 'Agaghị m atụ egwu ọtụtụ puku mmadụ', 'I will not fear many thousands of people'],
      ['ha', 'ba zan ji tsoron dubban mutane ba', 'I will not fear thousands of people'],
      ['es', 'no temeré a miles alrededor', 'I will not fear thousands around me'],
    ],
  },
  {
    text: `Rise up, LORD; save me, my God. {{he}}. You have struck my enemies across the cheek and broken the teeth of the wicked—{{pcm}}; {{yo}}; {{de}}. This is my urgent cry, for real; {{ha}}; {{jam}}.`,
    sw: [
      ['pcm', 'God rise save me break wicked teeth', 'God, rise and save me; break the wicked’s teeth'],
      ['yo', 'Dìde Olúwa gba mi là', 'arise, LORD, save me'],
      ['de', 'Steh auf HERR und rette mich', 'rise, LORD, and save me'],
      ['he', 'Kumah Adonai hoshieni Elohai ki hikita et kol oyvai lechi', 'arise LORD, save me my God, for you struck all my enemies on the cheek'],
      ['ha', 'Ubangiji ka tashi ka cece ni', 'LORD, rise and save me'],
      ['jam', 'LORD rise up an save mi', 'LORD, rise and save me'],
    ],
  },
  {
    text: `Salvation belongs to the LORD; his blessing rests on his people. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, rescue comes from him—{{fr}}; {{ig}}; {{sw}}. Selah.`,
    sw: [
      ['pcm', 'Na God get salvation bless im people', 'salvation belongs to God and he blesses his people'],
      ['yo', 'Ìgbàlà jẹ́ ti Olúwa ìbùkún rẹ wà lórí àwọn ènìyàn rẹ', 'salvation belongs to the LORD; his blessing is on his people'],
      ['de', 'Rettung gehört dem HERRN sein Segen ruht auf dem Volk', 'salvation belongs to the LORD; his blessing rests on the people'],
      ['he', 'LaAdonai hayeshuah al amkha birkhatekha selah', 'salvation belongs to the LORD; your blessing is on your people; selah'],
      ['fr', 'le salut vient du Seigneur', 'salvation comes from the LORD'],
      ['ig', 'Nzọpụta bụ nke Onyenweanyị', 'salvation belongs to the LORD'],
      ['sw', 'wokovu ni wa Bwana', 'salvation belongs to the LORD'],
    ],
  },
];

writePsalmsDraft(3, rows, 'saved bible.zip Psalm 3 (eight verses)');
