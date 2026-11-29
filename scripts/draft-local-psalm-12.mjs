import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `Help, LORD—faithful people feel scarce, and the godly seem to vanish from among us. {{he}}. {{pcm}}; {{yo}}; {{de}}. This is a real cry, no cap—{{fr}}; {{ha}}.`, sw: [
    ['pcm', 'God help faithful people don scarce', 'God, help; faithful people have become scarce'],
    ['yo', 'Olúwa ràn wá lọ́wọ́ àwọn olóòótọ́ ń dín kù', 'LORD, help; faithful people are dwindling'],
    ['de', 'HERR hilf die Treuen verschwinden unter Menschen', 'LORD, help; the faithful disappear among people'],
    ['he', 'Hoshiah Adonai ki gamar chasid ki passu emunim mibnei adam', 'save, LORD, for the godly are gone and the faithful vanish from people'],
    ['fr', 'les fidèles disparaissent parmi les hommes', 'the faithful disappear among people'],
    ['ha', 'masu aminci sun ragu cikin mutane', 'faithful people have dwindled among people'],
  ] },
  { text: `Neighbors speak empty lies to each other; their lips flatter while their hearts split in two—{{he}}. {{pcm}}; {{yo}}; {{de}}. That double talk is not it, for real—{{ig}}; {{jam}}.`, sw: [
    ['pcm', 'Dem mouth sweet but heart double', 'their words flatter but their heart is double'],
    ['yo', 'Wọ́n ń sọ irọ́ pẹ̀lú ọkàn méjì', 'they speak lies with a double heart'],
    ['de', 'Sie reden schmeichelnd mit doppeltem Herzen', 'they speak with flattery and a double heart'],
    ['he', 'Shav yedabru ish et reehu sefat chalakot belev valev', 'each speaks falsehood to a neighbor with flattering lips and a double heart'],
    ['ig', 'Ha na-ekwu ụgha n’obi abụọ', 'they lie with a double heart'],
    ['jam', 'Dem lips sweet but heart split', 'their lips flatter but their heart is divided'],
  ] },
  { text: `May the LORD cut off flattering lips and the tongue that talks big with pride. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{jam}}.`, sw: [
    ['pcm', 'God cut off smooth lips proud tongue', 'God, cut off flattering lips and the proud tongue'],
    ['yo', 'Olúwa gé ètè oníyìn àti ahọ́n ìgbéraga', 'the LORD cuts off flattering lips and the proud tongue'],
    ['de', 'Der HERR schneide schmeichelnde Lippen ab', 'may the LORD cut off flattering lips'],
    ['he', 'Yakhret Adonai kol siftei chalakot lashon medaberet gedolot', 'may the LORD cut off flattering lips and the tongue speaking proud things'],
    ['fr', 'la langue parle avec orgueil', 'the tongue speaks with pride'],
    ['jam', 'Proud tongue talk big an lie', 'the proud tongue boasts and lies'],
  ] },
  { text: `They say, “Our tongues will win for us; our lips belong to us. Who gets to rule over us?” {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, their own words show their arrogance—{{ig}}; {{ha}}.`, sw: [
    ['pcm', 'Our mouth na ours who rule us', 'our mouths are ours; who rules us'],
    ['yo', 'Ahọ́n wa yóò borí ta ni olúwa wa', 'our tongue will win; who is our lord'],
    ['de', 'Unsere Lippen gehören uns wer beherrscht uns', 'our lips are ours; who rules us'],
    ['he', 'Asher amru lilshonenu nagbir sefatenu itanu mi adon lanu', 'they said our tongue will prevail, our lips are ours; who is lord over us'],
    ['ig', 'Egbugbere ọnụ anyị bụ nke anyị', 'our lips belong to us'],
    ['ha', 'wa zai zama ubangiji a kanmu', 'who will be lord over us'],
  ] },
  { text: `The LORD says, “The poor are oppressed and the needy are groaning; now I will rise and place them in safety from those who sneer at them.” {{he}}. {{pcm}}; {{yo}}; {{de}}. Hear his promise, for real—{{fr}}; {{jam}}.`, sw: [
    ['pcm', 'God say I go rise save poor', 'God says he will rise to save the poor'],
    ['yo', 'Olúwa wí pé èmi yóò dìde fún aláìní', 'the LORD says I will rise for the needy'],
    ['de', 'Jetzt stehe ich auf und schütze Arme', 'now I rise and protect the poor'],
    ['he', 'Mishod aniyim meanqat evyonim atah akum yomar Adonai', 'for the oppression of the poor and sighing of the needy, now I rise, says the LORD'],
    ['fr', 'je mettrai les pauvres en sécurité', 'I will put the poor in safety'],
    ['jam', 'God rise an keep di poor safe', 'God rises and keeps the poor safe'],
  ] },
  { text: `The LORD's words are clean all the way through, like silver fired and refined seven times—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, their purity has been tested: {{ig}}; {{ha}}.`, sw: [
    ['pcm', 'God words pure like silver seven times', 'God’s words are pure like silver refined seven times'],
    ['yo', 'Ọ̀rọ̀ Olúwa mọ́ bí fàdákà tí a yọ́', 'the LORD’s words are pure like refined silver'],
    ['de', 'Die Worte des HERRN sind rein wie Silber', 'the LORD’s words are pure like silver'],
    ['he', 'Imrot Adonai amarot tehorot kesef tzaruf mezukak shivataim', 'the LORD’s words are pure words like silver refined seven times'],
    ['ig', 'Okwu Onyenweanyị dị ọcha dịka ọlaọcha', 'the LORD’s words are pure like silver'],
    ['ha', 'kalmomin Ubangiji tsarkakakku ne kamar azurfa', 'the LORD’s words are pure like silver'],
  ] },
  { text: `LORD, you will keep them and guard them from this generation forever—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, your protection stays: {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm', 'God go keep dem safe forever', 'God will keep them safe forever'],
    ['yo', 'Olúwa yóò dáàbò bò wọ́n títí láé', 'the LORD will protect them forever'],
    ['de', 'Du bewahrst sie vor dieser Generation ewig', 'you preserve them from this generation forever'],
    ['he', 'Atah Adonai tishmerem titzrenu min hador zu leolam', 'you, LORD, keep them and preserve them from this generation forever'],
    ['fr', 'tu les garderas pour toujours', 'you will guard them forever'],
    ['ha', 'za ka kiyaye su har abada', 'you will protect them forever'],
    ['es', 'los guardarás para siempre', 'you will keep them forever'],
  ] },
  { text: `The wicked roam every side while the vilest people get lifted up among everyone. {{he}}. {{pcm}}; {{yo}}; {{de}}. That upside-down scene is not it, for real—{{ig}}; {{jam}}; {{sw}}.`, sw: [
    ['pcm', 'Wicked dey waka round when bad rise', 'the wicked roam when evil rises'],
    ['yo', 'Ẹlẹ́ṣẹ̀ ń rìn káàkiri nígbà tí ẹni búburú ga', 'the wicked wander when vile people are exalted'],
    ['de', 'Böse streifen umher wenn gemeine Menschen geehrt werden', 'the wicked roam when vile people are honored'],
    ['he', 'Saviv reshaim yithalakhun kerum zulut livnei adam', 'the wicked walk all around when vileness is exalted among people'],
    ['ig', 'Ndị ajọ omume na-agagharị ebe niile', 'the wicked move around everywhere'],
    ['jam', 'Wicked people roam all bout', 'wicked people roam all around'],
    ['sw', 'waovu wanazunguka kila upande', 'the wicked walk around every side'],
  ] },
];

writePsalmsDraft(12, rows, 'saved bible.zip Psalm 12 (eight verses)');
