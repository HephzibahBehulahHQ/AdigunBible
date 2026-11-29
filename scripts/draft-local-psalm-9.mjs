import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `{{pcm}} {{yo}}. No cap, every wonder gets a voice: {{he}}, because {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'I go praise you God', 'I will praise you, God'],
      ['yo', 'pẹ̀lú gbogbo ọkàn mi', 'with all of my heart'],
      ['de', 'du hast Wunderbares getan', 'you have done marvelous things'],
      ['he', 'asapperah kol niflotecha Adonai', 'I will tell all your wonders, LORD'],
      ['fr', 'je raconte toutes tes merveilles', 'I tell of all your wonders'],
    ],
  },
  {
    text: `God, {{pcm}}—{{yo}}. My joy is loud: {{he}}, for {{de}}. No cap, {{ig}}—Most High, this song is yours.`,
    sw: [
      ['pcm', 'my joy no fit stay quiet', 'my joy cannot stay quiet'],
      ['yo', 'nínú rẹ ni mo ń yọ̀', 'in you I rejoice'],
      ['de', 'du bist der Höchste', 'you are the Most High'],
      ['he', 'azamerah shimkha Adonai Elohai', 'I sing praise to your name, LORD my God'],
      ['ig', 'Ana m aṅụrị ọṅụ n’ime gị', 'I rejoice in you'],
    ],
  },
  {
    text: `When {{yo}} {{pcm}}, {{he}}; {{de}}. For real, {{ha}}; they cannot stand before you.`,
    sw: [
      ['pcm', 'dem turn back sharp', 'they turn back abruptly'],
      ['yo', 'àwọn ọ̀tá mi náà', 'my enemies themselves'],
      ['de', 'sie vergehen vor deinem Angesicht', 'they perish before your face'],
      ['he', 'yikashelu mipanekha Adonai Elohai', 'they stumble before you, LORD my God'],
      ['ha', 'maƙiyana sun faɗi a gabanka', 'my enemies fall before you'],
    ],
  },
  {
    text: `{{pcm}}; {{yo}}. On your throne, {{he}}—{{de}}. No cap, {{jam}}—you upheld my right.`,
    sw: [
      ['pcm', 'you back my rights completely', 'you upheld my rights fully'],
      ['yo', 'ẹjọ́ mi wà lọ́wọ́ rẹ', 'my case is in your hands'],
      ['de', 'du richtest gerecht und klar', 'you judge justly and clearly'],
      ['he', 'yashavta lekise Adonai Elohai', 'you sat on the throne, LORD my God'],
      ['jam', 'Yuh judge mi case fair', 'you judged my case fairly'],
    ],
  },
  {
    text: `{{pcm}}; {{yo}}. {{he}} {{de}}. For real, {{es}}—their name stays erased.`,
    sw: [
      ['pcm', 'God don rebuke di nations', 'God has rebuked the nations'],
      ['yo', 'o pa àwọn ènìyàn búburú run', 'you destroyed the wicked people'],
      ['de', 'für immer und ewig', 'forever and ever'],
      ['he', 'machita shemam Adonai Elohai', 'you erased their name, LORD my God'],
      ['es', 'borraste su nombre para siempre', 'you erased their name forever'],
    ],
  },
  {
    text: `Enemy, {{pcm}}—{{he}}. Those cities, {{yo}}—{{de}}. No cap, {{fr}}—even their memory is gone.`,
    sw: [
      ['pcm', 'forever e no go return', 'it will never return'],
      ['yo', 'ìlú tí o ti parun', 'the cities you destroyed'],
      ['de', 'sogar ihr Andenken ist verschwunden', 'even their memory has vanished'],
      ['he', 'haoyev tamu choravot Adonai', 'enemy, devastations have ended, LORD'],
      ['fr', 'leur souvenir a disparu avec elles', 'their memory vanished with them'],
    ],
  },
  {
    text: `But {{pcm}}—{{yo}}. {{he}}; {{de}}. For real, {{ig}}—the LORD's throne is ready for judgment.`,
    sw: [
      ['pcm', 'God go remain after all', 'God will endure beyond everything'],
      ['yo', 'ìtẹ́ Olúwa dúró títí láé', 'the LORD’s throne stands forever'],
      ['de', 'das Gericht kann beginnen', 'the judgment can begin'],
      ['he', 'konen lamishpat kiso Adonai', 'the LORD established his throne for judgment'],
      ['ig', 'Ocheeze Onyenweanyị dịruo mgbe ebighị ebi', 'the LORD’s throne remains forever'],
    ],
  },
  {
    text: `{{he}}; {{pcm}}. {{yo}}, {{de}}. No cap, {{ha}}—every people receives justice.`,
    sw: [
      ['pcm', 'every people go face im ruling', 'every people will face his ruling'],
      ['yo', 'pẹ̀lú òdodo ni yóò ṣe é', 'he will do it with righteousness'],
      ['de', 'mit aufrichtigem Urteil für alle', 'with an upright verdict for all'],
      ['he', 'vehu yishpot tevel Adonai', 'and he judges the world, LORD'],
      ['ha', 'zai yi wa duniya hukunci da adalci', 'he will judge the world with justice'],
    ],
  },
  {
    text: `{{pcm}} {{yo}}. When trouble closes in, {{he}}—{{de}}. For real, {{jam}}.`,
    sw: [
      ['pcm', 'God dey stand strong', 'God stands strong'],
      ['yo', 'fún àwọn tí a ń ni lára', 'for people who are oppressed'],
      ['de', 'auch wenn die Not drückt', 'even when distress presses in'],
      ['he', 'misgav leittot batzarah Adonai', 'a stronghold in troubled times, LORD'],
      ['jam', 'Di LORD shelter people in trouble', 'the LORD shelters people in trouble'],
    ],
  },
  {
    text: `For {{yo}}, {{he}}. {{pcm}}, and {{de}}. No cap, LORD, you have never abandoned your seekers—{{ig}}.`,
    sw: [
      ['pcm', 'dem dey seek you still', 'they still seek you'],
      ['yo', 'àwọn tó mọ orúkọ rẹ', 'those who know your name'],
      ['de', 'du verlässt Suchende niemals', 'you never abandon seekers'],
      ['he', 'veyivtechu vekha Adonai Elohai', 'and they will trust in you, LORD my God'],
      ['ig', 'Ị naghị ahapụ ndị na-achọ gị', 'you do not abandon those seeking you'],
    ],
  },
  {
    text: `{{yo}}—{{he}}. {{pcm}} {{de}}. For real, {{fr}}—let every people hear what God has done.`,
    sw: [
      ['pcm', 'tell everybody wetin e do', 'tell everybody what he has done'],
      ['yo', 'Ẹ kọrin sí Olúwa ní Síónì', 'sing to the LORD in Zion'],
      ['de', 'unter allen Völkern überall', 'among all peoples everywhere'],
      ['he', 'yoshev Tziyon Adonai Elohai', 'dwelling in Zion, LORD my God'],
      ['fr', 'annoncez ses œuvres parmi les peuples', 'announce his works among the peoples'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, {{ig}}—the humble cry reaches him.`,
    sw: [
      ['pcm', 'e still remember di victims', 'he still remembers the victims'],
      ['yo', 'Olúwa kò gbàgbé igbe àwọn onírẹ̀lẹ̀', 'the LORD does not forget the humble cry'],
      ['de', 'kein leiser Hilferuf geht verloren', 'no quiet cry for help is lost'],
      ['he', 'ki doresh damim Adonai Elohai', 'for the LORD my God investigates bloodshed'],
      ['ig', 'Chineke anaghị echefu mkpu ndị dị umeala', 'God does not forget the cry of the humble'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. {{yo}}, {{de}}. For real, {{ha}}—see the hurt my haters bring.`,
    sw: [
      ['pcm', 'God pity me abeg', 'God, have mercy on me, please'],
      ['yo', 'gbé mi kúrò ní ikú', 'lift me away from death'],
      ['de', 'von den Toren des Todes', 'from the gates of death'],
      ['he', 'reeh onyi misonai Adonai', 'see my affliction from my haters, LORD'],
      ['ha', 'Ubangiji ka ji tausayina ka ɗaga ni', 'LORD, have mercy and lift me'],
    ],
  },
  {
    text: `{{pcm}} {{yo}}. {{he}}; {{de}}. For real, {{jam}}—your rescue turns the lament into praise.`,
    sw: [
      ['pcm', 'I go tell all your praise', 'I will tell all your praise'],
      ['yo', 'ní ẹnu ọ̀nà ọmọbìnrin Síónì', 'at the gates of daughter Zion'],
      ['de', 'damit alle es hören können', 'so that all can hear it'],
      ['he', 'agilah bishuatecha Adonai Elohai', 'I rejoice in your salvation, LORD my God'],
      ['jam', 'Mi rejoice inna yuh salvation', 'I rejoice in your salvation'],
    ],
  },
  {
    text: `No cap, {{he}}—{{pcm}}. Then {{de}}; {{yo}}. Their hidden trap folds back on them.`,
    sw: [
      ['pcm', 'na dem own hand dig am', 'their own hands dug it'],
      ['yo', 'ẹsẹ̀ wọn wọ inú ẹ̀gẹ́', 'their feet enter the trap'],
      ['de', 'das Netz lag heimlich bereit', 'the net lay hidden and ready'],
      ['he', 'taveu goyim beshachat asu', 'the nations sink in the pit they made'],
    ],
  },
  {
    text: `{{he}}—the LORD makes himself known by justice. {{pcm}}, {{yo}}; {{de}}. For real, {{fr}}. Higgaion. Selah.`,
    sw: [
      ['pcm', 'wicked handwork don boomerang', 'the wicked person’s own work has come back on him'],
      ['yo', 'ẹ̀gẹ́ náà mú ẹni búburú', 'the snare catches the wicked person'],
      ['de', 'sein eigenes Werk steckt dahinter', 'his own work is behind it'],
      ['he', 'noda Adonai mishpat asah', 'the LORD is known by the judgment he made'],
      ['fr', 'le méchant tombe dans son propre piège', 'the wicked fall into their own trap'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. And {{yo}}—{{de}}. This warning is grave, for real—{{ig}}.`,
    sw: [
      ['pcm', 'wicked dem go turn back', 'the wicked will turn back'],
      ['yo', 'àwọn tó gbàgbé Ọlọ́run', 'those who forgot God'],
      ['de', 'auch ganze Völker trifft es', 'even entire nations are affected'],
      ['he', 'lisholah reshaim Adonai Elohai', 'to Sheol go the wicked, LORD my God'],
      ['ig', 'Ndị ajọ omume na-echefu Chineke', 'the wicked forget God'],
    ],
  },
  {
    text: `But {{he}}—{{pcm}}. {{yo}} {{de}}. For real, {{ha}}—their hope has not vanished.`,
    sw: [
      ['pcm', 'their hope still dey breathe', 'their hope still lives'],
      ['yo', 'ìrètí àwọn aláìní wọ̀nyí', 'the hope of these needy people'],
      ['de', 'geht niemals ganz zugrunde', 'never perishes entirely'],
      ['he', 'ki lo lanetzach yishakhach evyon', 'the needy will not be forgotten forever'],
      ['ha', 'ba za a manta da matalauta har abada ba', 'the poor will not be forgotten forever'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}} {{de}}. Please act, for real—{{jam}}.`,
    sw: [
      ['pcm', 'human power no be final', 'human power is not final'],
      ['yo', 'dá àwọn orílẹ̀ èdè lẹ́jọ́', 'judge the nations'],
      ['de', 'direkt vor deinem Angesicht', 'directly before your face'],
      ['he', 'kumah Adonai al yaoz enosh', 'rise, LORD; do not let humans prevail'],
      ['jam', 'LORD rise judge di nations', 'LORD, rise and judge the nations'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{de}} {{yo}}. For real, {{sw}}—they must know their limits. Selah.`,
    sw: [
      ['pcm', 'dem swagger go meet your fear', 'their swagger will meet your fear'],
      ['yo', 'ènìyàn lasán ni wọ́n', 'they are mere humans'],
      ['de', 'die Nationen sollen es erkennen', 'the nations should recognize it'],
      ['he', 'shitah Adonai morah lahem', 'LORD, put fear upon them'],
      ['sw', 'mataifa wajue kuwa wao ni wanadamu', 'let the nations know they are human'],
    ],
  },
];

writePsalmsDraft(9, rows, 'saved bible.zip Psalm 9 (twenty verses)');
