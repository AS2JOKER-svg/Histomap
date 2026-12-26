/** Chapitre rédigé : Empire turc des Göktürks (552 – 744). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Les premiers « Turcs »',
      body:
        "En 552, Bumin, chef du clan Ashina, se révolte contre ses maîtres, les Ruanruan, et prend le titre de khagan. Son peuple se nomme « Türk » : c'est le premier empire à porter ce nom. On l'appelle aussi empire des Göktürks, les « Turcs célestes ».",
      highlight: { value: '552', label: 'Bumin devient khagan' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Un empire immense',
      years: [600, 700],
      caption: 'Vers 600, l’empire est déjà divisé en deux : les Turcs de l’Est en Mongolie, ceux de l’Ouest en Asie centrale.',
    },
    {
      id: 'soie',
      tier: 1,
      type: 'text',
      kicker: 'Commerce',
      title: 'Les maîtres de la soie',
      body:
        "Les Turcs reçoivent de grandes quantités de soie de la Chine et veulent la revendre vers l'ouest. Comme la Perse refuse, ils envoient en 568 une ambassade, menée par le marchand sogdien Maniakh, jusqu'à Constantinople pour s'allier avec Byzance.",
    },
    {
      id: 'tengri',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le Ciel donne le pouvoir',
      body:
        "Les Turcs honorent Tengri, le Ciel, qui accorde le pouvoir au khagan, ainsi que la déesse Umay, protectrice des femmes et des enfants. Certains khagans soutiennent aussi le bouddhisme.",
    },
    {
      id: 'tang',
      tier: 1,
      type: 'war',
      nom: 'Campagne des Tang contre les Turcs de l’Est',
      annee: 629,
      adversaires: ['Dynastie Tang (Taizong)'],
      allies: ['Turcs de l’Est (khagan Illig)'],
      vainqueur: 'Dynastie Tang',
      consequences:
        "Le général chinois Li Jing surprend le camp du khagan Illig, capturé en 630. Pendant plus de cinquante ans, les Turcs de l'Est vivent sous la domination de la Chine.",
    },
    {
      id: 'renaissance',
      tier: 1,
      type: 'steps',
      kicker: 'Pouvoir',
      title: 'La renaissance turque',
      items: [
        { year: 682, label: 'Ilterish se révolte contre les Tang' },
        { year: 691, label: 'Qapaghan étend l’empire' },
        { year: 716, label: 'Bilge Khagan, conseillé par Tonyukuk' },
      ],
    },
    {
      id: 'orkhon',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Les inscriptions de l’Orkhon',
      body:
        "En 732 et 735, de grandes stèles sont élevées en Mongolie pour le prince Kül Tegin et pour Bilge Khagan. Écrites en alphabet runique, elles racontent l'histoire des Turcs : ce sont les plus anciens textes longs connus en langue turque.",
      highlight: { value: '1893', label: 'déchiffrement par Vilhelm Thomsen' },
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Deux siècles d’empire',
      items: [
        { year: 552, label: 'Fondation par Bumin' },
        { year: 568, label: 'Ambassade turque à Constantinople' },
        { year: 630, label: 'Les Turcs de l’Est soumis par les Tang' },
        { year: 682, label: 'Second khaganat' },
        { year: 732, label: 'Stèle de Kül Tegin' },
        { year: 744, label: 'Victoire des Ouïghours' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Remplacés par les Ouïghours',
      body:
        "Après la mort de Bilge Khagan en 734, l'empire est déchiré par les querelles. En 744, une coalition menée par les Ouïghours renverse le dernier khagan. Mais le nom « turc » survit : il désigne aujourd'hui une grande famille de peuples et de langues.",
    },

    // ── Niveau 2 ──
    {
      id: 'tonyukuk',
      tier: 2,
      type: 'person',
      nom: 'Tonyukuk',
      role: 'Conseiller des khagans',
      dates: 'VIIe – VIIIe siècles',
      description:
        "Élevé en Chine, il conseille trois khagans. Il dissuade Bilge Khagan de bâtir des villes et des temples, pour que les Turcs restent mobiles et libres. Il fait graver le récit de sa vie sur deux stèles.",
    },
    {
      id: 'avertissement',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Méfiez-vous de la soie !',
      body:
        "Sur les stèles de l'Orkhon, le khagan met son peuple en garde : les paroles douces et les belles soieries de la Chine ont déjà attiré des Turcs, qui ont perdu leur liberté. Il les invite à rester dans leur forêt sacrée d'Ötüken.",
    },
    {
      id: 'byzance',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Un Byzantin chez le khagan',
      body:
        "En 569, l'ambassadeur byzantin Zémarque se rend chez le khagan Istämi, dans les montagnes d'Asie centrale. Il raconte qu'il a dû passer entre deux feux pour être purifié avant d'être reçu sous une tente ornée de soie.",
    },
    {
      id: 'perse',
      tier: 2,
      type: 'war',
      nom: 'Première guerre perso-turque',
      annee: 588,
      adversaires: ['Empire sassanide (Bahram Chobin)'],
      allies: ['Turcs de l’Ouest'],
      vainqueur: 'Empire sassanide',
      consequences: "Le général perse Bahram Chobin bat une grande armée turque près d'Hérat, dans l'actuel Afghanistan.",
    },
    {
      id: 'fer',
      tier: 2,
      type: 'text',
      kicker: 'Origines',
      title: 'Des forgerons de l’Altaï',
      body:
        "Selon les historiens chinois, avant de fonder leur empire, les Ashina travaillaient le fer pour les Ruanruan dans les monts Altaï. Le fer leur donne des armes et des armures de qualité.",
    },
  ],

  quiz: [
    { id: 'nom', carte: 'fondation', type: 'mcq', prompt: 'Que signifie « Göktürk » ?', options: ['Turcs célestes', 'Turcs des steppes', 'Turcs du désert', 'Turcs des forêts'], answer: 0 },
    { id: 'fondateur', carte: 'fondation', type: 'mcq', prompt: 'Qui fonde l’empire des Göktürks en 552 ?', options: ['Bumin', 'Modu', 'Attila', 'Gengis Khan'], answer: 0 },
    { id: 'titre', carte: 'fondation', type: 'mcq', prompt: 'Quel titre porte le souverain des Göktürks ?', options: ['Khagan', 'Sultan', 'Calife', 'Basileus'], answer: 0 },
    { id: 'pays', carte: 'carte', type: 'mcq', prompt: 'Dans quel pays actuel se trouve le cœur de l’empire turc ?', options: ['La Mongolie', 'La Turquie', 'L’Iran', 'L’Arménie'], answer: 0 },
    { id: 'dieu', carte: 'tengri', type: 'mcq', prompt: 'Selon les Turcs, quel dieu accorde le pouvoir à leur souverain ?', options: ['Tengri', 'Mithra', 'Indra', 'Ahura Mazda'], answer: 0 },
    { id: 'soie', carte: 'soie', type: 'mcq', prompt: 'Quelle marchandise venue de Chine les Turcs veulent-ils vendre vers l’ouest ?', options: ['La soie', 'Le thé', 'Le papier', 'La porcelaine'], answer: 0 },
    { id: 'ambassade', carte: 'soie', type: 'mcq', prompt: 'À quel État les Turcs envoient-ils une ambassade en 568 pour s’allier avec lui ?', options: ['L’Empire byzantin', 'L’Empire gupta', 'Le royaume des Francs', 'Le royaume d’Aksoum'], answer: 0 },
    { id: 'pourquoi-allie', carte: 'soie', type: 'mcq', prompt: 'Pourquoi les Turcs cherchent-ils un allié à l’ouest en 568 ?', options: ['La Perse refuse leur commerce', 'La Chine a envahi leurs terres', 'Ils manquent de chevaux de guerre', 'Une famine tue leurs troupeaux'], answer: 0 },
    { id: 'sogdiens', carte: 'soie', type: 'mcq', prompt: 'Quels marchands servent d’ambassadeurs aux Turcs ?', options: ['Les Sogdiens', 'Les Persans', 'Les Syriens', 'Les Arabes'], answer: 0, explanation: 'L’un d’eux, Maniakh, mène l’ambassade de 568.' },
    { id: 'tang', carte: 'tang', type: 'mcq', prompt: 'Quelle dynastie chinoise soumet une partie des Turcs en 630 ?', options: ['Les Tang', 'Les Han', 'Les Ming', 'Les Song'], answer: 0 },
    { id: 'second', carte: 'chronologie', type: 'tf', prompt: 'Après la domination chinoise, un second empire turc renaît en 682.', answer: true },
    { id: 'orkhon', carte: 'orkhon', type: 'mcq', prompt: 'Que sont les inscriptions de l’Orkhon ?', options: ['De très anciens textes turcs', 'Des prières bouddhistes', 'Des lois de l’empire chinois', 'Des récits de marchands'], answer: 0, explanation: 'Elles racontent l’histoire du peuple turc.' },
    { id: 'alphabet', carte: 'orkhon', type: 'mcq', prompt: 'Quel alphabet les Turcs utilisent-ils sur les stèles de l’Orkhon ?', options: ['L’alphabet runique', 'L’alphabet arabe', 'L’alphabet grec', 'L’alphabet cyrillique'], answer: 0 },
    { id: 'tonyukuk', carte: 'tonyukuk', type: 'mcq', prompt: 'Que conseille Tonyukuk à son souverain ?', options: ['De ne pas bâtir de villes', 'De se soumettre à la Chine', 'De cultiver la steppe', 'D’envahir la Perse'], answer: 0, explanation: 'Les Turcs restent ainsi mobiles et libres.' },
    { id: 'fin', carte: 'fin', type: 'mcq', prompt: 'Quel peuple renverse les Göktürks en 744 ?', options: ['Les Ouïghours', 'Les Tibétains', 'Les Mongols', 'Les Khitans'], answer: 0 },
    { id: 'division', carte: 'carte', type: 'tf', prompt: 'L’empire turc est resté uni pendant toute son histoire.', answer: false, explanation: 'Vers 600, il est déjà partagé entre Turcs de l’Est et Turcs de l’Ouest.' },
    { id: 'ordre', carte: ['fondation', 'soie', 'chronologie', 'orkhon'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire des Göktürks.', items: ['Révolte contre les Ruanruan', 'Ambassade de Maniakh', 'Défaite face à la Chine', 'Stèle en l’honneur de Kül Tegin'] },
  ],

  recap: [
    '552 : Bumin fonde le premier empire « turc »',
    'Les Turcs contrôlent le commerce de la soie et s’allient à Byzance',
    'Soumis aux Tang (630-682), ils fondent un second khaganat',
    'Inscriptions de l’Orkhon (732-735) : premiers textes turcs ; chute en 744',
  ],
}
