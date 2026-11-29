import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, {{pcm}}. When {{de}}, {{yo}}. And {{he}}—hold back that discipline. For real, {{fr}}; {{ha}}.`,
    sw: [
      ['pcm', 'no rebuke me with vex', 'do not rebuke me in anger'],
      ['yo', 'má bá mi wí nínú ìbínú', 'do not rebuke me in anger'],
      ['de', 'dein Zorn brennt so heiß', 'your anger burns so hot'],
      ['he', 'al bachamatkha teyasserēni Adonai', 'do not discipline me in your wrath, LORD'],
      ['fr', 'ne me reprends pas en colère', 'do not rebuke me in anger'],
      ['ha', 'kada ka tsauta mini cikin fushi', 'do not rebuke me in anger'],
    ],
  },
  {
    text: `{{yo}}—{{pcm}}. LORD, {{he}}; {{de}}. For real, I feel this quake down to the bone. {{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'I weak well well', 'I am very weak'],
      ['yo', 'Olúwa ṣàánú mi jọ̀wọ́', 'LORD, have mercy on me, please'],
      ['de', 'meine Knochen zittern heftig', 'my bones tremble violently'],
      ['he', 'refaeni Adonai ki nivhalu atzamai', 'heal me, LORD, for my bones are troubled'],
      ['ig', 'Onyenweanyị nwee ebere n’ebe m nọ', 'LORD, have mercy on me'],
      ['jam', 'Heal mi bones dem a shake', 'heal my bones; they are shaking'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. But you, LORD: {{he}}? {{de}}? For real, {{ha}}.`,
    sw: [
      ['pcm', 'My soul dey shake badly', 'my soul is trembling badly'],
      ['yo', 'Ọkàn mi dàrú gan', 'my soul is greatly troubled'],
      ['de', 'HERR wie lange noch', 'LORD, how much longer'],
      ['he', 'veatah Adonai ad matai', 'and you, LORD, how long'],
      ['ha', 'har yaushe zan jira haka', 'how long must I wait like this'],
    ],
  },
  {
    text: `{{yo}}, LORD—{{pcm}}. LORD, {{de}}, because {{he}}. For real, {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'save my soul abeg', 'save my soul, please'],
      ['yo', 'Padà Olúwa padà wá', 'return, LORD, come back'],
      ['de', 'rette mein Leben jetzt', 'save my life now'],
      ['he', 'lemaan chasdekha hoshieni Adonai', 'for your mercy’s sake save me, LORD'],
      ['fr', 'sauve-moi à cause de ta bonté', 'save me because of your mercy'],
      ['jam', 'Come back LORD save mi soul', 'return, LORD, and save my soul'],
    ],
  },
  {
    text: `When death comes, {{he}}; {{pcm}}? In {{de}}, {{yo}}? For real, {{ig}}—who can still sing thanks there?`,
    sw: [
      ['pcm', 'who go remember you there', 'who will remember you there'],
      ['yo', 'ta ni yóò dúpẹ́ lọwọ rẹ', 'who will give you thanks'],
      ['de', 'dem tiefen Grab unten', 'the deep grave below'],
      ['he', 'ein bamavet zikhrekha Adonai', 'there is no remembrance of you in death, LORD'],
      ['ig', 'N’ili onye ga-ekele gị', 'in the grave who will thank you'],
    ],
  },
  {
    text: `{{pcm}}. Every night, {{he}}; {{yo}}. My bed, {{de}}; {{jam}}. No cap, {{fr}}—this groaning has drained me.`,
    sw: [
      ['pcm', 'I don tire from crying', 'I am worn out from crying'],
      ['yo', 'omijé mi ń rọ̀ sórí ibùsùn', 'my tears are falling on the bed'],
      ['de', 'von Tränen völlig durchnässt', 'completely soaked with tears'],
      ['he', 'ascheh bekhol laylah mitati', 'I flood my bed every night'],
      ['fr', 'mes larmes trempent mon lit', 'my tears soak my bed'],
      ['jam', 'mi couch wet wid tears', 'my couch is wet with tears'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. Its look is {{de}} because {{he}}. For real, {{ig}}; {{es}}—grief has aged my eyes.`,
    sw: [
      ['pcm', 'My eye don weak from sorrow', 'my eye has grown weak from sorrow'],
      ['yo', 'ojú mi rẹ̀ gidigidi', 'my eye is deeply worn out'],
      ['de', 'durch Kummer alt geworden', 'grown old through grief'],
      ['he', 'bekhol tzorerei atkah eini', 'my eye grows old because of all my foes'],
      ['ig', 'Anya m agwụla n’ihi mwute', 'my eyes are worn out with grief'],
      ['es', 'mis ojos se gastan de pena', 'my eyes are worn out from sorrow'],
    ],
  },
  {
    text: `{{yo}}, you workers of evil; {{pcm}}. Why? {{he}}—{{de}}. For real, {{ha}}; {{sw}}.`,
    sw: [
      ['pcm', 'una no fit stay here', 'you cannot stay here'],
      ['yo', 'Ẹ kúrò lọ́dọ̀ mi', 'depart from me'],
      ['de', 'der HERR hört mein Weinen', 'the LORD hears my weeping'],
      ['he', 'ki shama Adonai kol bikhyi', 'for the LORD has heard my weeping'],
      ['ha', 'Ubangiji ya ji sautin kukana', 'the LORD heard the sound of my weeping'],
      ['sw', 'Bwana amesikia kilio changu', 'the LORD has heard my cry'],
    ],
  },
  {
    text: `{{yo}}—{{pcm}}. {{he}}; yes, {{de}}. For real, {{fr}}; {{jam}}. He accepts this prayer.`,
    sw: [
      ['pcm', 'my prayer no waste', 'my prayer is not wasted'],
      ['yo', 'Olúwa ti gbọ́ ẹ̀bẹ̀ mi', 'the LORD has heard my plea'],
      ['de', 'Der HERR nimmt mein Gebet an', 'the LORD accepts my prayer'],
      ['he', 'Shama Adonai techinati Adonai tefilati yikach', 'the LORD has heard my plea; the LORD accepts my prayer'],
      ['fr', 'le Seigneur accueille ma prière', 'the LORD receives my prayer'],
      ['jam', 'Di LORD hear mi prayer', 'the LORD hears my prayer'],
    ],
  },
  {
    text: `{{pcm}}, {{yo}}. Let every enemy {{de}}; {{he}}. For real, {{ig}}; {{ha}}—let the reversal come suddenly.`,
    sw: [
      ['pcm', 'Make dem shame well well', 'let them be greatly ashamed'],
      ['yo', 'kí wọ́n dàrú gan-an', 'let them be deeply troubled'],
      ['de', 'plötzlich tief beschämt zurückweichen', 'retreat suddenly in deep shame'],
      ['he', 'kol oyvai yashuvu yevoshu raga', 'all my enemies turn back suddenly in shame'],
      ['ig', 'Ka ndị iro m laghachi n’ihere', 'let my enemies return in shame'],
      ['ha', 'maƙiyana su koma cikin kunya nan take', 'let my enemies turn back in shame at once'],
    ],
  },
];

writePsalmsDraft(6, rows, 'saved bible.zip Psalm 6 (ten verses)');
