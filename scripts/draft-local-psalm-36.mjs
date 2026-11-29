import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{yo}}—I hear wickedness whispering in my heart. {{pcm}}; {{he}}; {{de}}. For real, God's fear is nowhere in his sight. {{fr}}; {{jam}}.`, sw: [
    ['pcm','wicked people no fear God','wicked people do not fear God'], ['yo','ìrékọjá ń sọ fún ọkàn mi','transgression speaks to my heart'], ['de','vor seinen Augen keine Gottesfurcht','no fear of God before his eyes'], ['he','neum pesha larasha bekerev libi','transgression speaks about the wicked within my heart'], ['fr','il ne craint pas Dieu','he does not fear God'], ['jam','Him eye nuh fear God','his eyes do not fear God'],
  ] },
  { text: `{{pcm}}; {{he}}. {{de}} until {{yo}}—for real, his sin turns hateful when it is found. {{ig}}.`, sw: [
    ['pcm','e dey hype himself too much','he flatters himself too much'], ['yo','ẹ̀ṣẹ̀ rẹ yóò di ohun ìkórìíra','his sin will become hateful'], ['de','in seinen eigenen Augen schmeichelt er sich','he flatters himself in his own eyes'], ['he','ki hechelik elav beeinav','for he flatters himself in his eyes'], ['ig','ọ na eto onwe ya nke ukwuu','he flatters himself too much'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—no cap, his words are deceitful and he has quit wisdom and good. {{ha}}.`, sw: [
    ['pcm','him mouth full bad and lie','his mouth is full of evil and lies'], ['yo','ó fi ọgbọ́n sílẹ̀','he abandoned wisdom'], ['de','er tut nichts Gutes mehr','he does no good anymore'], ['he','divrei fiv aven umirmah','the words of his mouth are iniquity and deceit'], ['ha','bakinsa cike da ƙarya da mugunta','his mouth is full of lies and evil'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, on his bed he plans evil and keeps to that bad road. {{fr}}.`, sw: [
    ['pcm','e dey plan evil for bed','he plans evil on his bed'], ['yo','ó dúró lójú ọ̀nà búburú','he stands on a bad path'], ['de','das Böse stößt ihn nicht ab','evil does not repel him'], ['he','yachshov aven al mishkavo','he plans evil upon his bed'], ['fr','il prépare le mal sur son lit','he devises evil on his bed'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, your mercy fills the heavens and your faithfulness reaches the clouds. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God your mercy reach sky','God, your mercy reaches the sky'], ['yo','òtítọ́ rẹ dé àwọsánmà','your faithfulness reaches the clouds'], ['de','deine Treue reicht bis zu Wolken','your faithfulness reaches to the clouds'], ['he','Adonai behashamayim chasdekha emunatkha','LORD, your mercy is in heaven and your faithfulness'], ['ig','ebere gị ruru n’eluigwe','your mercy reaches the heavens'], ['jam','Yuh mercy reach up sky high','your mercy reaches high into the sky'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—no cap, your righteousness stands high, judgments deep, and you preserve people and animals. {{ha}}; {{es}}.`, sw: [
    ['pcm','your righteousness high like mountain','your righteousness is high like mountains'], ['yo','ìdájọ́ rẹ dà bí ibú','your judgments are like the deep'], ['de','du bewahrst Mensch und Tier','you preserve human and beast'], ['he','tzidkatekha keharrei El mishpatekha tehom','your righteousness like great mountains, your judgments the deep'], ['ha','kana kare mutum da dabba','you preserve human and animal'], ['es','tu justicia parece grandes montañas','your righteousness is like great mountains'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, people find refuge under the shadow of your wings. {{fr}}.`, sw: [
    ['pcm','God your love too precious','God, your love is precious'], ['yo','àwọn ènìyàn sá bọ́ lábẹ́ ìyẹ́ rẹ','people seek refuge beneath your wings'], ['de','im Schatten deiner Flügel','in the shadow of your wings'], ['he','mah yakar chasdekha Elohim','how precious is your lovingkindness, God'], ['fr','ils se réfugient sous tes ailes','they take refuge under your wings'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—no cap, you fill them at your house and give drink from your river of delight. {{ig}}; {{sw}}.`, sw: [
    ['pcm','dem chop full for your house','they eat their fill at your house'], ['yo','o fún wọn ní omi ayọ̀','you give them the water of delight'], ['de','aus dem Fluss deiner Freuden','from the river of your delights'], ['he','yirveyun middeshen beitekha Adonai','they feast on the abundance of your house, LORD'], ['ig','ha na aṅụ mmiri nke ọṅụ gị','they drink the water of your delight'], ['sw','wanywe kutoka mto wa furaha','they drink from the river of joy'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, with you is life's fountain, and in your light we see light. {{ha}}; {{jam}}.`, sw: [
    ['pcm','life fountain dey with you','the fountain of life is with you'], ['yo','ní ìmọ́lẹ̀ rẹ a rí ìmọ́lẹ̀','in your light we see light'], ['de','bei dir sprudelt Leben','life springs forth with you'], ['he','ki imekha mekor chayim','for with you is the fountain of life'], ['ha','a haskenka muke ganin haske','in your light we see light'], ['jam','Inna yuh light we see light','in your light we see light'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, keep your righteousness with the upright in heart. {{fr}}.`, sw: [
    ['pcm','God keep loving people wey know you','God, keep loving those who know you'], ['yo','òdodo rẹ fún ẹni ọkàn títọ́','your righteousness for the upright of heart'], ['de','deine Güte bleibe bei ihnen','let your goodness remain with them'], ['he','meshokh chasdekha leyodeekha Adonai','extend your lovingkindness to those who know you, LORD'], ['fr','continue ta bonté pour ceux qui te connaissent','continue your goodness for those who know you'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, let neither proud feet nor wicked hands push me aside. {{ig}}.`, sw: [
    ['pcm','no let proud people trample me','do not let the proud trample me'], ['yo','ọwọ́ búburú má lé mi','let not a wicked hand drive me away'], ['de','der Fuß des Stolzes bleibe fern','let the foot of pride stay away'], ['he','al tevoeni regel gaavah','do not let the foot of pride come upon me'], ['ig','ka aka ndị ọjọọ ghara ịchụpụ m','let not the hand of the wicked drive me away'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, the workers of evil are down and cannot rise. {{ha}}; {{jam}}.`, sw: [
    ['pcm','bad workers fall no rise','evildoers fall and do not rise'], ['yo','wọ́n ṣubú wọn kò lè dìde','they fell and cannot rise'], ['de','sie können nicht wieder aufstehen','they cannot rise again'], ['he','sham nafelu poalei aven','there the workers of evil have fallen'], ['ha','masu mugunta sun faɗi ba su tashi ba','evildoers fell and cannot rise'], ['jam','Bad workers fall dem nah rise','evildoers fall and do not rise'],
  ] },
];

if (rows.length !== 12) throw new Error(`Psalm 36 draft incomplete: ${rows.length}/12 verses`);
writePsalmsDraft(36, rows, 'saved bible.zip Psalm 36 (12 verses)');
