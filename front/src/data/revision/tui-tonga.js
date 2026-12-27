/** Chapitre rédigé : Empire Tuʻi Tonga (vers 950 – 1865). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'origine',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Un roi descendant des dieux',
      body:
        "Selon la tradition, vers 950, Ahoʻeitu, fils d'un dieu et d'une femme de Tonga, devient le premier Tuʻi Tonga, « roi de Tonga ». Ses descendants règnent pendant plus de neuf siècles.",
      highlight: { value: 'vers 950', label: 'premier Tuʻi Tonga, selon la tradition' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’empire Tuʻi Tonga',
      years: [1000, 1500, 1815],
      caption: 'Le cœur du pouvoir est l’île de Tongatapu ; l’influence des Tuʻi Tonga s’étend sur une partie de la Polynésie occidentale.',
    },
    {
      id: 'empire',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un empire maritime',
      body:
        "Du XIIe au XVe siècle, grâce à leurs grandes pirogues doubles, les Tuʻi Tonga étendent leur influence vers Samoa, Wallis, Futuna, Niue et une partie de Fidji. Les historiens discutent de l'étendue réelle de cet « empire ».",
    },
    {
      id: 'lapaha',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Les tombeaux de Lapaha',
      body:
        "À Lapaha, la capitale, les Tuʻi Tonga sont enterrés dans d'imposants tombeaux à gradins, les langi, faits d'énormes blocs de corail taillés et ajustés.",
    },
    {
      id: 'haamonga',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Le portique de pierre',
      body:
        "Vers 1200, selon la tradition, le Tuʻi Tonga Tuʻitātui fait dresser le Haʻamonga ʻa Maui : trois blocs de corail formant un portique d'environ 5 mètres de haut.",
    },
    {
      id: 'partage',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un pouvoir partagé',
      body:
        "Au XVe siècle, après l'assassinat de plusieurs Tuʻi Tonga, le pouvoir politique passe à d'autres lignées. Le Tuʻi Tonga garde un rôle sacré : sa personne reste intouchable.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Tonga en dates',
      items: [
        { year: 950, label: 'Premier Tuʻi Tonga (tradition)' },
        { year: 1200, label: 'Haʻamonga ʻa Maui' },
        { year: 1643, label: 'Arrivée d’Abel Tasman' },
        { year: 1845, label: 'George Tupou Ier roi' },
        { year: 1865, label: 'Mort du dernier Tuʻi Tonga' },
      ],
    },
    {
      id: 'guerres',
      tier: 1,
      type: 'war',
      nom: 'Guerres civiles tonganes',
      annee: 1799,
      fin: 1852,
      adversaires: ['Chefs rivaux de l’archipel'],
      allies: ['Tāufaʻāhau'],
      vainqueur: 'Tāufaʻāhau (George Tupou Ier)',
      consequences:
        "Après l'assassinat d'un souverain en 1799, les chefs se disputent le pouvoir pendant un demi-siècle. Tāufaʻāhau unifie l'archipel en 1845 et devient le roi George Tupou Ier.",
    },
    {
      id: 'royaume',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le seul royaume du Pacifique',
      body:
        "Tonga n'a jamais été colonisé. Protectorat britannique de 1900 à 1970, il est aujourd'hui le seul royaume du Pacifique, et ses rois descendent des anciennes lignées royales.",
    },

    // ── Niveau 2 ──
    {
      id: 'fefine',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'La sœur du roi',
      body:
        "À Tonga, le rang se transmet aussi par les femmes. La sœur du Tuʻi Tonga, la Tuʻi Tonga Fefine, a un rang encore plus élevé que celui de son frère.",
    },
    {
      id: 'kava',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'La cérémonie du kava',
      body:
        "Lors des grandes cérémonies, on boit le kava, une boisson tirée d'une racine. Les participants sont servis dans un ordre qui respecte strictement le rang de chacun.",
    },
    {
      id: 'amis',
      tier: 2,
      type: 'text',
      kicker: 'Contacts',
      title: 'Les « îles des Amis »',
      body:
        "James Cook visite Tonga à partir de 1773 et l'appelle les « îles des Amis » pour l'accueil reçu. On raconta plus tard que des chefs avaient en fait projeté de l'attaquer.",
    },
    {
      id: 'tupou',
      tier: 2,
      type: 'person',
      nom: 'George Tupou Ier',
      role: 'Roi de Tonga',
      dates: 'vers 1797 – 1893',
      description: "Converti au christianisme, il unifie l'archipel, donne au pays sa constitution en 1875 et défend son indépendance face aux Européens.",
    },
    {
      id: 'tapa',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Nattes et tapa',
      body:
        "Les nattes fines et les étoffes d'écorce décorées, les tapa, sont des richesses : on les échange et on les offre lors des mariages, des funérailles et des cérémonies.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'tupou', type: 'mcq', prompt: 'En 1875, de quoi le pays de Tonga se dote-t-il ?', options: ['D’une constitution', 'D’une flotte de guerre', 'D’une capitale neuve', 'D’une université'], answer: 0 },
    { id: 'titre', carte: 'origine', type: 'mcq', prompt: 'Que veut dire le mot « tuʻi » dans « Tuʻi Tonga » ?', options: ['Roi', 'Dieu', 'Île', 'Mer'], answer: 0 },
    { id: 'origine', carte: 'origine', type: 'mcq', prompt: 'Selon la tradition, qui est le père du premier Tuʻi Tonga ?', options: ['Un dieu', 'Un prêtre', 'Un pêcheur', 'Un navigateur'], answer: 0 },
    { id: 'pirogues', carte: 'empire', type: 'mcq', prompt: 'Grâce à quoi les Tuʻi Tonga étendent-ils leur influence sur d’autres îles ?', options: ['De grandes pirogues doubles', 'Des canots en peau de phoque', 'Des galères à cent rameurs', 'Des voiliers à trois mâts'], answer: 0 },
    { id: 'iles', carte: 'empire', type: 'mcq', prompt: 'Du XIIe au XVe siècle, vers quelles îles l’influence des Tuʻi Tonga s’étend-elle ?', options: ['Vers Samoa et Wallis', 'Vers Hawaï et Tahiti', 'Vers la Nouvelle-Zélande', 'Vers Java et Bali'], answer: 0, explanation: 'Elle touche aussi Futuna, Niue et une partie de Fidji. Les historiens discutent de son étendue réelle.' },
    { id: 'langi', carte: 'lapaha', type: 'mcq', prompt: 'À Lapaha, que sont les langi ?', options: ['Des tombeaux à gradins', 'Des greniers sur pilotis', 'Des temples souterrains', 'Des bassins de pierre'], answer: 0 },
    { id: 'haamonga', carte: 'haamonga', type: 'mcq', prompt: 'Qu’est-ce que le Haʻamonga ʻa Maui, dressé vers 1200 selon la tradition ?', options: ['Un portique de pierre', 'Une grande statue de dieu', 'Une tour de guet', 'Un puits sacré'], answer: 0 },
    { id: 'sacre', carte: 'partage', type: 'tf', prompt: 'Au XVe siècle, le Tuʻi Tonga perd à la fois son pouvoir politique et son rôle sacré.', answer: false, explanation: 'Le pouvoir politique passe à d’autres lignées, mais sa personne reste sacrée.' },
    { id: 'fefine', carte: 'fefine', type: 'mcq', prompt: 'À Tonga, qui a un rang encore plus élevé que le Tuʻi Tonga ?', options: ['Sa sœur', 'Son fils', 'Son frère', 'Son épouse'], answer: 0, explanation: 'Elle porte le titre de Tuʻi Tonga Fefine. À Tonga, le rang se transmet aussi par les femmes.' },
    { id: 'kava', carte: 'kava', type: 'mcq', prompt: 'D’où tire-t-on le kava, la boisson des grandes cérémonies de Tonga ?', options: ['D’une racine', 'D’une écorce', 'D’un fruit', 'D’une fleur'], answer: 0 },
    { id: 'cook', carte: 'amis', type: 'mcq', prompt: 'Quel surnom James Cook donne-t-il à Tonga ?', options: ['Les îles des Amis', 'Les îles Sous-le-Vent', 'Les îles de la Société', 'Les îles du Vent'], answer: 0 },
    { id: 'tasman', carte: 'chronologie', type: 'mcq', prompt: 'Quel navigateur hollandais arrive à Tonga en 1643 ?', options: ['Abel Tasman', 'Jacob Roggeveen', 'Willem Barents', 'Dirk Hartog'], answer: 0 },
    { id: 'tupou', carte: 'guerres', type: 'mcq', prompt: 'Qui unifie l’archipel de Tonga en 1845 ?', options: ['George Tupou Ier', 'Sālote Tupou III', 'Kamehameha Ier', 'Ratu Cakobau'], answer: 0 },
    { id: 'colonise', carte: 'royaume', type: 'tf', prompt: 'De 1900 à 1970, Tonga est un protectorat britannique.', answer: true, explanation: 'Le pays n’a pourtant jamais été une colonie.' },
    { id: 'royaume', carte: 'royaume', type: 'mcq', prompt: 'Quel régime a Tonga aujourd’hui ?', options: ['Une monarchie', 'Une république', 'Une théocratie', 'Une cité-État'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'guerres'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Premier Tuʻi Tonga, selon la tradition', 'Construction du Haʻamonga ʻa Maui', 'Arrivée d’un navigateur hollandais', 'Unification de l’archipel'] },
  ],

  recap: [
    'Vers 950, selon la tradition, le premier Tuʻi Tonga, descendant des dieux',
    'Un « empire » maritime en Polynésie occidentale du XIIe au XVe siècle',
    'Tombeaux de Lapaha, portique du Haʻamonga ʻa Maui ; puis un pouvoir partagé',
    'Guerres civiles, unification par George Tupou Ier (1845) ; Tonga, royaume jamais colonisé',
  ],
}
