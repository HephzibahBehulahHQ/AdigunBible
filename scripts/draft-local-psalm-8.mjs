import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, {{he}}! {{pcm}}, {{yo}}; {{de}}. For real, {{fr}}—your glory is sky-high. {{ha}}.`,
    sw: [
      ['pcm', 'Your name dey shine worldwide', 'your name shines throughout the world'],
      ['yo', 'ní gbogbo ayé yìí', 'throughout this whole earth'],
      ['de', 'deine Herrlichkeit reicht über den Himmel hinaus', 'your glory reaches beyond the heavens'],
      ['he', 'Adonai Adoneinu mah adir shimkha', 'LORD our Lord, how majestic is your name'],
      ['fr', 'ta gloire dépasse les cieux', 'your glory reaches beyond the heavens'],
      ['ha', 'sunanka mai girma ne a duniya', 'your name is great on earth'],
    ],
  },
  {
    text: `Listen: {{yo}}—{{he}}. {{pcm}}; even {{de}}. No way, {{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'God use pikin voice build power', 'God uses children’s voices to establish strength'],
      ['yo', 'láti ẹnu àwọn ọmọ kékeré', 'from the mouths of little children'],
      ['de', 'Feinde und Rächer werden still', 'enemies and avengers fall silent'],
      ['he', 'Mipi olelim veyonkim yissadta oz', 'from the mouths of infants and nursing children you establish strength'],
      ['ig', 'Ọnụ ụmụaka na-egosi ike gị', 'children’s mouths show your strength'],
      ['jam', 'Di baby voice hush di enemy', 'the baby’s voice silences the enemy'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. Then {{yo}}, and {{de}}. For real, {{fr}}; {{jam}}—the scale has me shook.`,
    sw: [
      ['pcm', 'I look up see your sky', 'I look up and see your sky'],
      ['yo', 'òṣùpá àti ìràwọ̀ tí o dá', 'the moon and stars you made'],
      ['de', 'deine Finger setzten sie fest', 'your fingers set them in place'],
      ['he', 'Ki ereh shamekha maaseh etzbeotekha', 'when I see your heavens, the work of your fingers'],
      ['fr', 'la lune et les étoiles fixées', 'the moon and stars set in place'],
      ['jam', 'Mi see di moon an stars', 'I see the moon and stars'],
    ],
  },
  {
    text: `Hold up: {{pcm}}—{{he}}? {{yo}}? And {{de}}? Seriously, you notice us—{{ig}}; {{ha}}.`,
    sw: [
      ['pcm', 'small human like us sef', 'little humans like us, even'],
      ['yo', 'tí o fi rántí rẹ̀', 'that you remember them'],
      ['de', 'du kümmerst dich um Menschenkinder', 'you care for human children'],
      ['he', 'mah enosh ki tizkerenu', 'what is humanity that you remember it'],
      ['ig', 'Gịnị mere i ji echeta mmadụ', 'why do you remember humanity'],
      ['ha', 'me ya sa kake tuna mutum', 'why do you remember a human'],
    ],
  },
  {
    text: `Yet {{he}}—{{pcm}}. Then {{yo}}—{{de}}. Hold up, {{fr}}; {{es}}—that dignity came from you.`,
    sw: [
      ['pcm', 'human dey below heaven beings small', 'humanity is a little lower than heavenly beings'],
      ['yo', 'o fi ògo àti ọlá dé ènìyàn ládè', 'you crown humanity with glory and honor'],
      ['de', 'diese Würde ist geschenkt', 'this dignity is bestowed'],
      ['he', 'vatechasrehu meat meElohim Adonai', 'you made humanity a little lower than heavenly beings, LORD'],
      ['fr', 'tu le couronnes de gloire et d’honneur', 'you crown him with glory and honor'],
      ['es', 'lo coronaste de gloria y honor', 'you crowned him with glory and honor'],
    ],
  },
  {
    text: `{{de}}—{{he}}. {{pcm}}, {{yo}}. For real, {{ha}}; {{jam}}—that authority came from you.`,
    sw: [
      ['pcm', 'God handwork dey under human feet', 'God’s handiwork is beneath human feet'],
      ['yo', 'o fi gbogbo rẹ sábẹ́ ẹsẹ̀', 'you placed everything beneath their feet'],
      ['de', 'Du gibst ihnen Herrschaft darüber', 'you give them dominion over it'],
      ['he', 'tamshilehu bemaasei yadekha Adonai', 'you gave humanity rule over the works of your hands, LORD'],
      ['ha', 'ka sa komai ƙarƙashin ƙafafunsa', 'you placed everything beneath his feet'],
      ['jam', 'Yuh put all tings under dem foot', 'you placed everything under their feet'],
    ],
  },
  {
    text: `All of them: {{pcm}}—{{yo}}; {{he}} and {{de}}. No cap, {{ig}}; {{sw}}—the whole field is included.`,
    sw: [
      ['pcm', 'sheep an cow all dey', 'sheep and cattle are all included'],
      ['yo', 'àgùntàn àti màlúù gbogbo wọn', 'sheep and cattle, all of them'],
      ['de', 'wilde Tiere des Feldes', 'wild animals of the field'],
      ['he', 'kullam vegam behemot sadai', 'all of them, and beasts of the field'],
      ['ig', 'Atụrụ ehi na anụ ọhịa niile', 'sheep, cattle, and all wild animals'],
      ['sw', 'kondoo ngombe na wanyama wa porini', 'sheep, cattle, and wild animals'],
    ],
  },
  {
    text: `{{yo}}, {{he}}; {{pcm}} and {{de}}. For real, {{ig}}; {{jam}}—every ocean path is in view.`,
    sw: [
      ['pcm', 'fish dey follow sea road', 'fish follow the sea paths'],
      ['yo', 'ẹyẹ ojú ọ̀run ń fò', 'birds of the sky fly'],
      ['de', 'Fische ziehen durch Meerespfade', 'fish travel through sea paths'],
      ['he', 'tzipor shamayim udgei hayam', 'birds of the heavens and fish of the sea'],
      ['ig', 'Nnụnụ eluigwe na azụ mmiri', 'birds of the sky and fish of the water'],
      ['jam', 'Bird fly high fish swim deep', 'birds fly high and fish swim deep'],
    ],
  },
  {
    text: `LORD, {{he}}—the song circles back. {{pcm}}, {{yo}}; {{de}}. For real, {{fr}}; {{ha}}.`,
    sw: [
      ['pcm', 'Your name dey shine worldwide', 'your name shines throughout the world'],
      ['yo', 'ní gbogbo ayé yìí', 'throughout this whole earth'],
      ['de', 'dein Name ist herrlich überall', 'your name is glorious everywhere'],
      ['he', 'Adonai Adoneinu mah adir shimkha', 'LORD our Lord, how majestic is your name'],
      ['fr', 'ton nom est magnifique sur toute la terre', 'your name is magnificent through all earth'],
      ['ha', 'sunanka mai girma ne a duniya', 'your name is great on earth'],
    ],
  },
];

writePsalmsDraft(8, rows, 'saved bible.zip Psalm 8 (nine verses)');
