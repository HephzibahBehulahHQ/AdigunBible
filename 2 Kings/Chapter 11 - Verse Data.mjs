// Original local draft from the owner's saved 2 Kings 11 source.
import revisions from './Chapter 11 - Woven Revision.mjs';
const core = {
  hidden:[
    ['pcm','Jehosheba hide Joash from Athaliah','Jehosheba hid Joash from Athaliah'],
    ['yo','Jèhóṣébà fi Jóaṣì pamọ́ fún Atalíà','Jehosheba hid Joash from Athaliah'],
    ['de','Joscheba versteckte Joasch vor Atalja','Jehosheba hid Joash from Athaliah'],
    ['he','Yehosheva histirah et Yoash mipnei Atalyah','Jehosheba hid Joash from Athaliah'],
  ],
  guard:[
    ['pcm','Jehoiada arrange guard for Joash','Jehoiada arranged guards for Joash'],
    ['yo','Jèhóyádà ṣètò ẹ̀ṣọ́ fún Jóaṣì','Jehoiada arranged a guard for Joash'],
    ['de','Jojada stellte Wachen für Joasch auf','Jehoiada stationed guards for Joash'],
    ['he','Yehoyada hekim shomrim leYoash','Jehoiada set guards for Joash'],
  ],
  coronation:[
    ['pcm','Joash become king for Judah','Joash became king of Judah'],
    ['yo','Jóaṣì di ọba Júdà','Joash became king of Judah'],
    ['de','Joasch wurde König von Juda','Joash became king of Judah'],
    ['he','Yoash hayah melekh al Yehudah','Joash became king over Judah'],
  ],
  removal:[
    ['pcm','Athaliah lose throne for Judah','Athaliah lost Judah’s throne'],
    ['yo','Atalíà pàdánù ìtẹ́ Júdà','Athaliah lost Judah’s throne'],
    ['de','Atalja verlor Judas Königsthron','Athaliah lost Judah’s throne'],
    ['he','Atalyah avdah et kise Yehudah','Athaliah lost Judah’s throne'],
  ],
  covenant:[
    ['pcm','People return to God covenant','the people returned to God’s covenant'],
    ['yo','Àwọn ènìyàn padà sí májẹ̀mú Olúwa','the people returned to the LORD’s covenant'],
    ['de','Das Volk erneuerte Gottes Bund','the people renewed God’s covenant'],
    ['he','haam chidshu et brit Adonai','the people renewed the LORD’s covenant'],
  ],
  reign:[
    ['pcm','Jehoash start rule at seven','Jehoash began to rule at seven'],
    ['yo','Jèhóaṣì bẹ̀rẹ̀ ìjọba ní ọdún méje','Jehoash began ruling at seven years'],
    ['de','Joasch wurde mit sieben Jahren König','Joash became king at seven years'],
    ['he','Yoash ben sheva shanim bemalkho','Joash was seven years old when he became king'],
  ],
};
const extra = {
  1:['fr','elle tua des héritiers royaux','she killed royal heirs'],
  2:['ig','o zoro nwa ahụ na onye na-elekọta ya','she hid the child and his caregiver'],
  3:['ha','an ɓoye shi shekaru shida','he was hidden six years'],
  4:['jam','show dem di king son','show them the king’s son'],
  5:['es','un tercio guarde el palacio','one third should guard the palace'],
  6:['sw','theluthi moja langoni pa Suri','one third at the gate of Sur'],
  7:['fr','gardez la maison du Seigneur','guard the house of the LORD'],
  8:['ig','gbachienụ eze ahụ gburugburu','surround and guard the king'],
  9:['ha','shugabannin sun bi umarni','the captains obeyed the order'],
  10:['jam','David spear an shield deh','David’s spears and shields are there'],
  11:['fr','les gardes entouraient le roi','the guards surrounded the king'],
  12:['ig','ha kpuwere ya okpueze','they crowned him'],
  13:['ha','ta ji hayaniyar mutane','she heard the people’s noise'],
  14:['jam','treason treason she cry out','treason, treason, she cried'],
  15:['fr','ne la tuez pas ici','do not kill her here'],
  16:['ig','e gburu ya n’ụlọ eze','she was killed at the palace'],
  17:['ha','su zama mutanen Ubangiji','they should be the LORD’s people'],
  18:['jam','dem mash up Baal house','they broke down Baal’s house'],
};
const verses = [
  ['When Athaliah learned her son Ahaziah was dead, she moved to wipe out the royal heirs. Seriously, the throne became dangerous for every child in that line.', 'hidden'],
  ['But Jehosheba, daughter of King Joram and sister of Ahaziah, secretly took Ahaziah’s son Joash from among the doomed princes. She hid him and his nurse in a bedroom so Athaliah could not kill him. For real, one child survived her purge.', 'hidden'],
  ['Joash stayed hidden with Jehosheba in the LORD’s house for six years while Athaliah ruled the land. No cap, a secret heir lived beside her reign.', 'hidden'],
  ['In year seven, priest Jehoiada brought the captains of hundreds and guards into the LORD’s house, made them swear a covenant, and showed them the king’s son. Hold up, the secret was shared with the protectors.', 'guard'],
  ['Jehoiada ordered one third of the Sabbath duty force to guard the royal house. For real, the plan assigned exact posts.', 'guard'],
  ['Another third would stand at Sur Gate, and another at the gate behind the guards, protecting the house from attack. No cap, the entrances were covered.', 'guard'],
  ['Two groups coming off Sabbath duty were to guard the LORD’s house around the king. For real, no shift was left idle.', 'guard'],
  ['They were to surround the young king with weapons ready; anyone breaking through the lines would be killed. They must stay with him wherever he went. Seriously, the child needed a wall of protection.', 'guard'],
  ['The captains obeyed Jehoiada, bringing both incoming and outgoing Sabbath guards to him. No cap, the roster assembled as ordered.', 'guard'],
  ['Jehoiada handed the captains King David’s spears and shields kept in the LORD’s temple. Hold up, old royal weapons now guarded the new king.', 'guard'],
  ['Armed guards lined up around the king, from one side of the temple to the other, by the altar and sanctuary. For real, the ring was complete.', 'guard'],
  ['Jehoiada brought out the king’s son, placed the crown on him, gave him the testimony, and anointed him king. The crowd clapped and cried, “Long live the king!” Hold up, Joash stepped into the open.', 'coronation'],
  ['Athaliah heard the guards and people and came into the LORD’s temple to see. For real, the noise drew her straight to the ceremony.', 'coronation'],
  ['She saw the king standing by the pillar with officers, trumpeters, and a cheering crowd. She tore her clothes and shouted, “Treason! Treason!” Seriously, she saw her rule end.', 'coronation'],
  ['Jehoiada ordered the captains to take Athaliah beyond the guard lines and kill anyone following her. He forbade killing her inside the LORD’s house. No cap, the place of execution was specified.', 'removal'],
  ['They seized her, took her by the horses’ entrance to the royal house, and killed her there. Seriously, Athaliah’s reign ended outside the temple.', 'removal'],
  ['Jehoiada made a covenant between the LORD, the king, and the people so they would belong to the LORD; he also made one between king and people. For real, the crown came with commitments.', 'covenant'],
  ['The people broke down Baal’s house, smashed its altars and images, and killed Mattan, Baal’s priest, before the altars. Jehoiada appointed overseers for the LORD’s house. Seriously, worship and rule were reordered by force.', 'covenant'],
  ['Jehoiada led the captains, guards, and people with Joash from the LORD’s house through the guard gate to the palace, where he sat on the royal throne. No cap, the new reign reached its seat.', 'coronation'],
  ['The people rejoiced and the city grew quiet after Athaliah was killed by the royal house. For real, the account closes the upheaval with calm.', 'covenant'],
  ['Jehoash was seven years old when he began to reign. Hold up, the new king was still a child.', 'reign'],
];
const sourceRows = verses.map(([prose, scene], i) => {
  const supplement = extra[i + 1];
  if (!core[scene]) throw new Error(`Verse ${i + 1}: unknown scene`);
  return [`${prose.replace(/’/gu, "'")} {{pcm}}; {{yo}}; {{de}}; {{he}}.${supplement ? ` {{${supplement[0]}}}.` : ''}`,
    ...core[scene], ...(supplement ? [[supplement[0], supplement[1], supplement[2]]] : [])];
});
if (revisions.length !== sourceRows.length) throw new Error('2 Kings 11 revision count mismatch');
export default sourceRows.map((row, index) => [
  revisions[index][0],
  ...revisions[index].slice(1),
  ...row.slice(5),
]);
