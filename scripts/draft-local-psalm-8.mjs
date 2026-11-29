import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, {{he}}! {{pcm}}, {{yo}}; {{de}}. For real, {{fr}}—your glory is sky-high. {{ha}}.`,
    sw: [
      ['pcm', 'your name dey carry heavy honor', 'your name is held in high honor'],
      ['yo', 'ní gbogbo ayé yìí', 'throughout this whole earth'],
      ['de', 'deine Herrlichkeit reicht über den Himmel hinaus', 'your glory reaches beyond the heavens'],
      ['he', 'Adonai Adoneinu mah adir shimkha', 'LORD our Lord, how majestic is your name'],
      ['fr', 'ta gloire dépasse les cieux', 'your glory reaches beyond the heavens'],
      ['ha', 'sunanka mai girma ne a duniya', 'your name is great on earth'],
    ],
  },
  {
    text: `Listen: {{yo}}—{{he}}. {{pcm}}, and {{de}}. No way, {{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'because enemies dey make trouble', 'because enemies are causing trouble'],
      ['yo', 'láti ẹnu àwọn ọmọ kékeré', 'from the mouths of little children'],
      ['de', 'Feinde und Rächer werden still', 'enemies and avengers fall silent'],
      ['he', 'veyonkim yissadta oz Adonai', 'and nursing infants you establish strength, LORD'],
      ['ig', 'Ọnụ ụmụaka na-egosi ike gị', 'children’s mouths show your strength'],
      ['jam', 'Di baby voice hush di enemy', 'the baby’s voice silences the enemy'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. Then {{yo}}; {{de}}. For real, {{fr}}; {{jam}}—the scale has me shook.`,
    sw: [
      ['pcm', 'I look up see your sky', 'I look up and see your sky'],
      ['yo', 'òṣùpá àti ìràwọ̀ tí o dá', 'the moon and stars you made'],
      ['de', 'du hast sie an ihren Platz gesetzt', 'you set them in their place'],
      ['he', 'maaseh etzbeotekha Adonai Elohai', 'the work of your fingers, LORD my God'],
      ['fr', 'la lune et les étoiles fixées', 'the moon and stars set in place'],
      ['jam', 'Mi see di moon an stars', 'I see the moon and stars'],
    ],
  },
  {
    text: `Hold up: {{pcm}}—{{he}}? {{yo}}, and {{de}}? Seriously, you notice us—{{ig}}; {{ha}}.`,
    sw: [
      ['pcm', 'small human like us sef', 'little humans like us, even'],
      ['yo', 'àti ọmọ ènìyàn pẹ̀lú', 'and the son of man as well'],
      ['de', 'du kümmerst dich um Menschenkinder', 'you care for human children'],
      ['he', 'mah enosh ki tizkerenu', 'what is humanity that you remember it'],
      ['ig', 'Gịnị mere i ji echeta mmadụ', 'why do you remember humanity'],
      ['ha', 'me ya sa kake tuna mutum', 'why do you remember a human'],
    ],
  },
  {
    text: `Yet {{he}}—{{pcm}} {{yo}} {{de}}. Hold up, {{fr}}; {{es}}—that dignity came from you.`,
    sw: [
      ['pcm', 'you still put crown for human head', 'you still placed a crown on humanity'],
      ['yo', 'pẹ̀lú ògo tí o fún un', 'with glory that you gave humanity'],
      ['de', 'und mit deiner geschenkten Ehre', 'and with the honor you bestowed'],
      ['he', 'vatechasrehu meat meElohim Adonai', 'you made humanity a little lower than heavenly beings, LORD'],
      ['fr', 'tu le couronnes de gloire et d’honneur', 'you crown him with glory and honor'],
      ['es', 'lo coronaste de gloria y honor', 'you crowned him with glory and honor'],
    ],
  },
  {
    text: `{{he}}—{{de}}. {{pcm}} {{yo}}. For real, {{ha}}; {{jam}}—that authority came from you.`,
    sw: [
      ['pcm', 'you put every single thing', 'you placed every single thing'],
      ['yo', 'sábẹ́ ẹsẹ̀ àwọn ènìyàn', 'beneath humanity’s feet'],
      ['de', 'Du gibst ihnen die Herrschaft', 'you give them dominion'],
      ['he', 'al maasei yadekha Adonai Elohai', 'over the works of your hands, LORD my God'],
      ['ha', 'ka sa komai ƙarƙashin ƙafafunsa', 'you placed everything beneath his feet'],
      ['jam', 'Yuh put all tings under dem foot', 'you placed everything under their feet'],
    ],
  },
  {
    text: `All of them: {{pcm}}, {{yo}}, {{he}}, {{de}}. No cap, {{ig}}; {{sw}}—the whole field is included.`,
    sw: [
      ['pcm', 'none of di animals dey left out', 'none of the animals are left out'],
      ['yo', 'àgùntàn gbogbo wọn wà níbẹ̀', 'all the sheep are there'],
      ['de', 'und die wilden Tiere des Feldes', 'and the wild animals of the field'],
      ['he', 'vaalafim kullam bemaasei yadekha', 'and all oxen among the works of your hands'],
      ['ig', 'Atụrụ ehi na anụ ọhịa niile', 'sheep, cattle, and all wild animals'],
      ['sw', 'kondoo ngombe na wanyama wa porini', 'sheep, cattle, and wild animals'],
    ],
  },
  {
    text: `{{he}}, {{yo}}; {{pcm}} {{de}}. For real, {{ig}}; {{jam}}—every ocean path is in view.`,
    sw: [
      ['pcm', 'plus every creature wey dey pass', 'plus every creature that passes through'],
      ['yo', 'àti ẹja inú omi', 'and fish of the water'],
      ['de', 'auf den Pfaden der Meere', 'along the paths of the seas'],
      ['he', 'tzipor shamayim Adonai Elohai', 'birds of the heavens, LORD my God'],
      ['ig', 'Nnụnụ eluigwe na azụ mmiri', 'birds of the sky and fish of the water'],
      ['jam', 'Bird fly high fish swim deep', 'birds fly high and fish swim deep'],
    ],
  },
  {
    text: `LORD, {{he}}—the song circles back. {{pcm}} {{yo}}; {{de}}. For real, {{fr}}; {{ha}}.`,
    sw: [
      ['pcm', 'your name dey carry heavy honor', 'your name is held in high honor'],
      ['yo', 'ní gbogbo ayé yìí', 'throughout this whole earth'],
      ['de', 'die ganze Welt hört davon', 'the whole world hears of it'],
      ['he', 'Adonai Adoneinu mah adir shimkha', 'LORD our Lord, how majestic is your name'],
      ['fr', 'ton nom est magnifique sur toute la terre', 'your name is magnificent through all earth'],
      ['ha', 'sunanka mai girma ne a duniya', 'your name is great on earth'],
    ],
  },
];

writePsalmsDraft(8, rows, 'saved bible.zip Psalm 8 (nine verses)');
