import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `{{pcm}}—{{he}}, {{yo}}. No cap, every wonder gets a voice: {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'I go praise God full chest', 'I will praise God wholeheartedly'],
      ['yo', 'pẹ̀lú gbogbo ọkàn mi', 'with all of my heart'],
      ['de', 'Ich erzähle alle deine wunderbaren Taten', 'I tell of all your marvelous deeds'],
      ['he', 'odeh Adonai bekhol libi', 'I thank the LORD with my whole heart'],
      ['fr', 'je raconte toutes tes merveilles', 'I tell of all your wonders'],
    ],
  },
  {
    text: `God, {{pcm}}—{{he}}. My joy is loud: {{yo}}, {{de}}. No cap, {{ig}}—Most High, this song is yours.`,
    sw: [
      ['pcm', 'I dey glad for you', 'I am glad in you'],
      ['yo', 'mo sì kọrin sí orúkọ rẹ', 'and I sing to your name'],
      ['de', 'mein Jubel wird zum Lied', 'my rejoicing becomes a song'],
      ['he', 'esmechah veeeltzah vakh Elyon', 'I rejoice and exult in you, Most High'],
      ['ig', 'Ana m aṅụrị ọṅụ n’ime gị', 'I rejoice in you'],
    ],
  },
  {
    text: `When {{pcm}}, {{he}}. {{yo}}—{{de}}. For real, {{ha}}; they cannot stand before you.`,
    sw: [
      ['pcm', 'my enemies turn back sharp', 'my enemies turn back abruptly'],
      ['yo', 'àwọn ọ̀tá mi ṣubú níwájú rẹ', 'my enemies fall before you'],
      ['de', 'vor deinem Angesicht vergehen sie', 'before your presence they perish'],
      ['he', 'yikashelu veyovedu mipanekha Adonai', 'they stumble and perish before you, LORD'],
      ['ha', 'maƙiyana sun faɗi a gabanka', 'my enemies fall before you'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. On your throne, {{de}}; {{yo}}. No cap, {{jam}}—you upheld my right.`,
    sw: [
      ['pcm', 'God hold my case tight', 'God upheld my case firmly'],
      ['yo', 'o dá ẹjọ́ mi ní òdodo', 'you judged my case with righteousness'],
      ['de', 'du richtest gerecht und klar', 'you judge justly and clearly'],
      ['he', 'yashavta lekise shofet tzedek', 'you sat on the throne as a righteous judge'],
      ['jam', 'Yuh judge mi case fair', 'you judged my case fairly'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. {{he}}; {{de}}. For real, {{es}}—their name stays erased.`,
    sw: [
      ['pcm', 'God don rebuke di nations', 'God has rebuked the nations'],
      ['yo', 'o pa àwọn ènìyàn búburú run', 'you destroyed the wicked people'],
      ['de', 'ihr Name ist ausgelöscht', 'their name is erased'],
      ['he', 'shemam machita leolam vaed', 'you erased their name forever and ever'],
      ['es', 'borraste su nombre para siempre', 'you erased their name forever'],
    ],
  },
  {
    text: `Enemy, {{pcm}}—{{he}}. Those cities, {{yo}}—{{de}}. No cap, {{fr}}—even their memory is gone.`,
    sw: [
      ['pcm', 'your destruction don finish forever', 'your devastation has ended forever'],
      ['yo', 'ìlú tí o ti parun', 'the cities you destroyed'],
      ['de', 'von deinen Städten bleibt nichts', 'nothing remains of your cities'],
      ['he', 'haoyev tamu choravot lanetzach', 'enemy, devastation has ended forever'],
      ['fr', 'leur souvenir a disparu avec elles', 'their memory vanished with them'],
    ],
  },
  {
    text: `But {{pcm}}—{{yo}}. {{he}}; {{de}}. For real, {{ig}}—the LORD's throne is ready for judgment.`,
    sw: [
      ['pcm', 'God throne no dey expire', 'God’s throne does not expire'],
      ['yo', 'ìtẹ́ Olúwa dúró títí láé', 'the LORD’s throne stands forever'],
      ['de', 'zum Gericht steht er bereit', 'for judgment he stands ready'],
      ['he', 'konen lamishpat kiso Adonai', 'the LORD established his throne for judgment'],
      ['ig', 'Ocheeze Onyenweanyị dịruo mgbe ebighị ebi', 'the LORD’s throne remains forever'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. {{yo}}; {{de}}. No cap, {{ha}}—every people receives justice.`,
    sw: [
      ['pcm', 'God go judge whole world', 'God will judge the whole world'],
      ['yo', 'pẹ̀lú òdodo ni yóò ṣe é', 'he will do it with righteousness'],
      ['de', 'die Völker erhalten gerechtes Urteil', 'the peoples receive a fair judgment'],
      ['he', 'vehu yishpot tevel betzedek', 'he judges the world with righteousness'],
      ['ha', 'zai yi wa duniya hukunci da adalci', 'he will judge the world with justice'],
    ],
  },
  {
    text: `For {{yo}}, {{pcm}}. When trouble closes in, {{de}}—{{he}}. For real, {{jam}}.`,
    sw: [
      ['pcm', 'God na shelter wey strong', 'God is a strong shelter'],
      ['yo', 'àwọn tí a ń ni lára', 'the oppressed people'],
      ['de', 'Zuflucht in Zeiten der Not', 'refuge in times of trouble'],
      ['he', 'misgav ladakh misgav leittot batzarah', 'a stronghold for the oppressed, a stronghold in troubled times'],
      ['jam', 'Di LORD shelter people in trouble', 'the LORD shelters people in trouble'],
    ],
  },
  {
    text: `For {{yo}}, {{he}}. {{pcm}}, and {{de}}. No cap, LORD, you have never abandoned your seekers—{{ig}}.`,
    sw: [
      ['pcm', 'dem dey seek you still', 'they still seek you'],
      ['yo', 'àwọn tó mọ orúkọ rẹ', 'those who know your name'],
      ['de', 'du verlässt Suchende niemals', 'you never abandon seekers'],
      ['he', 'veyivtechu vekha yodeei shemekha', 'those who know your name trust you'],
      ['ig', 'Ị naghị ahapụ ndị na-achọ gị', 'you do not abandon those seeking you'],
    ],
  },
  {
    text: `{{yo}}—{{he}}. {{pcm}}; {{de}}. For real, {{fr}}—let every people hear what God has done.`,
    sw: [
      ['pcm', 'tell everybody wetin e do', 'tell everybody what he has done'],
      ['yo', 'Ẹ kọrin sí Olúwa ní Síónì', 'sing to the LORD in Zion'],
      ['de', 'erzählt seine Werke allen Völkern', 'tell his works to all peoples'],
      ['he', 'zameru laAdonai yoshev Tziyon', 'sing to the LORD dwelling in Zion'],
      ['fr', 'annoncez ses œuvres parmi les peuples', 'announce his works among the peoples'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, {{ig}}—the humble cry reaches him.`,
    sw: [
      ['pcm', 'God no forget innocent blood', 'God does not forget innocent blood'],
      ['yo', 'Olúwa kò gbàgbé igbe àwọn onírẹ̀lẹ̀', 'the LORD does not forget the humble cry'],
      ['de', 'er fordert Blut zur Rechenschaft', 'he calls bloodshed to account'],
      ['he', 'ki doresh damim otam zakhar', 'he investigates bloodshed and remembers them'],
      ['ig', 'Chineke anaghị echefu mkpu ndị dị umeala', 'God does not forget the cry of the humble'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. {{yo}}, {{de}}. For real, {{ha}}—see the hurt my haters bring.`,
    sw: [
      ['pcm', 'God pity me abeg', 'God, have mercy on me, please'],
      ['yo', 'gbé mi kúrò ní ikú', 'lift me away from death'],
      ['de', 'von den Toren des Todes', 'from the gates of death'],
      ['he', 'reeh onyi misonai Adonai', 'see my affliction from my haters, LORD'],
      ['ha', 'Ubangiji ka ji tausayina ka ɗaga ni', 'LORD, have mercy and lift me'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}, {{yo}}. {{de}}. For real, {{jam}}—your rescue turns the lament into praise.`,
    sw: [
      ['pcm', 'I go tell all your praise', 'I will tell all your praise'],
      ['yo', 'ní ẹnu ọ̀nà Síónì', 'at the gates of Zion'],
      ['de', 'Ich freue mich über deine Rettung', 'I rejoice over your salvation'],
      ['he', 'asapperah kol tehilotekha beshaarei vat Tziyon', 'I will tell all your praise at the gates of daughter Zion'],
      ['jam', 'Mi rejoice inna yuh salvation', 'I rejoice in your salvation'],
    ],
  },
  {
    text: `No cap, {{he}}—{{pcm}}. Then {{yo}}; {{de}}. Their hidden trap folds back on them.`,
    sw: [
      ['pcm', 'dem fall for pit wey dem dig', 'they fall into the pit they dug'],
      ['yo', 'ẹsẹ̀ wọn wọ inú ẹ̀gẹ́', 'their feet enter the trap'],
      ['de', 'ihr eigenes Netz fängt sie', 'their own net catches them'],
      ['he', 'taveu goyim beshachat asu', 'the nations sink in the pit they made'],
    ],
  },
  {
    text: `{{he}}—the LORD makes himself known by justice. {{pcm}}, {{yo}}; {{de}}. For real, {{fr}}. Higgaion. Selah.`,
    sw: [
      ['pcm', 'wicked catch for own handwork', 'the wicked are caught by their own work'],
      ['yo', 'Ẹlẹ́ṣẹ̀ wọ inú ẹ̀gẹ́ ọwọ́ rẹ̀', 'the wicked enter the trap of their own hands'],
      ['de', 'sein eigenes Werk fängt ihn', 'his own work catches him'],
      ['he', 'noda Adonai mishpat asah', 'the LORD is known by the judgment he made'],
      ['fr', 'le méchant tombe dans son propre piège', 'the wicked fall into their own trap'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. And {{yo}}—{{de}}. This warning is grave, for real—{{ig}}.`,
    sw: [
      ['pcm', 'wicked dem turn back to grave', 'the wicked turn back to the grave'],
      ['yo', 'àwọn tó gbàgbé Ọlọ́run', 'those who forgot God'],
      ['de', 'alle Völker ohne Gottesgedenken', 'all nations without remembrance of God'],
      ['he', 'yashuvu reshaim lisholah Adonai', 'the wicked return to Sheol, LORD'],
      ['ig', 'Ndị ajọ omume na-echefu Chineke', 'the wicked forget God'],
    ],
  },
  {
    text: `But {{pcm}}—{{he}}. {{yo}}; {{de}}. For real, {{ha}}—their hope has not vanished.`,
    sw: [
      ['pcm', 'poor people no go stay forgotten', 'the poor will not remain forgotten'],
      ['yo', 'ìrètí aláìní kò ní ṣègbé', 'the needy person’s hope will not perish'],
      ['de', 'Hoffnung der Armen bleibt bestehen', 'the hope of the poor remains'],
      ['he', 'ki lo lanetzach yishakhach evyon', 'the needy will not be forgotten forever'],
      ['ha', 'ba za a manta da matalauta har abada ba', 'the poor will not be forgotten forever'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. Please act, for real—{{jam}}.`,
    sw: [
      ['pcm', 'make human no get upper hand', 'do not let humans gain the upper hand'],
      ['yo', 'dá àwọn orílẹ̀ èdè lẹ́jọ́', 'judge the nations'],
      ['de', 'vor deinem Angesicht geschieht Gericht', 'before your face judgment takes place'],
      ['he', 'kumah Adonai al yaoz enosh', 'rise, LORD; do not let humans prevail'],
      ['jam', 'LORD rise judge di nations', 'LORD, rise and judge the nations'],
    ],
  },
  {
    text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. For real, {{sw}}—they must know their limits. Selah.`,
    sw: [
      ['pcm', 'make dem fear you God', 'make them fear you, God'],
      ['yo', 'orílẹ̀ èdè mọ̀ pé ènìyàn ni wọ́n', 'nations know they are human'],
      ['de', 'sie sind nur Menschen', 'they are only humans'],
      ['he', 'shitah Adonai morah lahem', 'LORD, put fear upon them'],
      ['sw', 'mataifa wajue kuwa wao ni wanadamu', 'let the nations know they are human'],
    ],
  },
];

writePsalmsDraft(9, rows, 'saved bible.zip Psalm 9 (twenty verses)');
