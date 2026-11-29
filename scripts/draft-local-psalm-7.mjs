import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD my God, I put my trust in you. Save me from everyone hunting me down; pull me clear—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'God I trust you save me', 'God, I trust you; save me'],
      ['yo', 'Olúwa gba mi lọ́wọ́ àwọn tó ń lé mi', 'LORD, save me from those pursuing me'],
      ['de', 'HERR rette mich vor allen Verfolgern', 'LORD, save me from every pursuer'],
      ['he', 'Adonai Elohai bekha chasiti hoshieni mikol rodfai vehatzileni', 'LORD my God, I take refuge in you; save me from my pursuers and deliver me'],
      ['fr', 'je me réfugie en toi sauve-moi', 'I take refuge in you; save me'],
    ],
  },
  {
    text: `Otherwise an enemy could tear into my life like a lion, ripping it apart with no rescuer nearby. {{he}}. {{pcm}}; {{yo}}; {{de}}. That danger is close, for real—{{ig}}.`,
    sw: [
      ['pcm', 'Lion fit tear me nobody save', 'a lion could tear me with no one to save me'],
      ['yo', 'Bí kìnnìún yóò fa ẹ̀mí mi ya', 'like a lion it will tear my life apart'],
      ['de', 'Wie ein Löwe zerreißt er mein Leben', 'like a lion he tears my life apart'],
      ['he', 'Pen yitrof kearieh nafshi porek vein matzil', 'lest he tear my soul like a lion with none to rescue'],
      ['ig', 'Dị ka ọdụm ọ ga-adọka m', 'like a lion he will tear me'],
    ],
  },
  {
    text: `LORD my God, if I actually did this wrong, if injustice has stained my hands, then let that truth be known. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, I put my own actions on the line—{{ha}}.`,
    sw: [
      ['pcm', 'If wrong dey my hand God see', 'if wrongdoing is in my hands, God sees'],
      ['yo', 'Bí àìṣòdodo bá wà lọ́wọ́ mi', 'if injustice is in my hands'],
      ['de', 'Wenn Unrecht in meinen Händen liegt', 'if injustice lies in my hands'],
      ['he', 'Adonai Elohai im asiti zot im yesh avel bekapai', 'LORD my God, if I did this, if there is injustice in my hands'],
      ['ha', 'idan zalunci yana hannuna', 'if injustice is in my hands'],
    ],
  },
  {
    text: `If I paid back evil to someone at peace with me, that would be betrayal. Yet I have rescued even the one who was my enemy without cause. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{jam}}.`,
    sw: [
      ['pcm', 'I no repay peaceful person evil', 'I did not repay a peaceful person with evil'],
      ['yo', 'Mi ò san ibi fún ẹni tí ó bá mi wà ní àlàáfíà', 'I did not repay evil to one at peace with me'],
      ['de', 'Ich vergalt dem Freund kein Böses', 'I did not repay a friend with evil'],
      ['he', 'Im gamalti sholmi ra', 'if I repaid one at peace with me with evil'],
      ['jam', 'Mi even rescue mi enemy', 'I even rescued my enemy'],
    ],
  },
  {
    text: `If that guilt is mine, let the enemy chase down my life, trample it into the ground, and lay my honor in the dust. {{he}}. {{pcm}}; {{yo}}; {{de}}. This is a real oath, no cap—{{fr}}. Selah.`,
    sw: [
      ['pcm', 'Let enemy chase me crush my life', 'let the enemy chase me and crush my life'],
      ['yo', 'Kí ọ̀tá mi tẹ ẹ̀mí mi mọ́lẹ̀', 'let my enemy trample my life down'],
      ['de', 'Dann soll mein Feind mich verfolgen', 'then let my enemy pursue me'],
      ['he', 'Yirdof oyev nafshi veyaseg veyirmos laaretz chayai', 'let the enemy pursue my soul, overtake it, and trample my life to earth'],
      ['fr', 'que mon honneur tombe dans la poussière', 'let my honor fall into dust'],
    ],
  },
  {
    text: `Rise up, LORD, in your anger. Lift yourself against my enemies' rage and wake to the judgment you commanded. {{he}}. {{pcm}}; {{yo}}; {{de}}. Please act, for real—{{ig}}; {{es}}.`,
    sw: [
      ['pcm', 'God rise for anger judge my enemies', 'God, rise in anger and judge my enemies'],
      ['yo', 'Dìde Olúwa nínú ìbínú rẹ', 'rise, LORD, in your anger'],
      ['de', 'Steh auf HERR gegen meine Feinde', 'rise, LORD, against my enemies'],
      ['he', 'Kumah Adonai beapekha hinaseh beavrot tzorerei', 'rise, LORD, in anger; lift yourself against my foes’ rage'],
      ['ig', 'Bilie Onyenweanyị kpee ikpe n’eziokwu', 'rise, LORD, and judge rightly'],
      ['es', 'levántate Señor y juzga', 'rise, LORD, and judge'],
    ],
  },
  {
    text: `Let the gathered peoples surround you, LORD; for their sake take your place on high. {{he}}. {{pcm}}; {{yo}}; {{de}}. That whole assembly is in view, for real—{{ha}}.`,
    sw: [
      ['pcm', 'People gather round you God rise high', 'the people gather around you; God, rise high'],
      ['yo', 'Kí àwọn ènìyàn péjọ yí ọ ká', 'let the people gather around you'],
      ['de', 'Die Völker versammeln sich rings um dich', 'the peoples gather around you'],
      ['he', 'Vadat leumim tesovevekha vealeha lamarom shuvah', 'the assembly of peoples surrounds you; return above them on high'],
      ['ha', 'jama’a su taru kewaye da kai', 'let the people gather around you'],
    ],
  },
  {
    text: `The LORD judges peoples. Judge me too, LORD, by the righteousness and integrity I carry in this case. {{he}}. {{pcm}}; {{yo}}; {{de}}. I place my case before you, for real—{{jam}}.`,
    sw: [
      ['pcm', 'God judge me by my right conduct', 'God, judge me by my righteous conduct'],
      ['yo', 'Olúwa dá mi lẹ́jọ́ gẹ́gẹ́ bí òdodo mi', 'LORD, judge me according to my righteousness'],
      ['de', 'HERR richte mich nach meiner Unschuld', 'LORD, judge me according to my innocence'],
      ['he', 'Adonai yadin amim shofteni Adonai ketzidki', 'the LORD judges peoples; judge me, LORD, according to my righteousness'],
      ['jam', 'Judge mi true heart LORD', 'judge my honest heart, LORD'],
    ],
  },
  {
    text: `Let the wickedness of the wicked finally stop; make the righteous stand firm. You, righteous God, search hearts and the deepest inward parts—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'Make wicked work stop righteous stand', 'let wicked acts stop and the righteous stand'],
      ['yo', 'Kí ìwà búburú dópin kí olódodo dúró', 'let wickedness end and the righteous stand'],
      ['de', 'Beende das Böse und stärke Gerechte', 'end evil and strengthen the righteous'],
      ['he', 'Yigmar na ra reshaim utekonen tzadik', 'let the wicked’s evil end and establish the righteous'],
      ['fr', 'tu sondes les cœurs en profondeur', 'you search hearts deeply'],
    ],
  },
  {
    text: `My shield comes from God, who saves people with upright hearts—{{he}}. {{pcm}}; {{yo}}; {{de}}. I lean on that defense, for real—{{ig}}.`,
    sw: [
      ['pcm', 'God na shield for upright heart', 'God is a shield for the upright heart'],
      ['yo', 'Ọlọ́run ni apata mi ó gba olóòótọ́ là', 'God is my shield; he saves the upright'],
      ['de', 'Gott schützt die Menschen mit aufrichtigem Herzen', 'God protects people with upright hearts'],
      ['he', 'Magini al Elohim moshia yishrei lev', 'my shield is with God, who saves the upright in heart'],
      ['ig', 'Chineke bụ ọta ndị ezi obi', 'God is the shield of the upright-hearted'],
    ],
  },
  {
    text: `God judges with righteousness, and his anger against the wicked does not clock out at day's end—{{he}}. {{pcm}}; {{yo}}; {{de}}. His judgment stays awake, for real—{{ha}}.`,
    sw: [
      ['pcm', 'God dey judge right every day', 'God judges rightly every day'],
      ['yo', 'Ọlọ́run onídàájọ́ òdodo bínú lójoojúmọ́', 'God the righteous judge is angry every day'],
      ['de', 'Gott richtet gerecht und zürnt täglich', 'God judges rightly and is angry daily'],
      ['he', 'Elohim shofet tzadik veEl zoem bekhol yom', 'God is a righteous judge and has indignation every day'],
      ['ha', 'Allah mai adalci yana fushi kowace rana', 'God the righteous one is angry every day'],
    ],
  },
  {
    text: `If that person will not turn back, God sharpens his sword and bends his bow ready. {{he}}. {{pcm}}; {{yo}}; {{de}}. The warning is loaded, no cap—{{jam}}.`,
    sw: [
      ['pcm', 'If e no turn God sharpen sword', 'if he does not turn, God sharpens the sword'],
      ['yo', 'Bí kò bá yí padà idà ti múra', 'if he does not turn, the sword is ready'],
      ['de', 'Kehrt er nicht um schärft Gott das Schwert', 'if he does not turn, God sharpens the sword'],
      ['he', 'Im lo yashuv charbo yiltosh kashto darakh', 'if he does not turn, he sharpens his sword and bends his bow'],
      ['jam', 'God bend di bow ready', 'God bends the bow ready'],
    ],
  },
  {
    text: `He has prepared death-dealing weapons; his arrows are set against the pursuers. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the judgment is prepared—{{fr}}.`,
    sw: [
      ['pcm', 'God prepare arrows against di pursuers', 'God prepares arrows against the pursuers'],
      ['yo', 'Ó ti pèsè ọfà fún àwọn tó ń lé mi', 'he has prepared arrows for my pursuers'],
      ['de', 'Er bereitet Pfeile gegen die Verfolger', 'he prepares arrows against the pursuers'],
      ['he', 'Velo hekhin klei mavet chitzav ledolkím yifal', 'he has prepared deadly weapons and arrows against pursuers'],
      ['fr', 'ses flèches visent les persécuteurs', 'his arrows target the persecutors'],
    ],
  },
  {
    text: `Look at the wicked person: they labor to hatch evil, carry mischief, and give birth to lies. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, that whole scheme produces falsehood—{{ig}}.`,
    sw: [
      ['pcm', 'Wicked person carry trouble born lies', 'a wicked person conceives trouble and produces lies'],
      ['yo', 'Ó lóyún ìwà búburú ó sì bí irọ́', 'he conceives wickedness and gives birth to lies'],
      ['de', 'Er brütet Unheil aus und gebiert Lügen', 'he conceives mischief and gives birth to lies'],
      ['he', 'Hineh yechabel aven veharah amal veyalad shaker', 'behold, he conceives evil and mischief and gives birth to falsehood'],
      ['ig', 'Ọ tụụrụ ime ihe ọjọọ mụọ ụgha', 'he conceived evil and gave birth to lies'],
    ],
  },
  {
    text: `He digs a pit deep, then falls into the very hole he made—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, his own trap catches him—{{ha}}.`,
    sw: [
      ['pcm', 'E dig pit fall inside im pit', 'he digs a pit and falls into it'],
      ['yo', 'Ó gbẹ́ kòtò ó sì ṣubú sínú rẹ̀', 'he dug a pit and fell into it'],
      ['de', 'Er gräbt eine Grube und fällt hinein', 'he digs a pit and falls into it'],
      ['he', 'Bor karah vayachperehu vayipol beshachat yifal', 'he dug a pit and fell into the ditch he made'],
      ['ha', 'ya haƙa rami ya faɗa ciki', 'he dug a pit and fell in'],
    ],
  },
  {
    text: `The trouble he made swings back onto his own head; his violence lands on his own skull. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, that harm comes home—{{jam}}.`,
    sw: [
      ['pcm', 'Im own wicked work fall for im head', 'his own wicked work falls on his head'],
      ['yo', 'Ìwà búburú rẹ yóò padà sórí rẹ̀', 'his evil will return upon his head'],
      ['de', 'Seine Gewalt fällt auf seinen Kopf zurück', 'his violence returns upon his head'],
      ['he', 'Yashuv amalo berosho veal kodkodo chamaso yered', 'his mischief returns on his head and his violence falls on his skull'],
      ['jam', 'Im own violence drop pon im head', 'his own violence falls on his head'],
    ],
  },
  {
    text: `I will praise the LORD for his righteousness and sing to the name of the LORD Most High—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the final sound is praise—{{sw}}.`,
    sw: [
      ['pcm', 'I go praise God for im rightness', 'I will praise God for his righteousness'],
      ['yo', 'Èmi yóò yin Olúwa fún òdodo rẹ̀', 'I will praise the LORD for his righteousness'],
      ['de', 'Ich lobe den HERRN für seine Gerechtigkeit', 'I praise the LORD for his righteousness'],
      ['he', 'Odeh Adonai ketzidko vaazamrah shem Adonai Elyon', 'I will thank the LORD for his righteousness and sing the name of the LORD Most High'],
      ['sw', 'nitaimba jina la Bwana Mkuu', 'I will sing the name of the Most High LORD'],
    ],
  },
];

writePsalmsDraft(7, rows, 'saved bible.zip Psalm 7 (seventeen verses)');
