import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, his praise stays on my lips all day. {{fr}}.`, sw: [
    ['pcm','I go bless God always','I will bless God always'], ['yo','iyìn rẹ kò kúrò lẹ́nu mi','his praise never leaves my mouth'], ['de','sein Lob bleibt in meinem Mund','his praise stays in my mouth'], ['he','avarekhah et Adonai bekhol et','I will bless the LORD at all times'], ['fr','je bénis le Seigneur toujours','I bless the LORD always'],
  ] },
  { text: `{{pcm}}; {{he}}. {{de}}, {{yo}}—no cap, humble hearts hear and rejoice. {{ig}}.`, sw: [
    ['pcm','my soul dey boast for God','my soul boasts in God'], ['yo','onírẹ̀lẹ̀ yóò gbọ́ wọn yóò yọ̀','the humble will hear and rejoice'], ['de','die Demütigen hören und freuen sich','the humble hear and rejoice'], ['he','bAdonai tithalel nafshi anavim yishmeu','in the LORD my soul boasts; the humble hear'], ['ig','ndị dị umeala ga aṅụrị ọṅụ','the humble will rejoice'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, let's lift his name together. {{ha}}.`, sw: [
    ['pcm','make una praise God with me','praise God with me'], ['yo','ẹ gbé orúkọ rẹ ga pọ̀','exalt his name together'], ['de','lasst uns seinen Namen gemeinsam erheben','let us exalt his name together'], ['he','gadlu lAdonai iti uneromemah shemo yachdav','magnify the LORD with me; exalt his name together'], ['ha','mu ɗaukaka sunansa tare','let us exalt his name together'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—no cap, he heard me and pulled fear off my back. {{jam}}.`, sw: [
    ['pcm','I seek God e hear me','I sought God and he heard me'], ['yo','ó gbà mí lọ́wọ́ gbogbo ìbẹ̀rù','he delivered me from every fear'], ['de','von allen Ängsten befreit','freed from all fears'], ['he','darashti et Adonai veanani','I sought the LORD and he answered me'], ['jam','Mi seek di LORD Him hear mi','I sought the LORD; he heard me'],
  ] },
  { text: `{{pcm}}; {{he}}. {{de}}, {{yo}}—for real, faces turned radiant instead of ashamed. {{es}}.`, sw: [
    ['pcm','dem look God face shine','they look to God and shine'], ['yo','ojú wọn kò ní tìjú','their faces will not be ashamed'], ['de','sie strahlten ohne jede Scham','they shone without any shame'], ['he','hibitu elav venaharu ufneihem al yecheparu','they looked to him and shone; their faces were not shamed'], ['es','miraron a él sin vergüenza','they looked to him without shame'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, this poor person's cry found the LORD. {{fr}}.`, sw: [
    ['pcm','poor man cry God hear am','a poor man cried and God heard him'], ['yo','ó gbà á kúrò ní ìpọ́njú','he saved him from trouble'], ['de','aus allen Nöten gerettet','rescued from every trouble'], ['he','zeh ani kara vAdonai shama','this poor man cried and the LORD heard'], ['fr','ce pauvre a crié vers Dieu','this poor man cried to God'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—no cap, the LORD's angel camps around those who revere him. {{ig}}.`, sw: [
    ['pcm','God angel camp round dem','God’s angel camps around them'], ['yo','àwọn tó bẹ̀rù rẹ','those who revere him'], ['de','er rettet sie daraus','he delivers them from it'], ['he','malakh Adonai choneh saviv lireav','the LORD’s angel camps around those who fear him'], ['ig','mmụọ ozi Onyenweanyị gbara ha gburugburu','the LORD’s angel surrounds them'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, taste and see his goodness; refuge in him is blessed. {{ha}}.`, sw: [
    ['pcm','taste am see God good','taste and see God is good'], ['yo','alábùkún ni ẹni tó gbẹ́kẹ̀lé e','blessed is the one who trusts him'], ['de','vertraut ihm und findet Segen','trust him and find blessing'], ['he','taamu ureu ki tov Adonai','taste and see that the LORD is good'], ['ha','ku ɗanɗana ku ga alherinsa','taste and see his goodness'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—no cap, the ones who revere him lack nothing they need. {{jam}}.`, sw: [
    ['pcm','holy people make una fear God','holy people, revere God'], ['yo','kò sí àìní fún wọn','there is no lack for them'], ['de','wer ihn ehrt entbehrt nichts','the one who reveres him lacks nothing'], ['he','yireu et Adonai kedoshav','fear the LORD, his holy ones'], ['jam','Holy ones fear di LORD true','holy ones, revere the LORD'],
  ] },
  { text: `{{pcm}}; {{he}}. But {{yo}}, {{de}}—for real, seekers of the LORD won't miss any good thing. {{sw}}.`, sw: [
    ['pcm','young lion hungry no food','young lions hunger and lack food'], ['yo','ẹni tó ń wá Olúwa','the one who seeks the LORD'], ['de','ihnen fehlt nichts Gutes','they lack no good thing'], ['he','kefirim rashu veraevu vedorshei Adonai','young lions lack and hunger; those seeking the LORD'], ['sw','wamtafutao Bwana hawatakosa mema','those seeking the LORD lack no good thing'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, children, listen and learn reverence for the LORD. {{fr}}.`, sw: [
    ['pcm','children come hear me well','children, come listen to me'], ['yo','èmi yóò kọ́ yín','I will teach you'], ['de','die Ehrfurcht vor dem HERRN','reverence for the LORD'], ['he','lekhu vanim shimu li','come, children, listen to me'], ['fr','venez enfants écoutez moi bien','come, children, listen to me'],
  ] },
  { text: `{{pcm}}? {{he}}? {{yo}}—{{de}}? For real, who wants many good days of life? {{ig}}.`, sw: [
    ['pcm','who want long life now','who desires long life'], ['yo','ẹni tó fẹ́ ọjọ́ púpọ̀','one who wants many days'], ['de','wer will Gutes sehen','who wants to see good'], ['he','mi haish hechafetz chayim','who is the person desiring life'], ['ig','onye chọrọ ndụ ogologo ụbọchị','one who desires a long life'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—no cap, keep deceit off your lips. {{ha}}.`, sw: [
    ['pcm','hold your tongue from evil','keep your tongue from evil'], ['yo','má fi ètè sọ èké','do not speak deceit with your lips'], ['de','deine Lippen sollen nicht lügen','your lips must not lie'], ['he','netzur leshonkha mera usfatekha midaber mirmah','guard your tongue from evil and your lips from speaking deceit'], ['ha','ka tsare harshenka daga mugunta','guard your tongue from evil'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, leave evil, do good, chase peace. {{jam}}.`, sw: [
    ['pcm','leave bad do good now','leave evil and do good'], ['yo','wá àlàáfíà kí o lépa rẹ','seek peace and pursue it'], ['de','suche Frieden und jage ihm nach','seek peace and chase after it'], ['he','sur mera vaaseh tov','turn from evil and do good'], ['jam','Seek peace an chase it down','seek peace and pursue it'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, the LORD sees the righteous and hears their cry.`, sw: [
    ['pcm','God eye dey righteous people','God’s eye is on righteous people'], ['yo','etí rẹ ń gbọ́ igbe wọn','his ears hear their cry'], ['de','seine Ohren hören ihren Ruf','his ears hear their call'], ['he','einei Adonai el tzadikim','the LORD’s eyes are toward the righteous'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, the LORD stands against evil and cuts off its memory. {{fr}}.`, sw: [
    ['pcm','God face against bad people','God’s face is against evildoers'], ['yo','ó pa ìrántí wọn rẹ́','he erases their remembrance'], ['de','von der Erde verschwinden','disappear from the earth'], ['he','penei Adonai beosei ra','the LORD’s face is against evildoers'], ['fr','il efface leur souvenir de la terre','he erases their memory from the earth'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, their cries are heard and they are brought out of trouble. {{ig}}.`, sw: [
    ['pcm','righteous cry God hear them','the righteous cry and God hears them'], ['yo','ó gbà wọ́n kúrò ní ìpọ́njú','he delivers them from troubles'], ['de','aus all ihren Nöten','out of all their troubles'], ['he','tzaaku vAdonai shama vehitzilam','they cried and the LORD heard and delivered them'], ['ig','Onyenweanyị nụrụ mkpu ndị ezi omume','the LORD heard the cry of the righteous'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, the LORD stays close to the brokenhearted. {{ha}}.`, sw: [
    ['pcm','God dey close to broken heart','God is near the brokenhearted'], ['yo','ó gba ẹ̀mí ìrònúpìwàdà là','he saves the contrite spirit'], ['de','er rettet die Zerknirschten','he saves the contrite'], ['he','karov Adonai lenishberei lev','the LORD is near the brokenhearted'], ['ha','Ubangiji na kusa da masu karayar zuciya','the LORD is near the brokenhearted'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, the righteous face many troubles, yet the LORD delivers from them all. {{jam}}.`, sw: [
    ['pcm','righteous suffer plenty trouble','the righteous face many troubles'], ['yo','Olúwa gbà á kúrò nínú gbogbo','the LORD delivers him from all'], ['de','aus jeder Not befreit','freed from every trouble'], ['he','rabot raot tzadik umikulan yatzilenu Adonai','many afflictions of the righteous; the LORD rescues him from them all'], ['jam','God free righteous from every trouble','God frees the righteous from every trouble'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, not one of his bones is broken.`, sw: [
    ['pcm','God guard all him bones','God protects all his bones'], ['yo','kò sí ọ̀kan tó fọ́','not one is broken'], ['de','kein Knochen wird zerbrochen','no bone is broken'], ['he','shomer kol atzmotav achat mehenah lo nishbarah','he guards all his bones; none of them is broken'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, evil will slay the wicked, and haters of the righteous will stand condemned.`, sw: [
    ['pcm','evil go kill wicked people','evil will kill wicked people'], ['yo','ẹni tó kórìíra olódodo','those who hate the righteous'], ['de','sie werden schuldig gesprochen','they will be condemned'], ['he','temotet rasha raah vesonei tzadik yeashamu','evil kills the wicked; those hating the righteous are condemned'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, the LORD redeems his servants and none who trust him will be condemned.`, sw: [
    ['pcm','God redeem him servants soul','God redeems the souls of his servants'], ['yo','ẹni tó gbẹ́kẹ̀lé e kò ní ìdálẹ́bi','the one who trusts him has no condemnation'], ['de','niemand von ihnen wird verdammt','none of them will be condemned'], ['he','podeh Adonai nefesh avadav velo yeashmu','the LORD redeems his servants’ souls; they will not be condemned'],
  ] },
];

if (rows.length !== 22) throw new Error(`Psalm 34 draft incomplete: ${rows.length}/22 verses`);
writePsalmsDraft(34, rows, 'saved bible.zip Psalm 34 (22 verses)');
