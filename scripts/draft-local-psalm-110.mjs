import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—the LORD told {{pcm}}, “{{yo}} until {{de}}.” For real, the throne word puts enemies under his feet. {{fr}}; {{ig}}; {{es}}.`,
    ['my Lord hear God voice', 'my Lord hears God’s voice'], ['jókòó ní ọwọ́ ọ̀tún mi', 'sit at my right hand'], ['Feinde zum Schemel deiner Füße', 'enemies as a footstool for your feet'], ['neum Adonai ladoni shev limini ad ashit oyevekha', 'the LORD says to my lord, sit at my right hand until I set your enemies down'], [['fr', 'assis toi à ma droite', 'sit at my right hand'], ['ig', 'nọdụ n aka nri m', 'sit at my right hand'], ['es', 'tus enemigos bajo tus pies', 'your enemies under your feet']]),
  row(`{{he}}—from {{yo}}, the LORD sends {{pcm}}; {{de}} even among enemies. No cap, this reign extends from Zion. {{fr}}; {{ig}}; {{sw}}.`,
    ['strong staff go reach far', 'the strong staff reaches far'], ['Síónì ìlú Ọlọ́run náà', 'Zion, God’s city'], ['herrsche mitten unter Feinden', 'rule in the midst of enemies'], ['mateh uzekha yishlach Adonai mitziyon redeh bekerev oyevekha', 'the LORD sends your strong scepter from Zion; rule amid your enemies'], [['fr', 'ton sceptre sort de Sion', 'your scepter comes from Zion'], ['ig', 'chịa n etiti ndị iro', 'rule among enemies'], ['sw', 'tawala katikati ya adui', 'rule among enemies']]),
  row(`{{he}}—{{pcm}} show up {{yo}} when {{de}} dawns. For real, willing people appear in holy splendor, fresh as morning dew. {{fr}}; {{ig}}.`,
    ['your people ready by choice', 'your people come willingly'], ['ọjọ́ agbára rẹ tó dé', 'the day your power arrives'], ['im Glanz heiliger Pracht', 'in the splendor of holiness'], ['amekha nedavot beyom cheilekha behadrei kodesh', 'your people offer themselves willingly in your day of power and holy splendor'], [['fr', 'la rosée de ta jeunesse', 'the dew of your youth'], ['ig', 'igirigi nke ntorobịa gị', 'the dew of your youth']]),
  row(`{{he}}—the LORD {{pcm}} and {{yo}}: “You are {{de}}.” Seriously, the priesthood follows Melchizedek forever. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['God swear no change mind', 'God swears and does not change his mind'], ['àlùfáà títí láé ni', 'a priest forever'], ['nach der Ordnung Melchisedeks', 'after the order of Melchizedek'], ['nishba Adonai velo yinachem atah kohen leolam', 'the LORD swore and will not relent: you are a priest forever'], [['fr', 'prêtre pour toujours selon Melchisédek', 'priest forever after Melchizedek'], ['ig', 'onye nchụàjà ruo mgbe ebighị ebi', 'priest forever'], ['ha', 'firist har abada ne', 'a priest forever'], ['jam', 'priest fi eva like Melchizedek', 'priest forever like Melchizedek']]),
  row(`{{he}}—{{pcm}} stands {{yo}} and {{de}} in the day of wrath. Seriously, kings fall under the Lord's judgment. {{ha}}; {{jam}}.`,
    ['Lord stand by right hand', 'the Lord stands at the right hand'], ['ọjọ́ ìbínú rẹ̀ tó dé', 'the day his wrath arrives'], ['Könige werden im Zorn zerschlagen', 'kings are struck down in wrath'], ['Adonai al yeminekha machatz beyom apo melakhim', 'the Lord at your right hand strikes kings in his day of wrath'], [['ha', 'sarakuna za su fāɗi', 'kings will fall'], ['jam', 'kings fall inna wrath day', 'kings fall in the day of wrath']]),
  row(`{{he}}—{{pcm}} over {{yo}}; {{de}} marks the battlefield. Seriously, the psalm speaks of severe judgment across nations. {{ha}}; {{jam}}.`,
    ['God judge all nations', 'God judges the nations'], ['àwọn orílẹ̀-èdè ní ìdájọ́', 'the nations in judgment'], ['Leichen füllen das Schlachtfeld', 'bodies fill the battlefield'], ['yadin bagoyim male geviyot machatz rosh al eretz rabah', 'he judges nations, fills them with bodies, and strikes heads over broad lands'], [['ha', 'zai yi hukunci tsakanin al ummai', 'he will judge among the nations'], ['jam', 'judgment reach plenty nations', 'judgment reaches many nations']]),
  row(`{{he}}—{{pcm}} from {{yo}} along the way; {{de}}. For real, after drinking from the brook, he lifts his head. {{ha}}; {{jam}}.`,
    ['him drink from road stream', 'he drinks from the stream on the road'], ['odò kékeré lẹ́gbẹ̀ẹ́ ọ̀nà', 'the small brook beside the road'], ['darum hebt er den Kopf', 'therefore he lifts his head'], ['min nachal baderekh yishteh al ken yarim rosh', 'he drinks from the brook on the way and therefore raises his head'], [['ha', 'ya sha ruwan rafi', 'he drinks brook water'], ['jam', 'him lift up im head', 'he lifts his head']]),
];

const voice = [
  `The Lord said to my Lord, “Sit at my right hand until I make your enemies a footstool for your feet”—{{pcm}}, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{es}}. {{he}}.`,
  `From Zion the Lord sends the scepter of your strength, {{pcm}}, {{yo}}; rule right in the middle of your enemies, {{de}}, {{fr}}, {{ig}}, {{sw}}. {{he}}.`,
  `On your day of power your people offer themselves willingly, {{pcm}}, {{yo}}, clothed in holy splendour; your youth arrives fresh as morning dew, {{de}}, {{fr}}, {{ig}}. {{he}}.`,
  `The Lord has sworn and won't take it back: “You are a priest forever after Melchizedek's order”—{{pcm}}, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}. {{he}}.`,
  `The Lord at your right hand will strike kings on the day of his wrath—{{pcm}}, {{yo}}, {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `He will judge among the nations, filling the field with the dead and striking heads across many lands, {{pcm}}, {{yo}}, {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `He will drink from a brook along the road, {{pcm}}, {{yo}}; then he will lift his head, {{de}}, {{ha}}, {{jam}}. {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

writePsalmsDraft(110, rows, 'saved local Chapter 110.txt');
