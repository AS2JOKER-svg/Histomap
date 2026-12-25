/** Chapitre rédigé : Teotihuacán (≈ 100 av. J.-C. – 550 apr. J.-C.). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'naissance',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Une métropole sur le plateau mexicain',
      body:
        "Vers 100 av. J.-C., une ville commence à grandir au nord-est de l'actuelle Mexico. En quelques siècles, elle devient la plus grande cité des Amériques. On ignore le nom que lui donnaient ses habitants et quelle langue ils parlaient.",
      highlight: { value: '≈ 100 av. J.-C.', label: 'essor de la ville' },
    },
    {
      id: 'nom',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: '« Le lieu où naissent les dieux »',
      body:
        "Le nom Teotihuacán vient des Aztèques, en langue nahuatl. Quand ils découvrent ses ruines, des siècles plus tard, ils pensent que les dieux y ont créé le Soleil et la Lune. Ce sont aussi eux qui baptisent l'« Allée des Morts » et les pyramides du Soleil et de la Lune.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'La grande cité du Mexique central',
      years: [100, 400],
      caption: "Son influence (commerce, style, parfois armes) s'étend bien au-delà de la vallée de Mexico, jusqu'au monde maya.",
    },
    {
      id: 'population',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Apogée',
      value: '≈ 100 000',
      label: "habitants vers l'an 400-500, selon les estimations",
      caption: "Peut-être davantage : c'est alors l'une des plus grandes villes du monde, à l'époque où l'Empire romain d'Occident s'effondre.",
    },
    {
      id: 'urbanisme',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Une ville planifiée',
      body:
        "La ville est construite selon un plan quadrillé, organisé autour de l'Allée des Morts, une grande avenue de plus de 2 km. Les habitants vivent dans plus de 2 000 « ensembles d'appartements » en pierre, où logent plusieurs familles.",
    },
    {
      id: 'soleil',
      tier: 1,
      type: 'text',
      kicker: "Âge d'or",
      title: 'La pyramide du Soleil',
      body:
        "Achevée vers l'an 200, la pyramide du Soleil mesure environ 65 m de haut pour 225 m de côté : c'est l'une des plus grandes pyramides du monde. À l'autre bout de l'Allée des Morts se dresse la pyramide de la Lune.",
    },
    {
      id: 'obsidienne',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: "L'or noir : l'obsidienne",
      body:
        "La richesse de la ville repose en partie sur l'obsidienne, une roche volcanique qui ressemble à du verre. Taillée, elle donne des lames très tranchantes. Les ateliers de Teotihuacán produisent des outils et des armes échangés dans toute la Mésoamérique.",
    },
    {
      id: 'tikal',
      tier: 1,
      type: 'war',
      nom: "L'« arrivée » à Tikal",
      annee: 378,
      adversaires: ['Cité maya de Tikal (roi Chak Tok Ich’aak)'],
      allies: ['Teotihuacán (Siyaj K’ak’)'],
      vainqueur: 'Teotihuacán',
      consequences: "Selon les inscriptions mayas, Siyaj K'ak' arrive à Tikal le jour même où le roi local meurt. Un nouveau roi, fils d'un puissant seigneur lié à Teotihuacán, est installé. Le style de Teotihuacán se répand chez les Mayas.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Le grand incendie',
      body:
        "Vers 550 (les dates varient selon les chercheurs), les temples et les palais du centre sont incendiés et des statues brisées. Révolte contre les élites ou attaque extérieure ? On ne sait pas. La ville se vide peu à peu, mais ses ruines restent un lieu sacré.",
      highlight: { value: '≈ 550', label: 'incendie du centre de la ville' },
    },

    // ── Niveau 2 ──
    {
      id: 'serpent',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le temple du Serpent à plumes',
      body:
        "Ce temple est orné de têtes de serpents à plumes et d'autres têtes, souvent rapprochées d'un dieu de l'orage. Sous ses fondations, les archéologues ont retrouvé plus d'une centaine de personnes sacrifiées, dont beaucoup de guerriers aux mains liées. Des siècles plus tard, les Aztèques vénèrent des dieux proches : Quetzalcoatl et Tlaloc.",
    },
    {
      id: 'sans-roi',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Une ville sans rois connus ?',
      body:
        "Contrairement aux cités mayas, Teotihuacán n'a laissé ni portraits de rois ni écriture longue : seulement des signes isolés. On ne connaît le nom d'aucun souverain. Certains chercheurs pensent que la ville était gouvernée par un conseil plutôt que par un seul roi.",
    },
    {
      id: 'quartiers',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Une ville cosmopolite',
      body:
        "Des étrangers vivent à Teotihuacán dans leurs propres quartiers : des Zapotèques venus d'Oaxaca, et des marchands liés à la côte du golfe du Mexique et au monde maya. Ils gardent leurs coutumes, leurs poteries et leurs tombes.",
    },
    {
      id: 'siyaj',
      tier: 2,
      type: 'person',
      nom: "Siyaj K'ak'",
      role: 'Chef de guerre lié à Teotihuacán',
      dates: 'actif vers 378',
      description: "Son nom maya signifie « le feu est né ». En 378, il arrive à Tikal, au Guatemala actuel ; en 379, Yax Nuun Ayiin y devient roi : c'est le fils d'un seigneur que les spécialistes appellent « Hibou lanceur de javelots ».",
    },
    {
      id: 'tunnel',
      tier: 2,
      type: 'dates',
      kicker: 'Connaissance',
      title: 'Teotihuacán redécouverte',
      items: [
        { year: 1905, label: 'Restauration de la pyramide du Soleil par Leopoldo Batres' },
        { year: 1987, label: "Inscription au patrimoine mondial de l'UNESCO" },
        { year: 2003, label: 'Découverte d’un tunnel sous le temple du Serpent à plumes' },
      ],
    },
  ],

  quiz: [
    { id: 'pays', carte: 'carte', type: 'mcq', prompt: 'Dans quel pays actuel se trouve Teotihuacán ?', options: ['Le Mexique', 'Le Guatemala', 'Le Belize', 'Le Pérou'], answer: 0 },
    { id: 'essor', carte: 'naissance', type: 'mcq', prompt: 'Vers quelle date Teotihuacán commence-t-elle à grandir ?', options: ['Vers 100 av. J.-C.', 'Vers 700 av. J.-C.', 'Vers 1200 av. J.-C.', 'Vers 2000 av. J.-C.'], answer: 0 },
    { id: 'nom', carte: 'nom', type: 'mcq', prompt: 'Quel peuple a donné son nom à Teotihuacán ?', options: ['Les Aztèques', 'Les Olmèques', 'Les Espagnols', 'Les Mayas'], answer: 0 },
    { id: 'sens', carte: 'nom', type: 'mcq', prompt: 'Que signifie à peu près « Teotihuacán » ?', options: ['Le lieu où naissent les dieux', 'La montagne où vit le jaguar', 'La cité au bord du grand lac', 'Le champ où pousse le maïs'], answer: 0 },
    { id: 'taille', carte: 'naissance', type: 'tf', prompt: 'À son apogée, Teotihuacán est la plus grande ville des Amériques.', answer: true },
    { id: 'habitants', carte: 'population', type: 'mcq', prompt: 'Combien d’habitants compte Teotihuacán à son apogée, selon les estimations ?', options: ['Environ 100 000', 'Environ 10 000', 'Environ 500 000', 'Environ 1 million'], answer: 0 },
    { id: 'allee', carte: 'urbanisme', type: 'mcq', prompt: 'Comment s’appelle la grande avenue de Teotihuacán ?', options: ['L’Allée des Morts', 'L’Allée des Dieux', 'La Voie du Jaguar', 'L’Avenue du Soleil'], answer: 0 },
    { id: 'pyramide', carte: 'soleil', type: 'mcq', prompt: 'Quelle est la plus grande pyramide de Teotihuacán ?', options: ['La pyramide du Soleil', 'La pyramide de la Lune', 'La pyramide du Jaguar', 'La pyramide des Morts'], answer: 0 },
    { id: 'obsidienne', carte: 'obsidienne', type: 'mcq', prompt: 'Quelle roche, taillée en lames tranchantes, enrichit Teotihuacán ?', options: ['L’obsidienne', 'La turquoise', 'La pierre ponce', 'Le basalte'], answer: 0 },
    { id: 'plan', carte: 'urbanisme', type: 'tf', prompt: 'Teotihuacán est construite selon un plan quadrillé.', answer: true },
    { id: 'rois', carte: 'sans-roi', type: 'tf', prompt: 'On connaît les noms de nombreux rois de Teotihuacán.', answer: false, explanation: 'Aucun nom de souverain n’est connu avec certitude.' },
    { id: 'tikal', carte: 'tikal', type: 'mcq', prompt: 'Quelle cité maya voit arriver Siyaj K’ak’ en 378 ?', options: ['Tikal', 'Copán', 'Uxmal', 'Palenque'], answer: 0 },
    { id: 'consequence-arrivee', carte: 'tikal', type: 'mcq', prompt: 'Quelle conséquence l’arrivée de Siyaj K’ak’ a-t-elle chez les Mayas ?', options: ['Un nouveau roi est installé', 'Une grande cité est abandonnée', 'Une religion est interdite', 'L’écriture est interdite'], answer: 0 },
    { id: 'serpent', carte: 'serpent', type: 'mcq', prompt: 'Quelles têtes d’animaux sont sculptées sur un grand temple de Teotihuacán ?', options: ['Des serpents à plumes', 'Des chiens endormis', 'Des singes hurleurs', 'Des aigles à deux têtes'], answer: 0 },
    { id: 'quartiers', carte: 'quartiers', type: 'mcq', prompt: 'Quels étrangers ont leur propre quartier à Teotihuacán ?', options: ['Des Zapotèques', 'Des Mochicas', 'Des Olmèques', 'Des Nazcas'], answer: 0 },
    { id: 'fin', carte: 'fin', type: 'mcq', prompt: 'Que se passe-t-il vers 550 au centre de Teotihuacán ?', options: ['Des temples sont incendiés', 'Un cyclone rase les maisons', 'Une crue ravage les temples', 'Un volcan ensevelit la ville'], answer: 0 },
    { id: 'azteques', carte: 'nom', type: 'tf', prompt: 'Les Aztèques ont construit Teotihuacán.', answer: false, explanation: 'La ville est déjà en ruines depuis des siècles à leur époque.' },
    { id: 'ordre', carte: ['naissance', 'soleil', 'tikal', 'fin'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['La ville commence à grandir', 'Achèvement de la plus grande pyramide', 'Siyaj K’ak’ arrive dans une cité maya', 'Le centre de la ville est dévasté'] },
  ],

  recap: [
    'Vers 100 av. J.-C. – 550 : Teotihuacán, plus grande ville des Amériques',
    'Ville planifiée : Allée des Morts, pyramides du Soleil et de la Lune',
    "Richesse de l'obsidienne ; influence jusqu'à Tikal, chez les Mayas, en 378",
    'Centre incendié vers 550 ; les Aztèques en font « le lieu où naissent les dieux »',
  ],
}
