import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. No cap, this is a real cry—{{fr}}; {{ha}}.`, sw: [
    ['pcm', 'faithful people don scarce', 'faithful people have become scarce'],
    ['yo', 'láàárín àwọn ọmọ ènìyàn', 'among the children of humanity'],
    ['de', 'die Gottesfürchtigen fehlen überall', 'the godly are missing everywhere'],
    ['he', 'Hoshiah Adonai ki gamar chasid', 'save, LORD, for the godly one is gone'],
    ['fr', 'les fidèles disparaissent parmi les hommes', 'the faithful disappear among people'],
    ['ha', 'masu aminci sun ragu cikin mutane', 'faithful people have dwindled among people'],
  ] },
  { text: `{{pcm}}—{{he}}. {{yo}}, {{de}}. For real, {{ig}}; {{jam}}—that double talk is not it.`, sw: [
    ['pcm', 'dem dey lie to neighbor', 'they lie to their neighbor'],
    ['yo', 'ètè oníyìn pẹ̀lú ọkàn méjì', 'flattering lips with a double heart'],
    ['de', 'ihre Herzen sind zweigeteilt', 'their hearts are divided'],
    ['he', 'shav yedabru ish et reehu', 'each speaks falsehood to a neighbor'],
    ['ig', 'Ha na-ekwu ụgha n’obi abụọ', 'they lie with a double heart'],
    ['jam', 'Dem lips sweet but heart split', 'their lips flatter but their heart is divided'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, {{fr}}; {{jam}}—pride gets no free pass.`, sw: [
    ['pcm', 'smooth mouth no go dodge judgment', 'flattering mouths will not escape judgment'],
    ['yo', 'ahọ́n ń sọ ohun ńlá', 'the tongue speaks great things'],
    ['de', 'ihre Zungen prahlen maßlos', 'their tongues boast without restraint'],
    ['he', 'yakhret Adonai kol siftei chalakot', 'may the LORD cut off all flattering lips'],
    ['fr', 'la langue parle avec orgueil', 'the tongue speaks with pride'],
    ['jam', 'Proud tongue talk big an lie', 'the proud tongue boasts and lies'],
  ] },
  { text: `They say, “{{pcm}}—{{he}}. {{de}}; {{yo}}?” For real, their own words show the arrogance—{{ig}}; {{ha}}.`, sw: [
    ['pcm', 'Our tongue go win for us', 'our tongue will prevail for us'],
    ['yo', 'ta ni olúwa wa', 'who is our lord'],
    ['de', 'Unsere Lippen gehören nur uns', 'our lips belong only to us'],
    ['he', 'lilshonenu nagbir sefatenu itanu', 'with our tongue we will prevail; our lips are ours'],
    ['ig', 'Egbugbere ọnụ anyị bụ nke anyị', 'our lips belong to us'],
    ['ha', 'wa zai zama ubangiji a kanmu', 'who will be lord over us'],
  ] },
  { text: `{{he}}—{{pcm}}. Then the LORD says, “Now {{yo}}; {{de}}.” Hear his promise, for real—{{fr}}; {{jam}}.`, sw: [
    ['pcm', 'oppressor dey sneer at dem', 'the oppressor sneers at them'],
    ['yo', 'èmi yóò dìde fún aláìní', 'I will rise for the needy'],
    ['de', 'ich bringe sie in Sicherheit', 'I will bring them into safety'],
    ['he', 'mishod aniyim meanqat evyonim', 'because the poor are oppressed and the needy groan'],
    ['fr', 'je mettrai les pauvres en sécurité', 'I will put the poor in safety'],
    ['jam', 'God rise an keep di poor safe', 'God rises and keeps the poor safe'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. No cap, their purity has been tested: {{ig}}; {{ha}}.`, sw: [
    ['pcm', 'God words pure well well', 'God’s words are very pure'],
    ['yo', 'bí fàdákà tí a yọ́', 'like refined silver'],
    ['de', 'siebenmal im Ofen geläutert', 'refined seven times in the furnace'],
    ['he', 'imrot Adonai amarot tehorot', 'the LORD’s words are pure words'],
    ['ig', 'Okwu Onyenweanyị dị ọcha dịka ọlaọcha', 'the LORD’s words are pure like silver'],
    ['ha', 'kalmomin Ubangiji tsarkakakku ne kamar azurfa', 'the LORD’s words are pure like silver'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. For real, your protection stays: {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm', 'your protection dey surround dem', 'your protection surrounds them'],
    ['yo', 'kúrò lọ́wọ́ ìran yìí', 'away from this generation'],
    ['de', 'für immer und ewig', 'for ever and ever'],
    ['he', 'atah Adonai tishmerem titzrenu', 'you, LORD, keep and preserve them'],
    ['fr', 'tu les garderas pour toujours', 'you will guard them forever'],
    ['ha', 'za ka kiyaye su har abada', 'you will protect them forever'],
    ['es', 'los guardarás para siempre', 'you will keep them forever'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}} {{de}}. That upside-down scene is not it, for real—{{ig}}; {{jam}}; {{sw}}.`, sw: [
    ['pcm', 'all sides don fill with dem', 'every side is filled with them'],
    ['yo', 'àwọn ènìyàn búburú jù lọ', 'the vilest people'],
    ['de', 'werden unter Menschen hoch erhoben', 'are raised high among people'],
    ['he', 'saviv reshaim yithalakhun Adonai', 'wicked people walk all around, LORD'],
    ['ig', 'Ndị ajọ omume na-agagharị ebe niile', 'the wicked move around everywhere'],
    ['jam', 'Wicked people roam all bout', 'wicked people roam all around'],
    ['sw', 'waovu wanazunguka kila upande', 'the wicked walk around every side'],
  ] },
];

writePsalmsDraft(12, rows, 'saved bible.zip Psalm 12 (eight verses)');
