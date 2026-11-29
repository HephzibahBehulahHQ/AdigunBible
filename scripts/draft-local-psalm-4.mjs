import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `God who makes me right, hear me when I call. When pressure closed in, you made room for me; show me mercy and hear this prayer. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ha}}.`,
    sw: [
      ['pcm', 'God hear me when I call', 'God, hear me when I call'],
      ['yo', 'Dá mi lóhùn nígbà tí mo bá ké', 'answer me when I call'],
      ['de', 'Gott höre mein Gebet und erbarme dich', 'God, hear my prayer and have mercy'],
      ['he', 'Bekori aneni Elohei tzidki batzar hirchavta li', 'answer me when I call, God of my righteousness; in distress you gave me room'],
      ['fr', 'écoute ma prière et prends pitié', 'hear my prayer and have mercy'],
      ['ha', 'Allah ka ji adduata ka yi jinƙai', 'God, hear my prayer and show mercy'],
    ],
  },
  {
    text: `People, how long will you turn my honor into shame? How long will you chase empty things and hunt for lies? {{he}}. {{pcm}}; {{yo}}; {{de}}. That search is hollow, no cap—{{ig}}; {{jam}}. Selah.`,
    sw: [
      ['pcm', 'How long una go chase lie', 'how long will you pursue lies'],
      ['yo', 'Ẹ̀yin ènìyàn ẹ ń sọ ògo mi di ìtìjú', 'you people turn my glory into shame'],
      ['de', 'Wie lange liebt ihr leere Lügen', 'how long will you love empty lies'],
      ['he', 'Bnei ish ad meh kevodi likhlimah', 'people, how long will my honor be turned to shame'],
      ['ig', 'Unu na-achọ ihe efu na ụgha', 'you pursue emptiness and lies'],
      ['jam', 'How long yuh chase empty tings', 'how long will you chase empty things'],
    ],
  },
  {
    text: `Know this, for real: the LORD has set the faithful person apart for himself. {{he}}. When I call, he hears me—{{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'God set im faithful one apart', 'God sets his faithful one apart'],
      ['yo', 'Olúwa ya ẹni olóòótọ́ sọ́tọ̀ fún ara rẹ', 'the LORD sets the faithful one apart for himself'],
      ['de', 'Der HERR hört mich wenn ich rufe', 'the LORD hears me when I call'],
      ['he', 'Udeu ki hiflah Adonai chasid lo', 'know that the LORD sets the faithful one apart for himself'],
      ['fr', 'le Seigneur entend quand je crie', 'the LORD hears when I cry'],
      ['jam', 'Di LORD hear when mi call', 'the LORD hears when I call'],
    ],
  },
  {
    text: `Tremble, but do not sin. On your bed, check your own heart and fall quiet—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, this is a still moment before God: {{ig}}; {{ha}}. Selah.`,
    sw: [
      ['pcm', 'Tremble no sin think for bed', 'tremble, do not sin, reflect on your bed'],
      ['yo', 'Ẹ wárìrì ẹ má ṣẹ̀', 'tremble and do not sin'],
      ['de', 'Bebt doch sündigt nicht und schweigt', 'tremble but do not sin, and be silent'],
      ['he', "Rigzu veal techeta'u imru bilvavkhem al mishkavkhem vedomu", 'tremble and do not sin; speak in your heart on your bed and be still'],
      ['ig', 'Chee echiche n’obi gị n’akwa', 'reflect in your heart on your bed'],
      ['ha', 'ku yi shiru a kan gadajanku', 'be still on your beds'],
    ],
  },
  {
    text: `Bring sacrifices that are right, then put your trust in the LORD—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, let worship and trust walk together: {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'Offer right sacrifice trust God well', 'offer right sacrifices and trust God'],
      ['yo', 'Ẹ rú ẹbọ òdodo kí ẹ gbẹ́kẹ̀lé Olúwa', 'offer righteous sacrifices and trust the LORD'],
      ['de', 'Bringt gerechte Opfer und vertraut dem HERRN', 'bring righteous sacrifices and trust the LORD'],
      ['he', 'Zivchu zivchei tzedek uvitkhu el Adonai', 'offer righteous sacrifices and trust in the LORD'],
      ['fr', 'offrez des sacrifices justes', 'offer righteous sacrifices'],
      ['jam', 'Trust di LORD wid yuh heart', 'trust the LORD with your heart'],
    ],
  },
  {
    text: `Many are asking, “Who will show us anything good?” {{he}}. LORD, let the light of your face shine on us. {{pcm}}; {{yo}}; {{de}}. For real, we are looking to you—{{ig}}; {{ha}}; {{es}}.`,
    sw: [
      ['pcm', 'Who go show us good thing', 'who will show us good'],
      ['yo', 'Olúwa jẹ́ kí ìmọ́lẹ̀ ojú rẹ ràn sórí wa', 'LORD, let the light of your face shine on us'],
      ['de', 'Lass dein Angesicht über uns leuchten', 'let your face shine on us'],
      ['he', 'Rabbim omrim mi yarenu tov', 'many say, who will show us good'],
      ['ig', "Onyenweanyị mee ka ihu gị nwuo n'elu anyị", 'LORD, let your face shine on us'],
      ['ha', 'Ubangiji ka haskaka fuskarka a kanmu', 'LORD, let your face shine on us'],
      ['es', 'haz brillar tu rostro sobre nosotros', 'make your face shine on us'],
    ],
  },
  {
    text: `You put gladness straight into my heart—{{he}}—more than their joy when grain and fresh wine overflow. {{pcm}}; {{yo}}; {{de}}. No cap, your gift reaches deeper than the harvest: {{fr}}; {{ig}}; {{ha}}.`,
    sw: [
      ['pcm', 'God put joy inside my heart', 'God put joy in my heart'],
      ['yo', 'O fi ayọ̀ sínú ọkàn mi', 'you put joy in my heart'],
      ['de', 'Du gibst mir mehr Freude als reiche Ernte', 'you give me more joy than an abundant harvest'],
      ['he', 'Natata simchah belibi meet deganam vetirosham rabu', 'you put joy in my heart beyond their increase of grain and wine'],
      ['fr', 'tu mets la joie dans mon cœur', 'you put joy in my heart'],
      ['ig', 'I tinyere ọṅụ n’obi m', 'you put joy in my heart'],
      ['ha', 'ka sa farin ciki a zuciyata', 'you put joy in my heart'],
    ],
  },
  {
    text: `I can lie down and sleep in peace, for you alone, LORD, make me live safe—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, my rest is held by you: {{jam}}; {{sw}}.`,
    sw: [
      ['pcm', 'I go sleep peaceful God keep me safe', 'I sleep peacefully because God keeps me safe'],
      ['yo', 'Nínú àlàáfíà èmi yóò sùn ní ààbò', 'in peace I will sleep in safety'],
      ['de', 'In Frieden schlafe ich denn du gibst Sicherheit', 'I sleep in peace because you give safety'],
      ['he', 'Beshalom yachdav eshkev vaishan ki atah Adonai levadad lavetach toshiveni', 'in peace I lie down and sleep, for you alone, LORD, let me dwell securely'],
      ['jam', 'Mi sleep in peace God keep mi safe', 'I sleep in peace because God keeps me safe'],
      ['sw', 'nitalala kwa amani na usalama', 'I will sleep in peace and safety'],
    ],
  },
];

writePsalmsDraft(4, rows, 'saved bible.zip Psalm 4 (eight verses)');
