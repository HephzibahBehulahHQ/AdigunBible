import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD my God, {{he}}. {{pcm}}—{{yo}}; {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'dem dey pursue me anyhow', 'they are pursuing me relentlessly'],
      ['yo', 'gba mi lọ́wọ́ wọn', 'save me from them'],
      ['de', 'HERR rette mich vor allen Verfolgern', 'LORD, save me from every pursuer'],
      ['he', 'Adonai Elohai bekha chasiti', 'LORD my God, I take refuge in you'],
      ['fr', 'je me réfugie en toi sauve-moi', 'I take refuge in you; save me'],
    ],
  },
  {
    text: `Hold up, {{de}}; {{he}}. {{pcm}}, and {{yo}}. No cap, {{ig}}.`,
    sw: [
      ['pcm', 'e go tear me scatter', 'he will tear me apart'],
      ['yo', 'kò sí ẹni tó máa gbà mí', 'there is no one to rescue me'],
      ['de', 'wie ein Löwe reißt er', 'like a lion he tears'],
      ['he', 'pen yitrof kearieh nafshi', 'lest he tear my soul like a lion'],
      ['ig', 'Dị ka ọdụm ọ ga-adọka m', 'like a lion he will tear me'],
    ],
  },
  {
    text: `LORD my God, {{he}}—{{pcm}}? {{yo}}? {{de}}? No cap, I put my own actions on the line—{{ha}}.`,
    sw: [
      ['pcm', 'wrong dey my hand now', 'wrongdoing is in my hands now'],
      ['yo', 'Bí àìṣòdodo bá wà lọ́wọ́ mi', 'if injustice is in my hands'],
      ['de', 'liegt Unrecht in meinen Händen', 'is injustice in my hands'],
      ['he', 'Adonai Elohai im asiti zot', 'LORD my God, if I did this'],
      ['ha', 'idan zalunci yana hannuna', 'if injustice is in my hands'],
    ],
  },
  {
    text: `If {{he}}, that would be betrayal. But {{pcm}}; {{yo}}, although {{de}}. For real, {{jam}}.`,
    sw: [
      ['pcm', 'I no return evil for peace', 'I did not repay peace with evil'],
      ['yo', 'mo gba ọ̀tá mi là', 'I rescued my enemy'],
      ['de', 'er ohne Grund mein Feind war', 'he was my enemy without cause'],
      ['he', 'Im gamalti sholmi ra', 'if I repaid one at peace with me with evil'],
      ['jam', 'Mi even rescue mi enemy', 'I even rescued my enemy'],
    ],
  },
  {
    text: `If that guilt is mine, {{de}}—{{he}}. {{pcm}}; {{yo}}. {{fr}}. No cap, this oath is that serious. Selah.`,
    sw: [
      ['pcm', 'make e trample my life', 'let him trample my life'],
      ['yo', 'Kí ọ̀tá mi tẹ ẹ̀mí mi mọ́lẹ̀', 'let my enemy trample my life down'],
      ['de', 'mein Feind verfolge mein Leben', 'let my enemy pursue my life'],
      ['he', 'yirdof oyev nafshi veyaseg', 'let the enemy pursue and overtake my soul'],
      ['fr', 'que mon honneur tombe dans la poussière', 'let my honor fall into dust'],
    ],
  },
  {
    text: `{{yo}}, LORD. {{pcm}}. Against their raging attack, {{he}}; {{de}}. For real, {{ig}}; {{es}}.`,
    sw: [
      ['pcm', 'dem dey vex against me', 'they are raging against me'],
      ['yo', 'Dìde Olúwa nínú ìbínú rẹ', 'rise, LORD, in your anger'],
      ['de', 'Erwache zum befohlenen Gericht', 'awake to the commanded judgment'],
      ['he', 'hinaseh beavrot tzorerei Adonai', 'lift yourself against my foes’ rage, LORD'],
      ['ig', 'Bilie Onyenweanyị kpee ikpe n’eziokwu', 'rise, LORD, and judge rightly'],
      ['es', 'levántate Señor y juzga', 'rise, LORD, and judge'],
    ],
  },
  {
    text: `LORD, {{yo}}; {{de}}. For their sake, {{he}}—{{pcm}}. For real, {{ha}}—the whole assembly is before you.`,
    sw: [
      ['pcm', 'God take your high place', 'God, take your high place'],
      ['yo', 'Kí àwọn ènìyàn péjọ yí ọ ká', 'let the people gather around you'],
      ['de', 'Die Völker versammeln sich rings um dich', 'the peoples gather around you'],
      ['he', 'vealeha lamarom shuvah Adonai', 'return above them on high, LORD'],
      ['ha', 'jama’a su taru kewaye da kai', 'let the people gather around you'],
    ],
  },
  {
    text: `{{he}}—you judge whole peoples, LORD. So {{pcm}}; {{yo}}. My integrity is before you, {{de}}. For real, {{jam}}.`,
    sw: [
      ['pcm', 'God judge me by my right conduct', 'God, judge me by my righteous conduct'],
      ['yo', 'Olúwa dá mi lẹ́jọ́ gẹ́gẹ́ bí òdodo mi', 'LORD, judge me according to my righteousness'],
      ['de', 'HERR richte mich nach meiner Unschuld', 'LORD, judge me according to my innocence'],
      ['he', 'Adonai yadin amim shofteni', 'the LORD judges peoples; judge me'],
      ['jam', 'Judge mi true heart LORD', 'judge my honest heart, LORD'],
    ],
  },
  {
    text: `Enough of wicked schemes: {{pcm}}; {{yo}}. Righteous God, {{he}}—{{de}}. For real, {{fr}}; nothing in a heart stays hidden from you.`,
    sw: [
      ['pcm', 'make wicked scheme end sharp', 'let the wicked scheme end at once'],
      ['yo', 'kí olódodo dúró ṣinṣin', 'let the righteous stand firm'],
      ['de', 'Gott prüft Herzen und Nieren', 'God examines hearts and inward parts'],
      ['he', 'Elohim tzadik bochen libot ukhlayot', 'the righteous God examines hearts and inward parts'],
      ['fr', 'tu sondes les cœurs en profondeur', 'you search hearts deeply'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. And {{yo}}, especially {{de}}. For real, I lean on that shield—{{ig}}.`,
    sw: [
      ['pcm', 'my shield dey with God', 'my shield is with God'],
      ['yo', 'ó gba olóòótọ́ là', 'he saves the upright'],
      ['de', 'Menschen mit aufrichtigem Herzen', 'people with upright hearts'],
      ['he', 'Magini al Elohim moshia yishrei lev', 'my shield is with God, who saves the upright in heart'],
      ['ig', 'Chineke bụ ọta ndị ezi obi', 'God is the shield of the upright-hearted'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. His judgment does not clock out: {{yo}}, {{de}}. For real, {{ha}}—God meets evil with daily indignation.`,
    sw: [
      ['pcm', 'God dey judge with justice', 'God judges with justice'],
      ['yo', 'bínú sí ibi lójoojúmọ́', 'angry at evil every day'],
      ['de', 'sein Zorn währt täglich', 'his wrath endures daily'],
      ['he', 'Elohim shofet tzadik veEl zoem bekhol yom', 'God is a righteous judge and has indignation every day'],
      ['ha', 'Allah mai adalci yana fushi kowace rana', 'God the righteous one is angry every day'],
    ],
  },
  {
    text: `If {{pcm}}, {{yo}}. Then {{he}}—{{de}}. No cap, {{jam}}; the warning is real.`,
    sw: [
      ['pcm', 'e no turn back at all', 'he does not turn back at all'],
      ['yo', 'Bí kò bá yí padà idà ti múra', 'if he does not turn, the sword is ready'],
      ['de', 'Gott spannt seinen Bogen', 'God bends his bow'],
      ['he', 'charbo yiltosh kashto darakh', 'he sharpens his sword and bends his bow'],
      ['jam', 'God bend di bow ready', 'God bends the bow ready'],
    ],
  },
  {
    text: `No cap, {{he}}. {{pcm}}; {{yo}} and {{de}}. For real, {{fr}}—the pursuers are the targets.`,
    sw: [
      ['pcm', 'God don prepare deadly weapons', 'God has prepared deadly weapons'],
      ['yo', 'ọfà fún àwọn tó ń lé mi', 'arrows for those pursuing me'],
      ['de', 'seine Pfeile zielen auf Verfolger', 'his arrows aim at pursuers'],
      ['he', 'velo hekhin klei mavet', 'he has prepared weapons of death'],
      ['fr', 'ses flèches visent les persécuteurs', 'his arrows target the persecutors'],
    ],
  },
  {
    text: `Look at that wicked person: {{pcm}}. {{yo}}—{{he}}—and {{de}}. No cap, {{ig}}; the child of this scheme is a lie.`,
    sw: [
      ['pcm', 'e dey carry trouble inside', 'he is carrying trouble within'],
      ['yo', 'ó lóyún ìwà búburú', 'he conceives wickedness'],
      ['de', 'am Ende gebiert er Lügen', 'in the end he gives birth to lies'],
      ['he', 'veharah amal veyalad shaker', 'he conceived mischief and bore falsehood'],
      ['ig', 'Ọ tụụrụ ime ihe ọjọọ mụọ ụgha', 'he conceived evil and gave birth to lies'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. Then {{yo}}; {{de}}. For real, {{ha}}—his own trap caught him.`,
    sw: [
      ['pcm', 'e dig pit well deep', 'he digs a pit very deep'],
      ['yo', 'ó ṣubú sínú rẹ̀', 'he falls into it'],
      ['de', 'seine eigene Grube fängt ihn', 'his own pit catches him'],
      ['he', 'bor karah vayachperehu vayipol', 'he dug a pit deeply and fell'],
      ['ha', 'ya haƙa rami ya faɗa ciki', 'he dug a pit and fell in'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. The violence he launched boomerangs: {{he}}; {{de}}. No cap, {{jam}}—his own skull takes the hit.`,
    sw: [
      ['pcm', 'im own trouble turn back', 'his own trouble turns back'],
      ['yo', 'Ìwà búburú rẹ yóò padà sórí rẹ̀', 'his evil will return upon his head'],
      ['de', 'seine Gewalt trifft seinen Schädel', 'his violence strikes his skull'],
      ['he', 'veal kodkodo chamaso yered', 'his violence falls upon his skull'],
      ['jam', 'Im own violence drop pon im head', 'his own violence falls on his head'],
    ],
  },
  {
    text: `For real, {{pcm}}; {{yo}}. Because {{de}}, {{he}}. {{sw}}—I will sing the Most High's name.`,
    sw: [
      ['pcm', 'I go praise God for im rightness', 'I will praise God for his righteousness'],
      ['yo', 'Èmi yóò yin Olúwa', 'I will praise the LORD'],
      ['de', 'seine Gerechtigkeit ein Grund zum Singen ist', 'his righteousness is a reason to sing'],
      ['he', 'vaazamrah shem Adonai Elyon', 'I will sing the name of the LORD Most High'],
      ['sw', 'nitaimba jina la Bwana Mkuu', 'I will sing the name of the Most High LORD'],
    ],
  },
];

writePsalmsDraft(7, rows, 'saved bible.zip Psalm 7 (seventeen verses)');
