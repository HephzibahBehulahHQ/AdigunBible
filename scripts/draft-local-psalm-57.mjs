import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `God, mercy—{{pcm}}. My soul is putting its whole weight on you, {{yo}}; beneath your wings I stay, {{de}}, {{fr}}, {{ig}}, {{ha}}, until this calamity has passed. {{he}}.`, sw: [
    ['pcm','abeg show me mercy again','please show me mercy again'], ['yo','gbẹ́kẹ̀ lé ọ ní tòótọ́','truly trusts in you'], ['de','suche Schutz bis Unheil vorübergeht','seek refuge until calamity passes'], ['he','choneni Elohim choneni ki vekha chasayah nafshi','be merciful to me God, for my soul takes refuge in you'], ['fr','à l’ombre de tes ailes','in the shadow of your wings'], ['ig','n’okpuru nku gị ka m zoro','under your wings I hide'], ['ha','a inuwar fikafikanka nake buya','under the shadow of your wings I hide'],
  ] },
  { text: `{{pcm}}—the Most High, the God who gets the whole thing done for me, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','I go cry call God Most High','I will cry out to God Most High'], ['yo','ń ṣe ohun gbogbo fún mi','does all things for me'], ['de','Gott vollendet alles für mich','God accomplishes everything for me'], ['he','ekra le-Elohim elyon la-El gomer alai','I cry to God Most High, to God who fulfills all for me'], ['fr','Dieu agit pour moi','God acts for me'], ['ig','Chineke na-eme ihe niile nye m','God does all things for me'], ['jam','God finish what concern mi','God accomplishes what concerns me'],
  ] },
  { text: `The answer will come from heaven, {{pcm}}. He will save me from the one trying to swallow me and from his reproach, {{yo}}, {{fr}}. Selah. God will send mercy and truth together, {{de}}, {{ha}}, {{es}}. {{he}}.`, sw: [
    ['pcm','God go send help from heaven','God will send help from heaven'], ['yo','ń fẹ́ gbé mi mì','wants to swallow me'], ['de','sendet Gnade und Wahrheit','sends mercy and truth'], ['he','yishlach mishamayim veyoshi-eni yishlach Elohim chasdo va-amito','he sends from heaven and saves me; God sends mercy and truth'], ['fr','il me sauvera','he will save me'], ['ha','zai aiko rahamarsa','he will send his mercy'], ['es','su misericordia y verdad','his mercy and truth'],
  ] },
  { text: `My soul is lying among lions, {{pcm}}—people who seem to breathe fire. Their teeth are spears and arrows, {{yo}}, {{ha}}; their tongue is a sharp sword, {{de}}, {{ig}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','dey among fierce lions','is among fierce lions'], ['yo','bí ọ̀kọ̀ àti ọfà ni','are like spears and arrows'], ['de','ist ein scharfes Schwert','is a sharp sword'], ['he','nafshi betokh levaim shinneihem chanit vechitzim','my soul is among lions; their teeth are spears and arrows'], ['ig','ire ha dị ka mma agha','their tongue is like a sword'], ['ha','haƙoransu kamar mashi da kibau','their teeth are like spears and arrows'], ['jam','Dem tongue sharp like sword','their tongue is sharp like a sword'],
  ] },
  { text: `God, {{pcm}}. Let your glory spread over every part of earth, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{sw}}. {{he}}.`, sw: [
    ['pcm','rise high above di heavens','be exalted above the heavens'], ['yo','ga ju gbogbo ayé lọ','be above all the earth'], ['de','deine Herrlichkeit über der Erde','your glory over the earth'], ['he','rumah al hashamayim Elohim al kol haaretz kevodekha','be exalted over the heavens God; your glory over all the earth'], ['fr','ta gloire sur toute la terre','your glory over all the earth'], ['ig','ebube gị dị n’elu ụwa','your glory is above the earth'], ['sw','utukufu wako juu ya dunia','your glory above the earth'],
  ] },
  { text: `They {{pcm}}; my soul is dragged low, {{yo}}. They dug a pit for me, {{de}}, and ended up in it themselves, {{ig}}, {{ha}}, {{jam}}. {{he}}. Selah.`, sw: [
    ['pcm','don set net for where my feet go pass','set a trap for my steps'], ['yo','ẹ̀mí mi ti tẹríba gidigidi','my soul is bowed very low'], ['de','gruben mir eine Grube','dug a pit for me'], ['he','reshet hekhinu lifamai karu lefanai shichah','they prepared a net for my steps and dug a pit before me'], ['ig','ha dabara n’olulu ha gwuru','they fell into the pit they dug'], ['ha','suka faɗa cikin raminsu','they fell into their own pit'], ['jam','Dem fall inna dem own pit','they fell into their own pit'],
  ] },
  { text: `God, my heart is steady—{{pcm}}—and I mean steady. I will sing and bring praise, {{yo}}, {{de}}, {{fr}}, {{ha}}, {{es}}. {{he}}.`, sw: [
    ['pcm','dey fixed firm firm','is firmly fixed'], ['yo','èmi yóò kọrin ìyìn','I will sing praise'], ['de','ich singe und lobe dich','I sing and praise you'], ['he','nakhon libi Elohim nakhon libi ashirah','my heart is firm God, my heart is firm; I will sing'], ['fr','mon cœur est ferme','my heart is firm'], ['ha','zuciyata ta kafu sosai','my heart is firmly fixed'], ['es','cantaré y alabaré','I will sing and praise'],
  ] },
  { text: `Wake up, my glory. Harp and psaltery, you wake too—{{pcm}}, {{de}}. I'll be up early myself, {{yo}}, {{ig}}, {{ha}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','make all di instruments wake','make all the instruments wake'], ['yo','èmi yóò jí ní kùtùkùtù','I will wake early'], ['de','wacht auf Harfe und Psalter','wake up, harp and psaltery'], ['he','urah khevodi urah hanevel vekhinor','awake my glory, awake psaltery and harp'], ['ig','m ga-eteta n’isi ụtụtụ','I will wake early in the morning'], ['ha','zan farka da sassafe','I will wake at dawn'], ['jam','Mi wake up early early','I wake up very early'],
  ] },
  { text: `Lord, I'm taking your praise where the peoples can hear it, {{pcm}}. I will sing to you among nations, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{sw}}. {{he}}.`, sw: [
    ['pcm','I go praise you for everybody ear','I will praise you for all peoples to hear'], ['yo','kọrin sí ọ láàárín orílẹ̀ èdè','sing to you among the nations'], ['de','unter den Völkern singen','sing among the nations'], ['he','odekha va-amim Adonai azamerkha bal-umim','I will praise you among peoples Lord and sing among nations'], ['fr','je chanterai parmi les nations','I will sing among the nations'], ['ig','aga m abụ n’etiti mba','I will sing among nations'], ['sw','nitaimba kati ya mataifa','I will sing among nations'],
  ] },
  { text: `Your mercy goes way up—{{pcm}}, {{jam}}—and your faithfulness reaches the clouds, {{yo}}, {{de}}, {{ig}}, {{ha}}. {{he}}.`, sw: [
    ['pcm','Your mercy reach sky high','your mercy reaches the heavens'], ['yo','òtítọ́ rẹ dé àwọn àwọsánmà','your truth reaches the clouds'], ['de','deine Treue reicht zu Wolken','your faithfulness reaches the clouds'], ['he','ki gadol ad shamayim chasdekha ve-ad shechakim amitekha','for your mercy is great to the heavens and your truth reaches the clouds'], ['ig','eziokwu gị ruru n’igwe ojii','your truth reaches the clouds'], ['ha','gaskiyarka ta kai gajimare','your truth reaches the clouds'], ['jam','Yuh mercy reach di heavens','your mercy reaches the heavens'],
  ] },
  { text: `God, be lifted higher than the heavens, {{pcm}}; let your glory reach over the whole earth, {{yo}}, {{de}}, {{fr}}, {{ha}}, {{es}}. {{he}}.`, sw: [
    ['pcm','rise high above di heavens','be exalted above the heavens'], ['yo','ga ju gbogbo ayé lọ','be above all the earth'], ['de','deine Herrlichkeit über der Erde','your glory over the earth'], ['he','rumah al hashamayim Elohim al kol haaretz kevodekha','be exalted over the heavens God; your glory over all the earth'], ['fr','ta gloire sur toute la terre','your glory over all the earth'], ['ha','ɗaukakarka bisa dukan duniya','your glory over all the earth'], ['es','tu gloria sobre la tierra','your glory over the earth'],
  ] },
];

if (rows.length !== 11) throw new Error(`Psalm 57 draft incomplete: ${rows.length}/11 verses`);
writePsalmsDraft(57, rows, 'saved local Psalm 57 (11 verses)');
