/** Chapitre rédigé : Khaganat ouïghour (744 – 840). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Les successeurs des Turcs',
      body:
        "En 744, les Ouïghours, un peuple turc de Mongolie, s'allient à d'autres tribus et renversent les Göktürks. Leur chef, Kutlug Bilge Köl, prend le titre de khagan. Ils dominent les steppes pendant près d'un siècle.",
      highlight: { value: '744', label: 'fondation du khaganat ouïghour' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’empire ouïghour',
      years: [800],
      caption: 'Vers 800, les Ouïghours contrôlent la Mongolie et une partie des routes de la soie.',
    },
    {
      id: 'tang',
      tier: 1,
      type: 'war',
      nom: 'Intervention ouïghoure contre les rebelles d’An Lushan',
      annee: 757,
      adversaires: ['Rebelles d’An Lushan'],
      allies: ['Ouïghours', 'Dynastie Tang'],
      vainqueur: 'Tang et Ouïghours',
      consequences:
        "Les cavaliers ouïghours aident la dynastie Tang à reprendre ses capitales, Chang'an et Luoyang. En échange, ils obtiennent de la Chine d'énormes quantités de soie.",
    },
    {
      id: 'chevaux',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Des chevaux contre de la soie',
      body:
        "Chaque année, les Ouïghours vendent des milliers de chevaux à la Chine, à un prix très élevé, payé en pièces de soie. Ils revendent cette soie vers l'ouest grâce aux marchands sogdiens.",
    },
    {
      id: 'manicheisme',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Une religion venue de Perse',
      body:
        "En 763, le khagan Bögü adopte le manichéisme, une religion fondée en Perse par Mani, qui voit le monde comme un combat entre la Lumière et les Ténèbres. Il en fait la religion de l'État : c'est le seul cas connu dans l'histoire.",
    },
    {
      id: 'bogu',
      tier: 1,
      type: 'person',
      nom: 'Bögü',
      role: 'Khagan des Ouïghours',
      dates: 'règne 759 – 779',
      description:
        "Il aide les Tang à reprendre Luoyang en 762, puis laisse ses troupes piller la ville. Il ramène en Mongolie des prêtres manichéens. Son ministre Tun Baga Tarkhan, opposé à une invasion de la Chine, le fait tuer en 779.",
    },
    {
      id: 'ville',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Une capitale dans la steppe',
      body:
        "Les Ouïghours bâtissent une vraie ville fortifiée, Ordu-Baliq, sur la rivière Orkhon, avec palais, temples et entrepôts. Un voyageur arabe raconte qu'elle a douze portes de fer et qu'elle est entourée de champs cultivés.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Un siècle d’empire',
      items: [
        { year: 744, label: 'Fondation du khaganat' },
        { year: 757, label: 'Aide aux Tang contre les rebelles' },
        { year: 763, label: 'Adoption du manichéisme' },
        { year: 795, label: 'Nouvelle dynastie Ädiz' },
        { year: 840, label: 'Les Kirghiz détruisent Ordu-Baliq' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'L’exil vers les oasis',
      body:
        "Affaibli par les querelles, une épidémie et des hivers terribles, le khaganat est attaqué en 840 par les Kirghiz, qui détruisent Ordu-Baliq. Les Ouïghours quittent la Mongolie et fondent de nouveaux royaumes dans les oasis du Gansu et du bassin du Tarim.",
    },

    // ── Niveau 2 ──
    {
      id: 'princesses',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Des princesses chinoises',
      body:
        "Pour sceller l'alliance, les empereurs Tang donnent leurs filles en mariage aux khagans : la princesse Ningguo en 758, la princesse Taihe en 821. Capturée par les Kirghiz en 840, Taihe est ensuite ramenée en Chine.",
    },
    {
      id: 'alphabet',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Un alphabet voyageur',
      body:
        "Les Ouïghours adoptent un alphabet tiré de celui des marchands sogdiens. Au XIIIe siècle, les Mongols le reprennent pour écrire leur langue : l'écriture mongole traditionnelle en descend encore.",
    },
    {
      id: 'inscription',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Une stèle en trois langues',
      body:
        "À Karabalgasun, l'ancienne Ordu-Baliq, une stèle célèbre les khagans et leur conversion au manichéisme en trois langues : vieux turc, sogdien et chinois.",
    },
    {
      id: 'kirghiz',
      tier: 2,
      type: 'war',
      nom: 'Destruction du khaganat ouïghour',
      annee: 840,
      adversaires: ['Kirghiz du Ienisseï'],
      allies: ['Ouïghours'],
      vainqueur: 'Kirghiz',
      consequences: "Ordu-Baliq est détruite et le khagan tué. Les Ouïghours se dispersent vers le sud et l'ouest.",
    },
    {
      id: 'aujourdhui',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Les Ouïghours d’aujourd’hui',
      body:
        "Le peuple ouïghour actuel, qui vit surtout au Xinjiang, dans l'ouest de la Chine, se rattache à ces Ouïghours partis de Mongolie au IXe siècle. Ils sont aujourd'hui en grande majorité musulmans.",
    },
  ],

  quiz: [
    { id: 'avant', carte: 'fondation', type: 'mcq', prompt: 'Quel empire les Ouïghours renversent-ils en 744 ?', options: ['L’empire des Göktürks', 'L’empire des Xiongnu', 'L’empire des Avars', 'L’empire des Huns'], answer: 0 },
    { id: 'pays', carte: 'aujourdhui', type: 'mcq', prompt: 'Dans quel pays actuel se trouve le cœur du khaganat ouïghour ?', options: ['La Mongolie', 'La Corée', 'Le Kazakhstan', 'L’Ouzbékistan'], answer: 0 },
    { id: 'tang', carte: 'tang', type: 'mcq', prompt: 'Quelle dynastie chinoise les Ouïghours aident-ils contre la révolte d’An Lushan ?', options: ['Les Tang', 'Les Song', 'Les Han', 'Les Ming'], answer: 0 },
    { id: 'echange', carte: 'chevaux', type: 'mcq', prompt: 'Qu’échangent les Ouïghours contre la soie chinoise ?', options: ['Des chevaux', 'Des épices', 'De l’ivoire', 'Du bois de santal'], answer: 0 },
    { id: 'religion', carte: 'manicheisme', type: 'mcq', prompt: 'Quelle religion devient celle de l’État ouïghour en 763 ?', options: ['Le manichéisme', 'Le bouddhisme', 'L’islam', 'Le zoroastrisme'], answer: 0 },
    { id: 'mani', carte: 'manicheisme', type: 'mcq', prompt: 'Où est née la religion que les Ouïghours adoptent en 763 ?', options: ['En Perse', 'En Inde', 'En Chine', 'En Grèce'], answer: 0 },
    { id: 'unique', carte: 'manicheisme', type: 'tf', prompt: 'La religion d’État des Ouïghours est aussi celle de plusieurs empires voisins.', answer: false, explanation: 'C’est le seul État connu à l’avoir choisie comme religion officielle.' },
    { id: 'bogu', carte: 'manicheisme', type: 'mcq', prompt: 'Quel khagan donne une nouvelle religion à l’État ouïghour ?', options: ['Bögü', 'Bumin', 'Batu', 'Kubilaï'], answer: 0 },
    { id: 'capitale', carte: 'ville', type: 'mcq', prompt: 'Comment s’appelle la capitale des Ouïghours ?', options: ['Ordu-Baliq', 'Karakorum', 'Khanbaliq', 'Samarcande'], answer: 0 },
    { id: 'portes', carte: 'ville', type: 'mcq', prompt: 'Selon un voyageur arabe, combien de portes de fer compte la capitale des Ouïghours ?', options: ['Douze', 'Sept', 'Trois', 'Quarante'], answer: 0 },
    { id: 'kirghiz', carte: 'fin', type: 'mcq', prompt: 'Quel peuple détruit le khaganat ouïghour en 840 ?', options: ['Les Kirghiz', 'Les Chinois', 'Les Arabes', 'Les Tibétains'], answer: 0 },
    { id: 'affaiblissement', carte: 'fin', type: 'mcq', prompt: 'Qu’est-ce qui affaiblit le khaganat ouïghour avant l’attaque de 840 ?', options: ['Une épidémie et de rudes hivers', 'Des inondations et des incendies', 'Une invasion de l’armée chinoise', 'Une grande révolte de ses marchands'], answer: 0, explanation: 'Des querelles entre chefs aggravent encore la situation.' },
    { id: 'exil', carte: 'fin', type: 'mcq', prompt: 'Où les Ouïghours se réfugient-ils après 840 ?', options: ['Dans les oasis du Tarim', 'Dans les vallées du Gange', 'Sur les rives de la Volga', 'Dans les plaines de Hongrie'], answer: 0 },
    { id: 'alphabet', carte: 'alphabet', type: 'mcq', prompt: 'Quel peuple reprend l’alphabet ouïghour au XIIIe siècle ?', options: ['Les Mongols', 'Les Coréens', 'Les Japonais', 'Les Arabes'], answer: 0 },
    { id: 'princesse', carte: 'princesses', type: 'tf', prompt: 'Des princesses chinoises épousent des khagans ouïghours.', answer: true, explanation: 'Ningguo en 758 et Taihe en 821, par exemple.' },
    { id: 'xinjiang', carte: 'aujourdhui', type: 'mcq', prompt: 'Où vivent surtout les Ouïghours aujourd’hui ?', options: ['Au Xinjiang, en Chine', 'En Sibérie, en Russie', 'En Anatolie, en Turquie', 'Au Khorassan, en Iran'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'tang', 'kirghiz'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire des Ouïghours.', items: ['Fondation du khaganat', 'Aide à la Chine contre des rebelles', 'Adoption d’une religion d’État', 'Destruction de la capitale'] },
  ],

  recap: [
    '744 : les Ouïghours remplacent les Göktürks en Mongolie',
    'Alliés indispensables des Tang : chevaux contre soie',
    '763 : le manichéisme, religion d’État (cas unique)',
    '840 : les Kirghiz détruisent Ordu-Baliq ; exil vers les oasis',
  ],
}
