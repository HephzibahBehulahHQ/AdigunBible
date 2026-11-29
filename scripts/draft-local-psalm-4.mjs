import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `God who sets things right for me, {{yo}}; {{he}}. Pressure squeezes, so {{pcm}}; {{de}}. {{fr}} and {{ha}}. For real, I need mercy and an answer.`,
    sw: [
      ['pcm', 'God hear me when I call', 'God, hear me when I call'],
      ['yo', 'Dá mi lóhùn nígbà tí mo bá ké', 'answer me when I call'],
      ['de', 'Gott höre mein Gebet und erbarme dich', 'God, hear my prayer and have mercy'],
      ['he', 'Elohei tzidki batzar hirchavta li chaneni', 'God of my righteousness, you gave me room in distress; have mercy'],
      ['fr', 'écoute ma prière et prends pitié', 'hear my prayer and have mercy'],
      ['ha', 'Allah ka ji adduata ka yi jinƙai', 'God, hear my prayer and show mercy'],
    ],
  },
  {
    text: `People, how long—{{he}}? {{yo}}. {{pcm}}? {{de}}—that is the hollow chase, {{ig}} and {{jam}}. No cap, why trade honor for lies? Selah.`,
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
    text: `Know this, for real: {{he}}—{{pcm}}, {{yo}}. When I call, {{de}}; {{fr}}, {{jam}}. No cap, the LORD both claims his faithful one and hears the cry.`,
    sw: [
      ['pcm', 'God set im faithful one apart', 'God sets his faithful one apart'],
      ['yo', 'Ó ya ẹni olóòótọ́ sọ́tọ̀', 'he sets the faithful one apart'],
      ['de', 'Der HERR hört mich wenn ich rufe', 'the LORD hears me when I call'],
      ['he', 'Udeu ki hiflah Adonai chasid lo', 'know that the LORD sets the faithful one apart for himself'],
      ['fr', 'le Seigneur entend quand je crie', 'the LORD hears when I cry'],
      ['jam', 'Di LORD hear when mi call', 'the LORD hears when I call'],
    ],
  },
  {
    text: `{{pcm}}; {{yo}} before sleep. {{de}}—{{he}}. {{ig}}, {{ha}}. Selah. For real, let the trembling stop short of sin as your heart goes still.`,
    sw: [
      ['pcm', 'Tremble no sin think for bed', 'tremble, do not sin, reflect on your bed'],
      ['yo', 'Ṣe àyẹ̀wò ọkàn rẹ lórí ibùsùn', 'examine your heart on your bed'],
      ['de', 'Seid still und schweigt', 'be still and silent'],
      ['he', "Rigzu veal techeta'u imru bilvavkhem al mishkavkhem vedomu", 'tremble and do not sin; speak in your heart on your bed and be still'],
      ['ig', 'Chee echiche n’obi gị n’akwa', 'reflect in your heart on your bed'],
      ['ha', 'ku yi shiru a kan gadajanku', 'be still on your beds'],
    ],
  },
  {
    text: `Bring {{fr}}—{{pcm}}, {{de}}. Then {{yo}} and {{jam}}; {{he}}. For real, right worship and trust move together.`,
    sw: [
      ['pcm', 'God deserve right sacrifice today', 'God deserves righteous sacrifice'],
      ['yo', 'ẹ gbẹ́kẹ̀lé Olúwa pẹ̀lú ọkàn', 'trust the LORD with your heart'],
      ['de', 'Bringt gerechte Opfer und vertraut dem HERRN', 'bring righteous sacrifices and trust the LORD'],
      ['he', 'Zivchu zivchei tzedek uvitkhu el Adonai', 'offer righteous sacrifices and trust in the LORD'],
      ['fr', 'des sacrifices justes', 'righteous sacrifices'],
      ['jam', 'Trust di LORD wid yuh heart', 'trust the LORD with your heart'],
    ],
  },
  {
    text: `Many ask, “{{pcm}}?”—{{he}}—as if good were nowhere to be seen. LORD, {{yo}}. {{de}}; {{ig}}. {{ha}}; {{es}}. For real, we are looking to you.`,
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
    text: `{{pcm}}—{{fr}}, {{ig}}, {{ha}}. That gladness runs {{yo}}; {{de}}, {{he}}. No cap, your gift reaches deeper than grain and fresh wine at harvest.`,
    sw: [
      ['pcm', 'God put joy inside my heart', 'God put joy in my heart'],
      ['yo', 'ju ọkà àti wáìnì lọ', 'beyond grain and wine'],
      ['de', 'Du gibst mir mehr Freude als reiche Ernte', 'you give me more joy than an abundant harvest'],
      ['he', 'Natata simchah belibi meet deganam vetirosham rabu', 'you put joy in my heart beyond their increase of grain and wine'],
      ['fr', 'tu mets la joie dans mon cœur', 'you put joy in my heart'],
      ['ig', 'I tinyere ọṅụ n’obi m', 'you put joy in my heart'],
      ['ha', 'ka sa farin ciki a zuciyata', 'you put joy in my heart'],
    ],
  },
  {
    text: `I can close my eyes in peace: {{yo}}—{{pcm}}. {{de}}; {{he}}. {{jam}}, {{sw}}. For real, LORD, you alone hold my rest in safety.`,
    sw: [
      ['pcm', 'God keep me safe for night', 'God keeps me safe through the night'],
      ['yo', 'Nínú àlàáfíà èmi yóò sùn ní ààbò', 'in peace I will sleep in safety'],
      ['de', 'In Frieden schlafe ich denn du gibst Sicherheit', 'I sleep in peace because you give safety'],
      ['he', 'Beshalom yachdav eshkev vaishan ki atah Adonai levadad lavetach toshiveni', 'in peace I lie down and sleep, for you alone, LORD, let me dwell securely'],
      ['jam', 'Mi sleep in peace God keep mi safe', 'I sleep in peace because God keeps me safe'],
      ['sw', 'nitalala kwa amani na usalama', 'I will sleep in peace and safety'],
    ],
  },
];

writePsalmsDraft(4, rows, 'saved bible.zip Psalm 4 (eight verses)');
