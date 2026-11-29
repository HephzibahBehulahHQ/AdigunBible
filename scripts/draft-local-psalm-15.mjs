import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}? {{pcm}}? {{yo}}, {{de}}? For real, {{fr}}; {{ig}}; {{ha}}; {{jam}}—who may live near you, LORD?`, sw: [
    ['pcm', 'who fit stand close to you', 'who may stand near you'],
    ['yo', 'lórí òkè mímọ́ rẹ', 'on your holy hill'],
    ['de', 'wer darf dort wohnen', 'who may dwell there'],
    ['he', 'Adonai mi yagur beaholekha', 'LORD, who may live in your tent'],
    ['fr', 'qui habitera sur ta montagne sainte', 'who will dwell on your holy mountain'],
    ['ig', 'Onye ga-ebi n’ugwu nsọ gị', 'who will dwell on your holy hill'],
    ['ha', 'wa zai zauna a dutsenka mai tsarki', 'who will dwell on your holy mountain'],
    ['jam', 'Who can live pon yuh holy hill', 'who can live on your holy hill'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. No cap, the inside and outside match: {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm', 'e no dey run shady moves', 'he does not act crookedly'],
    ['yo', 'ó ń sọ òtítọ́', 'he speaks truth'],
    ['de', 'aus tiefstem Herzen spricht er', 'from his deepest heart he speaks'],
    ['he', 'Holekh tamim ufoel tzedek', 'one who walks blamelessly and does righteousness'],
    ['fr', 'il dit la vérité dans son cœur', 'he speaks truth in his heart'],
    ['ig', 'Ọ na-ekwu eziokwu n’obi ya', 'he speaks truth in his heart'],
    ['ha', 'yana faɗin gaskiya a zuciyarsa', 'he speaks truth in his heart'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. For real, {{fr}}; {{ig}}; {{jam}}—no dragging a neighbor's name.`, sw: [
    ['pcm', 'e no carry gossip about neighbor', 'he does not carry gossip about a neighbor'],
    ['yo', 'kò ṣe aládùúgbò ní ibi', 'he does no harm to a neighbor'],
    ['de', 'keine Schmach gegen den Nächsten', 'no disgrace against a neighbor'],
    ['he', 'Lo ragal al leshono', 'he does not slander with his tongue'],
    ['fr', 'il ne calomnie pas son voisin', 'he does not slander his neighbor'],
    ['ig', 'Ọ naghị ekwutọ onye agbata obi', 'he does not slander a neighbor'],
    ['jam', 'Nuh chat bad bout yuh neighbor', 'do not speak badly about your neighbor'],
  ] },
  { text: `{{pcm}}—{{yo}}. {{he}}; {{de}}. For real, {{fr}}; {{ha}}; {{jam}}; {{es}}—the costly oath still stands.`, sw: [
    ['pcm', 'E no rate vile people', 'he does not honor vile people'],
    ['yo', 'ó bọ̀wọ̀ fún àwọn tó bẹ̀rù Olúwa', 'he honors those who fear the LORD'],
    ['de', 'und ändert sein Wort nicht', 'and does not change his word'],
    ['he', 'nishba lehara Adonai Elohai', 'he swears to his own hurt, LORD my God'],
    ['fr', 'il tient sa promesse malgré le coût', 'he keeps his promise despite the cost'],
    ['ha', 'yana girmama masu tsoron Ubangiji', 'he honors those who fear the LORD'],
    ['jam', 'Keep yuh promise even when it hurt', 'keep your promise even when it hurts'],
    ['es', 'honra a quienes temen al Señor', 'he honors those who fear the LORD'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, {{ig}}; {{ha}}; {{jam}}; {{sw}}—the one living this way will not be shaken.`, sw: [
    ['pcm', 'e no use loan squeeze people', 'he does not exploit people through loans'],
    ['yo', 'kò gba àbẹ̀tẹ́lẹ̀ lórí aláìṣẹ̀', 'he does not take a bribe against the innocent'],
    ['de', 'wer so handelt wankt niemals', 'whoever acts this way never wavers'],
    ['he', 'Kaspo lo natan beneshekh', 'he does not lend his money at interest'],
    ['ig', 'Ọ naghị anara ihe iri ngo megide onye aka ya dị ọcha', 'he does not take a bribe against an innocent person'],
    ['ha', 'ba ya karɓar cin hanci a kan marar laifi', 'he does not take a bribe against the innocent'],
    ['jam', 'Nuh take bribe against innocent people', 'do not take a bribe against innocent people'],
    ['sw', 'hatapokea rushwa dhidi ya asiye na hatia', 'he will not take a bribe against the innocent'],
  ] },
];

writePsalmsDraft(15, rows, 'saved bible.zip Psalm 15 (five verses)');
