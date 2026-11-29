import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, our Lord—your name is breathtaking across the whole earth! Your glory reaches beyond the heavens. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ha}}.`,
    sw: [
      ['pcm', 'God your name big for whole earth', 'God, your name is great through all the earth'],
      ['yo', 'Olúwa orúkọ rẹ ga ní gbogbo ayé', 'LORD, your name is great in all the earth'],
      ['de', 'HERR dein Name glänzt auf der ganzen Erde', 'LORD, your name shines over the whole earth'],
      ['he', 'Adonai Adoneinu mah adir shimkha bekhol haaretz', 'LORD our Lord, how majestic is your name in all the earth'],
      ['fr', 'ta gloire dépasse les cieux', 'your glory reaches beyond the heavens'],
      ['ha', 'sunanka mai girma ne a duniya', 'your name is great on earth'],
    ],
  },
  {
    text: `From the mouths of babies and nursing children you establish strength, even while enemies push back. Their voices silence the enemy and the avenger—{{he}}. {{pcm}}; {{yo}}; {{de}}. No way that strength is overlooked: {{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'God use small pikin voice bring strength', 'God uses little children’s voices to establish strength'],
      ['yo', 'Láti ẹnu àwọn ọmọ kékeré ni agbára ti wá', 'strength comes from the mouths of small children'],
      ['de', 'Aus dem Mund kleiner Kinder gründest du Stärke', 'from small children’s mouths you establish strength'],
      ['he', 'Mipi olelim veyonkim yissadta oz', 'from the mouths of infants and nursing children you establish strength'],
      ['ig', 'Ọnụ ụmụaka na-egosi ike gị', 'children’s mouths show your strength'],
      ['jam', 'Di baby voice hush di enemy', 'the baby’s voice silences the enemy'],
    ],
  },
  {
    text: `When I look up at your heavens—the work of your fingers—the moon and stars you fixed in place, I am shook by the scale. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'I see moon stars God make', 'I see the moon and stars God made'],
      ['yo', 'Mo rí òṣùpá àti ìràwọ̀ tí o dá', 'I see the moon and stars you made'],
      ['de', 'Mond und Sterne sind Werk deiner Finger', 'moon and stars are the work of your fingers'],
      ['he', 'Ki ereh shamekha maaseh etzbeotekha', 'when I see your heavens, the work of your fingers'],
      ['fr', 'la lune et les étoiles fixées', 'the moon and stars set in place'],
      ['jam', 'Mi see di moon an stars', 'I see the moon and stars'],
    ],
  },
  {
    text: `Then the question hits: what are human beings that you remember them, or a human child that you care for them? {{he}}. {{pcm}}; {{yo}}; {{de}}. Seriously, you notice us—{{ig}}; {{ha}}.`,
    sw: [
      ['pcm', 'Why God remember small human like us', 'why does God remember humans like us'],
      ['yo', 'Kí ni ènìyàn tí o fi rántí rẹ̀', 'what is a human that you remember them'],
      ['de', 'Was ist der Mensch dass du an ihn denkst', 'what is a human that you think of him'],
      ['he', 'Mah enosh ki tizkerenu uven adam ki tifkedenu', 'what is humanity that you remember it, or a human child that you attend to him'],
      ['ig', 'Gịnị mere i ji echeta mmadụ', 'why do you remember humanity'],
      ['ha', 'me ya sa kake tuna mutum', 'why do you remember a human'],
    ],
  },
  {
    text: `Yet you made humanity only a little lower than the angels, then crowned them with glory and honor. {{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up, that dignity is real—{{fr}}; {{es}}.`,
    sw: [
      ['pcm', 'God crown human with glory honor', 'God crowns humans with glory and honor'],
      ['yo', 'O fi ògo àti ọlá dé ènìyàn ládè', 'you crown humanity with glory and honor'],
      ['de', 'Du krönst Menschen mit Ehre und Herrlichkeit', 'you crown humans with honor and glory'],
      ['he', 'Vatechasrehu meat vekavod vehadar teatrehu', 'you made humanity slightly less and crowned them with glory and honor'],
      ['fr', 'tu le couronnes de gloire et d’honneur', 'you crown him with glory and honor'],
      ['es', 'lo coronaste de gloria y honor', 'you crowned him with glory and honor'],
    ],
  },
  {
    text: `You gave humanity rule over the works of your hands and placed everything beneath their feet—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, that stewardship came from you—{{ha}}; {{jam}}.`,
    sw: [
      ['pcm', 'God put im handwork under human feet', 'God put the work of his hands under human feet'],
      ['yo', 'O fi iṣẹ́ ọwọ́ rẹ sábẹ́ ẹsẹ̀ ènìyàn', 'you put the work of your hands under human feet'],
      ['de', 'Du legst alles unter seine Füße', 'you put everything under his feet'],
      ['he', 'Tamshilehu bemaasei yadekha kol shattah tachat raglav', 'you made humanity rule the work of your hands and placed all under their feet'],
      ['ha', 'ka sa komai ƙarƙashin ƙafafunsa', 'you placed everything beneath his feet'],
      ['jam', 'Yuh put all tings under dem foot', 'you placed everything under their feet'],
    ],
  },
  {
    text: `All sheep and cattle come under that care, and the wild beasts out in the fields too. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{ig}}; {{sw}}.`,
    sw: [
      ['pcm', 'Sheep cow an wild beast all dey', 'sheep, cattle, and wild animals are all included'],
      ['yo', 'Àgùntàn màlúù àti ẹranko igbó gbogbo wọn', 'sheep, cattle, and wild beasts, all of them'],
      ['de', 'Schafe Rinder und wilde Tiere des Feldes', 'sheep, cattle, and wild beasts of the field'],
      ['he', 'Tzoneh vaalafim kullam vegam behemot sadai', 'sheep and oxen, all of them, and beasts of the field'],
      ['ig', 'Atụrụ ehi na anụ ọhịa niile', 'sheep, cattle, and all wild animals'],
      ['sw', 'kondoo ngombe na wanyama wa porini', 'sheep, cattle, and wild animals'],
    ],
  },
  {
    text: `The birds crossing the sky, fish moving through the sea, and every creature following the ocean's paths are in view. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'Bird fly fish swim for sea', 'birds fly and fish swim in the sea'],
      ['yo', 'Ẹyẹ ojú ọ̀run àti ẹja inú òkun', 'birds of the sky and fish of the sea'],
      ['de', 'Vögel am Himmel und Fische im Meer', 'birds in the sky and fish in the sea'],
      ['he', 'Tzipor shamayim udgei hayam over orchot yamim', 'birds of the heavens, fish of the sea, and what passes through sea paths'],
      ['ig', 'Nnụnụ eluigwe na azụ mmiri', 'birds of the sky and fish of the water'],
      ['jam', 'Bird fly high fish swim deep', 'birds fly high and fish swim deep'],
    ],
  },
  {
    text: `LORD, our Lord, your name is magnificent through all the earth. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the song comes back to your name—{{fr}}; {{ha}}.`,
    sw: [
      ['pcm', 'God your name great for all earth', 'God, your name is great through all earth'],
      ['yo', 'Olúwa orúkọ rẹ ga ní gbogbo ayé', 'LORD, your name is great through all earth'],
      ['de', 'HERR dein Name ist herrlich auf Erden', 'LORD, your name is glorious on earth'],
      ['he', 'Adonai Adoneinu mah adir shimkha bekhol haaretz', 'LORD our Lord, how majestic is your name in all earth'],
      ['fr', 'ton nom est magnifique sur toute la terre', 'your name is magnificent through all earth'],
      ['ha', 'sunanka mai girma ne a duniya', 'your name is great on earth'],
    ],
  },
];

writePsalmsDraft(8, rows, 'saved bible.zip Psalm 8 (nine verses)');
