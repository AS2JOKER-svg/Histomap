/** Chapitre rédigé : Empire de Vijayanagara (1336 – 1646). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'La cité de la victoire',
      body:
        "En 1336, selon la tradition, deux frères, Harihara et Bukka, fondent une ville au bord de la rivière Tungabhadra, dans le sud de l'Inde. Ils la nomment Vijayanagara, la « cité de la victoire ».",
      highlight: { value: '1336', label: 'fondation' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’empire de Vijayanagara',
      years: [1500, 1600],
      caption: 'Compare : vers 1500, l’empire domine le sud de l’Inde ; après 1565, il recule vers le sud-est.',
    },
    {
      id: 'rivaux',
      tier: 1,
      type: 'text',
      kicker: 'Guerres',
      title: 'Face aux sultanats du Dekkan',
      body:
        "Pendant deux siècles, l'empire hindou affronte ses voisins du nord, d'abord le sultanat bahmanide puis les sultanats qui lui succèdent. Les deux camps se disputent les forteresses et les terres fertiles entre deux rivières.",
    },
    {
      id: 'krishnadevaraya',
      tier: 1,
      type: 'person',
      nom: 'Krishnadevaraya',
      role: 'Empereur',
      dates: 'règne 1509 – 1529',
      description:
        "Sous son règne, l'empire est à son apogée. Il bat le sultan de Bijapur à Raichur (1520), s'entend avec les Portugais de Goa et écrit lui-même des poèmes en télougou.",
    },
    {
      id: 'capitale',
      tier: 1,
      type: 'text',
      kicker: 'Ville',
      title: 'Une ville immense',
      body:
        "Au début du XVIe siècle, la capitale aurait compté plusieurs centaines de milliers d'habitants. Vers 1520, le voyageur portugais Domingo Paes la juge aussi grande que Rome et s'étonne de la richesse de ses marchés.",
    },
    {
      id: 'temples',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Des temples de granit',
      body:
        "Les rois font tailler dans le granit des temples géants, comme celui de Vittala, avec son char de pierre et ses piliers qui résonnent comme des notes de musique quand on les frappe.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Vijayanagara en dates',
      items: [
        { year: 1336, label: 'Fondation' },
        { year: 1347, label: 'Naissance du sultanat bahmanide' },
        { year: 1509, label: 'Krishnadevaraya empereur' },
        { year: 1565, label: 'Bataille de Talikota' },
        { year: 1646, label: 'Fin de l’empire' },
      ],
    },
    {
      id: 'talikota',
      tier: 1,
      type: 'war',
      nom: 'Bataille de Talikota',
      annee: 1565,
      adversaires: ['Sultanats de Bijapur, Ahmadnagar, Golconde et Bidar'],
      allies: ['Vijayanagara (régent Rama Raya)'],
      vainqueur: 'Coalition des sultanats du Dekkan',
      consequences:
        "Le régent Rama Raya est tué. La capitale, sans défense, est pillée pendant des mois puis abandonnée. L'empire survit, affaibli, plus au sud jusque vers 1646.",
    },
    {
      id: 'hampi',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Hampi',
      body:
        "Les ruines de la capitale, au milieu d'un paysage de rochers, forment le site de Hampi, inscrit au patrimoine mondial de l'UNESCO depuis 1986.",
    },

    // ── Niveau 2 ──
    {
      id: 'chevaux',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Le commerce des chevaux',
      body:
        "Les bons chevaux de guerre s'élèvent mal dans le sud de l'Inde. L'empire achète des chevaux de guerre arabes et persans, vendus après 1510 par les Portugais installés à Goa.",
    },
    {
      id: 'nayaks',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Les nayaks',
      body:
        "Le roi confie les provinces à des chefs militaires, les nayaks, qui lèvent des troupes pour lui. Après 1565, beaucoup d'entre eux deviennent indépendants.",
    },
    {
      id: 'mahanavami',
      tier: 2,
      type: 'text',
      kicker: 'Fêtes',
      title: 'La fête de Mahanavami',
      body:
        "Chaque année, le roi préside une grande fête de plusieurs jours, avec défilés d'éléphants, de cavaliers et de danseuses, que décrivent les voyageurs étrangers.",
    },
    {
      id: 'madras',
      tier: 2,
      type: 'text',
      kicker: 'Fin',
      title: 'Les Anglais à Madras',
      body:
        "En 1639, un gouverneur de l'empire affaibli cède aux Anglais un terrain sur la côte. Ils y bâtissent un fort, à l'origine de la ville de Madras, aujourd'hui Chennai.",
    },
    {
      id: 'poesie',
      tier: 2,
      type: 'text',
      kicker: 'Littérature',
      title: 'Un âge d’or du télougou',
      body:
        "À la cour de Krishnadevaraya, des poètes écrivent en télougou, en kannada et en sanskrit. Ce règne est considéré comme un âge d'or de la littérature télougoue.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'carte', type: 'mcq', prompt: 'Quelle partie de l’Inde l’empire de Vijayanagara domine-t-il vers 1500 ?', options: ['Le sud', 'Le nord', 'Le nord-est', 'Le nord-ouest'], answer: 0 },
    { id: 'nom', carte: 'fondation', type: 'mcq', prompt: 'Que signifie « Vijayanagara » ?', options: ['La cité de la victoire', 'La demeure des dieux', 'La montagne aux temples', 'Le port des épices'], answer: 0 },
    { id: 'fondateurs', carte: 'fondation', type: 'mcq', prompt: 'Selon la tradition, qui fonde Vijayanagara en 1336 ?', options: ['Deux frères', 'Un marchand', 'Une reine veuve', 'Un sultan'], answer: 0, explanation: 'Ils s’appellent Harihara et Bukka.' },
    { id: 'religion', carte: 'rivaux', type: 'mcq', prompt: 'Quelle est la religion des rois de Vijayanagara ?', options: ['L’hindouisme', 'L’islam', 'Le christianisme', 'Le bouddhisme'], answer: 0 },
    { id: 'rivaux', carte: 'rivaux', type: 'mcq', prompt: 'Quels voisins l’empire de Vijayanagara affronte-t-il pendant deux siècles ?', options: ['Les sultanats du Dekkan', 'Les princes du Rajasthan', 'Les rois du Cachemire', 'Les rois du Bengale'], answer: 0 },
    { id: 'apogee', carte: 'krishnadevaraya', type: 'mcq', prompt: 'Sous quel empereur Vijayanagara est-il à son apogée ?', options: ['Krishnadevaraya', 'Bukka Ier', 'Sadashivaraya', 'Harihara Ier'], answer: 0 },
    { id: 'poete', carte: 'krishnadevaraya', type: 'tf', prompt: 'L’empereur qui règne sur Vijayanagara de 1509 à 1529 écrit lui-même des poèmes.', answer: true },
    { id: 'portugais', carte: 'chevaux', type: 'mcq', prompt: 'Au XVIe siècle, quels Européens vendent des chevaux de guerre à Vijayanagara ?', options: ['Les Portugais', 'Les Espagnols', 'Les Hollandais', 'Les Français'], answer: 0 },
    { id: 'paes', carte: 'capitale', type: 'mcq', prompt: 'À quelle ville le voyageur Domingo Paes compare-t-il la capitale de Vijayanagara ?', options: ['Rome', 'Paris', 'Venise', 'Séville'], answer: 0 },
    { id: 'piliers', carte: 'temples', type: 'tf', prompt: 'Au temple de Vittala, des piliers résonnent comme des notes de musique quand on les frappe.', answer: true },
    { id: 'talikota', carte: 'talikota', type: 'mcq', prompt: 'Après quelle bataille la capitale de Vijayanagara est-elle pillée, en 1565 ?', options: ['Talikota', 'Panipat', 'Plassey', 'Tarain'], answer: 0 },
    { id: 'raichur', carte: 'krishnadevaraya', type: 'mcq', prompt: 'Où l’empereur de Vijayanagara remporte-t-il une victoire en 1520 ?', options: ['À Raichur', 'À Panipat', 'À Goa', 'À Chittorgarh'], answer: 0 },
    { id: 'hampi', carte: 'hampi', type: 'mcq', prompt: 'Comment s’appelle aujourd’hui le site des ruines de la capitale de Vijayanagara ?', options: ['Hampi', 'Nalanda', 'Ajanta', 'Sigiriya'], answer: 0 },
    { id: 'nayaks', carte: 'nayaks', type: 'mcq', prompt: 'À Vijayanagara, comment s’appellent les chefs militaires qui gouvernent les provinces ?', options: ['Les nayaks', 'Les peshwas', 'Les mansabdars', 'Les daimyos'], answer: 0 },
    { id: 'madras', carte: 'madras', type: 'mcq', prompt: 'Quelle ville naît d’un fort anglais, sur un terrain cédé en 1639 ?', options: ['Madras', 'Bombay', 'Calcutta', 'Surat'], answer: 0, explanation: 'Elle s’appelle aujourd’hui Chennai.' },
    { id: 'ordre', carte: ['chronologie', 'krishnadevaraya', 'talikota'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de la ville', 'Apogée de l’empire', 'Pillage de la capitale', 'Fin de l’empire'] },
    { id: 'pourquoi-guerres', carte: 'rivaux', type: 'mcq', prompt: 'Pourquoi Vijayanagara et ses voisins se font-ils la guerre pendant deux siècles ?', options: ['Pour des terres fertiles', 'Pour le contrôle du Bengale', 'Pour l’accès au Gange', 'Pour des îles à épices'], answer: 0, explanation: 'Les deux camps se disputent des terres entre deux rivières, et aussi des forteresses.' },
  ],

  recap: [
    '1336 : fondation de Vijayanagara, la « cité de la victoire », dans le sud de l’Inde',
    'Deux siècles de guerres contre les sultanats du Dekkan',
    'Apogée sous Krishnadevaraya : une capitale immense et des temples de granit',
    '1565 : défaite de Talikota ; les ruines forment aujourd’hui le site de Hampi',
  ],
}
