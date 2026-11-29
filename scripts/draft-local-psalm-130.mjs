import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`From {{yo}} I cried to you, LORD, {{pcm}}. {{he}}—{{de}}. {{fr}}, {{ig}}, {{es}}; my cry rose from the deep.`,
    ['I cry to you Lord', 'I cry to you, LORD'], ['ibú omi tó jinlẹ̀', 'the depths of deep water'], ['mein Hilferuf steigt auf', 'my cry for help rises'], ['mimaamakim ani keratikha Adonai', 'from the depths I have called to you, LORD'], [['fr', 'des profondeurs je crie', 'from the depths I cry'], ['ig', 'site n omimi ka m kpọrọ', 'from the depths I called'], ['es', 'desde lo profundo te llamo', 'from the depths I call you']]),
  row(`LORD, {{pcm}}. {{yo}}—bend your ears toward {{de}}. {{he}}—listen to my plea, {{fr}}, {{ig}}, {{sw}}.`,
    ['hear my voice Lord', 'hear my voice, Lord'], ['etí rẹ gbọ́ ẹ̀bẹ̀ mi', 'your ears hear my plea'], ['die Stimme meines Flehens', 'the voice of my pleading'], ['Adonai shimah vekoli tihyeyna ozneikha kashuvot', 'Lord, hear my voice; let your ears attend'], [['fr', 'écoute la voix de mes supplications', 'hear the voice of my pleas'], ['ig', 'gee ntị n arịrịọ m', 'listen to my pleas'], ['sw', 'sikia sauti ya maombi yangu', 'hear the sound of my prayers']]),
  row(`If you count {{yo}}, {{pcm}}, who can stand, {{de}}? {{he}}; {{fr}}, {{ig}}.`,
    ['you count all our sins', 'you count all our sins'], ['àwọn ẹ̀ṣẹ̀ tí a ṣe', 'the sins we have committed'], ['wer könnte noch bestehen', 'who could still stand'], ['im avonot tishmor Yah Adonai mi yaamod', 'if you kept iniquities, LORD, who could stand'], [['fr', 'qui pourrait tenir debout', 'who could stand'], ['ig', 'onye ga eguzo n ihu gị', 'who could stand before you']]),
  row(`But forgiveness lives with you, {{yo}}, {{he}}. {{pcm}}—so reverence can grow, {{de}}. {{fr}}, {{ig}}.`,
    ['you still forgive us', 'you still forgive us'], ['ìdáríjì wà lọ́dọ̀ rẹ', 'forgiveness is with you'], ['damit man dich fürchtet', 'so that one reveres you'], ['ki imekha haselichah lemaan tivare', 'with you is forgiveness so that you may be revered'], [['fr', 'le pardon est auprès de toi', 'forgiveness is with you'], ['ig', 'mgbaghara dị n aka gị', 'forgiveness is in your hand']]),
  row(`I wait for the LORD, {{pcm}}. {{yo}}; {{he}}—my hope stays in his word, {{de}}. {{ha}}, {{jam}}.`,
    ['I wait for God', 'I wait for God'], ['ẹ̀mí mi ń retí Olúwa', 'my soul waits for the LORD'], ['auf sein Wort hoffen', 'hope in his word'], ['kiviti Adonai kivetah nafshi velidvaro hochalti', 'I wait for the LORD; my soul waits and I hope in his word'], [['ha', 'ina jiran Ubangiji da bege', 'I wait for the LORD with hope'], ['jam', 'mi soul wait pon God', 'my soul waits on God']]),
  row(`My soul waits, {{pcm}}; {{yo}}—longer than {{de}}. {{he}}—more than those watchers, again, for morning. {{ha}}, {{jam}}.`,
    ['my soul wait for Lord', 'my soul waits for the Lord'], ['ju àwọn olùṣọ́ òwúrọ̀ lọ', 'more than the watchers of morning'], ['Wächter auf den Morgen warten', 'watchers wait for the morning'], ['nafshi laAdonai mishomrim laboker shomrim laboker', 'my soul waits for the Lord more than watchmen for the morning'], [['ha', 'fiye da masu jiran safiya', 'more than those waiting for morning'], ['jam', 'watchman wait fi morning', 'the watchman waits for morning']]),
  row(`Israel, {{pcm}}. {{he}}—with the LORD is {{yo}} and {{de}}. {{ha}}, {{jam}}; hope in him.`,
    ['Israel put hope for God', 'Israel, put hope in God'], ['àánú Olúwa tó pọ̀', 'the LORD’s abundant mercy'], ['reiche Erlösung ist bei ihm', 'abundant redemption is with him'], ['yachel Yisrael el Adonai ki im Adonai hachesed', 'Israel, hope in the LORD, for mercy is with him'], [['ha', 'Isra ila ka sa bege ga Ubangiji', 'Israel, hope in the LORD'], ['jam', 'God mercy plenty fi wi', 'God’s mercy is abundant for us']]),
  row(`He will redeem Israel, {{pcm}}, from {{yo}}. {{de}}—he will free them from every guilt. {{he}}; {{ha}}, {{jam}}.`,
    ['God redeem all Israel', 'God redeems all Israel'], ['àwọn ẹ̀ṣẹ̀ gbogbo wọn', 'all their sins'], ['von jeder Schuld befreien', 'free from every guilt'], ['vehu yifdeh et Yisrael mikol avonotav', 'he will redeem Israel from all its iniquities'], [['ha', 'zai fanshi Isra ila daga zunubai', 'he will redeem Israel from sins'], ['jam', 'God free Israel from sin', 'God frees Israel from sin']]),
];

writePsalmsDraft(130, rows, 'saved local Chapter 130.txt');
