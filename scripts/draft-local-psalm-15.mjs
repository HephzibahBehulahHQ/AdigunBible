import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, who gets to stay in your tent? Who can call your holy hill their dwelling place? {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm', 'God who fit stay for your tent', 'God, who may stay in your tent'],
    ['yo', 'Olúwa ta ni yóò gbé lórí òkè mímọ́ rẹ', 'LORD, who will dwell on your holy hill'],
    ['de', 'HERR wer darf auf deinem heiligen Berg wohnen', 'LORD, who may dwell on your holy mountain'],
    ['he', 'Adonai mi yagur beaholekha mi yishkon behar kodshekha', 'LORD, who may live in your tent and dwell on your holy hill'],
    ['fr', 'qui habitera sur ta montagne sainte', 'who will dwell on your holy mountain'],
    ['ig', 'Onye ga-ebi n’ugwu nsọ gị', 'who will dwell on your holy hill'],
    ['ha', 'wa zai zauna a dutsenka mai tsarki', 'who will dwell on your holy mountain'],
    ['jam', 'Who can live pon yuh holy hill', 'who can live on your holy hill'],
  ] },
  { text: `The one who walks straight, does what is right, and speaks truth from deep in the heart—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the inside and outside match: {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm', 'Person dey walk right talk truth', 'the person walks rightly and speaks truth'],
    ['yo', 'Ó ń rìn ní òdodo ó sì ń sọ òtítọ́', 'the person walks uprightly and speaks truth'],
    ['de', 'Er handelt gerecht und spricht Wahrheit im Herzen', 'he acts rightly and speaks truth in the heart'],
    ['he', 'Holekh tamim ufoel tzedek vedover emet bilvavo', 'one who walks blamelessly, does righteousness, and speaks truth in the heart'],
    ['fr', 'il dit la vérité dans son cœur', 'he speaks truth in his heart'],
    ['ig', 'Ọ na-ekwu eziokwu n’obi ya', 'he speaks truth in his heart'],
    ['ha', 'yana faɗin gaskiya a zuciyarsa', 'he speaks truth in his heart'],
  ] },
  { text: `No backstabbing with the tongue, no harm to a neighbor, no joining in the shame thrown at someone nearby—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm', 'No talk behind neighbor back harm am', 'do not slander or harm a neighbor'],
    ['yo', 'Kò sọ̀rọ̀ ẹ̀yìn kò sì ṣe aládùúgbò ní ibi', 'he does not slander or harm a neighbor'],
    ['de', 'Er verleumdet nicht und schadet dem Nächsten nicht', 'he does not slander or harm a neighbor'],
    ['he', 'Lo ragal al leshono lo asah lereehu raah', 'he does not slander with the tongue or harm a neighbor'],
    ['fr', 'il ne calomnie pas son voisin', 'he does not slander his neighbor'],
    ['ig', 'Ọ naghị ekwutọ onye agbata obi', 'he does not slander a neighbor'],
    ['jam', 'Nuh chat bad bout yuh neighbor', 'do not speak badly about your neighbor'],
  ] },
  { text: `They refuse to honor a vile person but honor people who fear the LORD. When they swear an oath that costs them, they keep it anyway—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ha}}; {{jam}}; {{es}}.`, sw: [
    ['pcm', 'Honor God fearing people keep hard oath', 'honor God-fearing people and keep a costly oath'],
    ['yo', 'Ó bọ̀wọ̀ fún àwọn tó bẹ̀rù Olúwa', 'he honors those who fear the LORD'],
    ['de', 'Er hält sein Wort auch wenn es schmerzt', 'he keeps his word even when it hurts'],
    ['he', 'Nivzeh beenav nimas veet yirei Adonai yekhabed nishba lehara velo yamir', 'a vile person is despised in his eyes; he honors those fearing the LORD and does not change a costly oath'],
    ['fr', 'il tient sa promesse malgré le coût', 'he keeps his promise despite the cost'],
    ['ha', 'yana girmama masu tsoron Ubangiji', 'he honors those who fear the LORD'],
    ['jam', 'Keep yuh promise even when it hurt', 'keep your promise even when it hurts'],
    ['es', 'honra a quienes temen al Señor', 'he honors those who fear the LORD'],
  ] },
  { text: `They do not lend money for interest or take a bribe to hurt the innocent. The one who lives this way will not be shaken—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{ig}}; {{ha}}; {{jam}}; {{sw}}.`, sw: [
    ['pcm', 'No charge interest no take bribe', 'do not charge interest or take a bribe'],
    ['yo', 'Kò gba èlé tàbí àbẹ̀tẹ́lẹ̀ lórí aláìṣẹ̀', 'he takes neither interest nor a bribe against the innocent'],
    ['de', 'Er nimmt weder Zinsen noch Bestechung gegen Unschuldige', 'he takes neither interest nor bribes against the innocent'],
    ['he', 'Kaspo lo natan beneshekh veshochad al naki lo lakach oseh eleh lo yimot leolam', 'he does not lend money at interest or take a bribe against the innocent; doing this he will not be shaken'],
    ['ig', 'Ọ naghị anara ihe iri ngo megide onye aka ya dị ọcha', 'he does not take a bribe against an innocent person'],
    ['ha', 'ba ya karɓar cin hanci a kan marar laifi', 'he does not take a bribe against the innocent'],
    ['jam', 'Nuh take bribe against innocent people', 'do not take a bribe against innocent people'],
    ['sw', 'hatapokea rushwa dhidi ya asiye na hatia', 'he will not take a bribe against the innocent'],
  ] },
];

writePsalmsDraft(15, rows, 'saved bible.zip Psalm 15 (five verses)');
