/** Chapitre rédigé : Royaume de Gojoseon (Corée ancienne, jusqu'en 108 av. J.-C.). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'dangun',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le mythe de Dangun',
      body:
        "Selon la légende, Hwanung, fils du dieu du Ciel, descend sur une montagne. Une ourse et un tigre veulent devenir humains : il leur ordonne de rester dans une grotte en ne mangeant que de l'armoise et de l'ail. Le tigre abandonne, l'ourse devient une femme. Leur fils, Dangun, fonde le royaume de Joseon.",
      highlight: { value: '2333 av. J.-C.', label: 'date traditionnelle (légendaire) de la fondation' },
    },
    {
      id: 'mythe-histoire',
      tier: 1,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Mythe ou histoire ?',
      body:
        "Le plus ancien livre conservé qui raconte le mythe de Dangun, le Samguk yusa du moine Iryeon, date d'environ 1281 apr. J.-C. : plus de 3 500 ans après la fondation qu'il raconte. Un autre livre, le Jewang ungi, rapporte aussi ce mythe en 1287. Les historiens y voient un récit fondateur, pas un fait prouvé. En Corée du Sud, le 3 octobre reste la « fête de la fondation de la nation ».",
    },
    {
      id: 'attestation',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Un royaume attesté par les textes chinois',
      body:
        "Le Gojoseon (« l'ancien Joseon ») apparaît dans les textes chinois au cours du Ier millénaire av. J.-C. Vers le IVe siècle av. J.-C., ses chefs prennent le titre de roi. Le royaume s'étend sur le nord de la péninsule coréenne et sur une partie de la Mandchourie, mais ses frontières exactes sont discutées.",
      highlight: { value: '≈ IVe siècle av. J.-C.', label: 'les souverains de Joseon se disent rois' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Entre la Mandchourie et la péninsule',
      years: [-400],
      caption: "Repère le royaume au nord de la péninsule coréenne, voisin des royaumes chinois comme celui de Yan.",
    },
    {
      id: 'dolmens',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Découvertes',
      value: '≈ 40 %',
      label: 'des dolmens du monde se trouvent en Corée',
      caption: "Ces tombes de grandes pierres datent de l'âge du bronze. Elles sont présentes dans toute la péninsule, au-delà du seul Gojoseon. Les sites de Gochang, Hwasun et Ganghwa sont inscrits à l'UNESCO depuis 2000.",
    },
    {
      id: 'poignard',
      tier: 1,
      type: 'text',
      kicker: 'Culture',
      title: 'Le poignard en forme de luth',
      body:
        "Les archéologues associent souvent au Gojoseon un poignard en bronze à lame arrondie, en forme de luth (ou de mandoline). On le retrouve en Mandchourie et en Corée, dans des tombes de chefs : c'était sans doute un signe de prestige.",
    },
    {
      id: 'lois',
      tier: 1,
      type: 'text',
      kicker: 'Droits',
      title: 'Les « Huit lois »',
      body:
        "Une chronique chinoise rapporte que le Gojoseon avait huit lois ; trois seulement nous sont parvenues. Celui qui tue est mis à mort, celui qui blesse paie en grain, et le voleur devient l'esclave de sa victime, sauf s'il paie une forte amende.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Fluctuations',
      title: 'Du mythe à la conquête',
      items: [
        { year: -2333, label: 'Fondation par Dangun selon la légende' },
        { year: -300, label: 'Guerre contre le royaume chinois de Yan (vers)' },
        { year: -194, label: 'Wiman prend le pouvoir (vers)' },
        { year: -109, label: "L'empereur Han Wudi attaque le Gojoseon" },
        { year: -108, label: 'Chute de la capitale Wanggeom' },
      ],
    },
    {
      id: 'guerre-han',
      tier: 1,
      type: 'war',
      nom: 'Guerre Han-Gojoseon',
      annee: -109,
      adversaires: ['Dynastie Han (empereur Wudi)'],
      allies: ['Royaume de Gojoseon (roi Ugeo)'],
      vainqueur: 'Dynastie Han',
      consequences: "Attaquée par terre et par mer, la capitale résiste près d'un an. En 108 av. J.-C., le roi Ugeo est assassiné par ses propres ministres et la ville tombe. Les Han créent quatre commanderies dans le nord de la péninsule.",
    },

    // ── Niveau 2 ──
    {
      id: 'wiman',
      tier: 2,
      type: 'person',
      nom: 'Wiman',
      role: 'Roi du Gojoseon',
      dates: 'prend le pouvoir vers 194 av. J.-C.',
      description: "Venu du royaume chinois de Yan avec un millier de partisans, il est accueilli par le roi Jun, qui lui confie la garde de la frontière. Il le renverse ensuite et prend le trône. Ses successeurs profitent du commerce entre la Chine et le sud de la péninsule.",
    },
    {
      id: 'ugeo',
      tier: 2,
      type: 'person',
      nom: 'Ugeo',
      role: 'Dernier roi du Gojoseon',
      dates: 'mort en 108 av. J.-C.',
      description: "Petit-fils de Wiman, il empêche les petits États du sud de la péninsule de commercer directement avec la Chine. Cette politique, et la mort d'un envoyé chinois, servent de prétexte à l'invasion des Han.",
    },
    {
      id: 'gija',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: 'La légende de Gija',
      body:
        "D'anciens textes chinois racontent qu'un noble chinois, Gija (Jizi), serait venu régner sur Joseon vers 1100 av. J.-C. La plupart des historiens actuels doutent de ce récit, qui n'est confirmé par aucune découverte archéologique.",
    },
    {
      id: 'lelang',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Après la conquête',
      body:
        "La commanderie chinoise de Lelang (Nangnang), près de l'actuelle Pyongyang, dure jusqu'en 313 apr. J.-C., quand le royaume coréen de Koguryo s'en empare. L'emplacement exact de la capitale du Gojoseon fait encore débat : Pyongyang ou la région du Liaoning.",
    },
  ],

  quiz: [
    { id: 'dangun', carte: 'chronologie', type: 'mcq', prompt: 'Qui est le fondateur légendaire du royaume de Gojoseon ?', options: ['Dangun', 'Jumong', 'Iryeon', 'Hwanung'], answer: 0 },
    { id: 'ourse', carte: 'dangun', type: 'mcq', prompt: 'Dans le mythe de la fondation, quel animal devient une femme ?', options: ['Une ourse', 'Une tigresse', 'Une louve', 'Une renarde'], answer: 0 },
    { id: 'aliments', carte: 'dangun', type: 'mcq', prompt: 'Dans le mythe, que doivent manger les deux animaux enfermés dans la grotte ?', options: ['De l’armoise et de l’ail', 'Du millet et du poisson', 'Du miel et des châtaignes', 'Des glands et des racines'], answer: 0 },
    { id: 'date-mythe', carte: 'dangun', type: 'mcq', prompt: 'À quelle date la tradition place-t-elle la fondation du Gojoseon ?', options: ['2333 av. J.-C.', '2737 av. J.-C.', '1766 av. J.-C.', '1333 av. J.-C.'], answer: 0 },
    { id: 'preuve', carte: 'mythe-histoire', type: 'tf', prompt: 'Le récit de la fondation du royaume a été écrit plus de 3 000 ans après la date qu’il donne.', answer: true },
    { id: 'samguk', carte: 'mythe-histoire', type: 'mcq', prompt: 'Quel livre raconte le mythe de la fondation du Gojoseon ?', options: ['Le Samguk yusa', 'Le Nihon shoki', 'Le Livre des Han', 'Le Dit du Genji'], answer: 0 },
    { id: 'fete', carte: 'mythe-histoire', type: 'mcq', prompt: 'Quel jour a lieu la « fête de la fondation de la nation » en Corée du Sud ?', options: ['Le 3 octobre', 'Le 9 octobre', 'Le 1er janvier', 'Le 25 février'], answer: 0 },
    { id: 'sources', carte: 'attestation', type: 'tf', prompt: 'Les premières mentions historiques du Gojoseon se trouvent dans des textes chinois.', answer: true },
    { id: 'dolmens', carte: 'dolmens', type: 'mcq', prompt: 'Quels monuments préhistoriques sont si nombreux en Corée qu’ils forment environ 40 % du total mondial ?', options: ['Les dolmens', 'Les menhirs', 'Les pyramides', 'Les ziggourats'], answer: 0 },
    { id: 'poignard', carte: 'poignard', type: 'mcq', prompt: 'Quelle forme a le poignard en bronze associé au Gojoseon ?', options: ['Une forme de luth', 'Une forme de croissant', 'Une forme de serpent', 'Une forme de croix'], answer: 0 },
    { id: 'role-poignard', carte: 'poignard', type: 'mcq', prompt: 'À quoi servait sans doute le poignard en bronze associé au Gojoseon ?', options: ['À montrer son prestige', 'À payer les marchands', 'À moissonner le millet', 'À graver les lois'], answer: 0 },
    { id: 'lois', carte: 'lois', type: 'mcq', prompt: 'Combien des huit lois du Gojoseon connaît-on encore ?', options: ['Trois', 'Deux', 'Cinq', 'Sept'], answer: 0 },
    { id: 'wiman', carte: 'chronologie', type: 'mcq', prompt: 'Qui prend le pouvoir au Gojoseon vers 194 av. J.-C. ?', options: ['Wiman', 'Dangun', 'Jumong', 'Sejong'], answer: 0 },
    { id: 'han', carte: 'chronologie', type: 'mcq', prompt: 'Quel empereur chinois fait la conquête du Gojoseon ?', options: ['Han Wudi', 'Han Gaozu', 'Sui Yangdi', 'Qin Shi Huang'], answer: 0 },
    { id: 'fin', carte: 'guerre-han', type: 'mcq', prompt: 'En quelle année la capitale du Gojoseon tombe-t-elle ?', options: ['108 av. J.-C.', '221 av. J.-C.', '313 apr. J.-C.', '668 apr. J.-C.'], answer: 0 },
    { id: 'ugeo', carte: 'guerre-han', type: 'tf', prompt: 'Le dernier roi, Ugeo, meurt au combat en défendant sa capitale.', answer: false, explanation: 'Il est assassiné par ses propres ministres pendant le siège.' },
    { id: 'lelang', carte: 'lelang', type: 'mcq', prompt: 'Comment s’appelle la commanderie chinoise installée près de l’actuelle Pyongyang ?', options: ['Lelang', 'Xuantu', 'Luoyang', 'Liaodong'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'lelang'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation légendaire du royaume', 'Guerre contre le royaume de Yan', 'Chute de la capitale Wanggeom', 'Koguryo s’empare de la région de Pyongyang'] },
  ],

  recap: [
    'Dangun (2333 av. J.-C.) : un mythe fondateur, pas un fait prouvé',
    'Un royaume attesté par les textes chinois, rois dès le IVe siècle av. J.-C.',
    'Dolmens, poignards en bronze et « Huit lois »',
    '108 av. J.-C. : conquête par les Han de Wudi',
  ],
}
