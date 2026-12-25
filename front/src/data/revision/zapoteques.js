/** Chapitre rédigé : Zapotèques (vers −500 – 1521). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'montealban',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Une ville sur une montagne',
      body:
        "Vers −500, les Zapotèques aplanissent le sommet d'une montagne qui domine de 400 mètres la vallée de Oaxaca, au sud du Mexique. Ils y fondent Monte Albán, l'une des premières villes de Mésoamérique.",
      highlight: { value: 'vers −500', label: 'fondation de Monte Albán' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le pays zapotèque',
      years: [-300, 500, 1400],
      caption: 'Compare : autour de la vallée de Oaxaca, du temps de Monte Albán à celui des royaumes zapotèques.',
    },
    {
      id: 'ecriture',
      tier: 1,
      type: 'text',
      kicker: 'Sciences',
      title: 'Une des premières écritures',
      body:
        "Les Zapotèques utilisent l'une des plus anciennes écritures du continent américain, faite de glyphes, ainsi qu'un calendrier rituel de 260 jours et un calendrier solaire de 365 jours.",
    },
    {
      id: 'danseurs',
      tier: 1,
      type: 'text',
      kicker: 'Art',
      title: 'Les « danseurs »',
      body:
        "Des centaines de dalles sculptées de Monte Albán montrent des hommes nus aux poses étranges. On les a appelés les « danseurs », mais ce sont sans doute des captifs ou des sacrifiés.",
    },
    {
      id: 'teotihuacan',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Des Zapotèques à Teotihuacan',
      body:
        "Monte Albán entretient des liens étroits avec la grande cité de Teotihuacan, près de l'actuelle Mexico : un quartier de Teotihuacan est habité par des Zapotèques.",
    },
    {
      id: 'mitla',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Mitla',
      body:
        "Après le déclin de Monte Albán, vers 800, les Zapotèques forment des royaumes plus petits. Mitla devient leur grand centre religieux : ses palais sont couverts de mosaïques de pierre géométriques.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Zapotèques en dates',
      items: [
        { year: -500, label: 'Fondation de Monte Albán' },
        { year: 200, label: 'Apogée de Monte Albán' },
        { year: 800, label: 'Déclin de Monte Albán' },
        { year: 1497, label: 'Siège de Guiengola' },
        { year: 1521, label: 'Arrivée des Espagnols' },
      ],
    },
    {
      id: 'guiengola',
      tier: 1,
      type: 'war',
      nom: 'Siège de Guiengola',
      annee: 1497,
      adversaires: ['Empire aztèque (Ahuitzotl)'],
      allies: ['Zapotèques (roi Cocijoeza)'],
      vainqueur: 'Indécis',
      consequences:
        "Retranchés dans une forteresse de montagne, les Zapotèques résistent à un long siège aztèque. Selon la tradition, la paix est scellée par un mariage entre le roi zapotèque et une princesse aztèque.",
    },
    {
      id: 'aujourdhui',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Un peuple vivant',
      body:
        "Près d'un demi-million de personnes parlent aujourd'hui une langue zapotèque. Le président mexicain Benito Juárez, au XIXe siècle, était zapotèque.",
    },

    // ── Niveau 2 ──
    {
      id: 'cocijo',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Cocijo',
      body:
        "Le dieu le plus honoré est Cocijo, dieu de la pluie et de l'éclair. De nombreuses urnes funéraires en céramique le représentent.",
    },
    {
      id: 'tombe7',
      tier: 2,
      type: 'text',
      kicker: 'Archéologie',
      title: 'Le trésor de la tombe 7',
      body:
        "En 1932, l'archéologue Alfonso Caso découvre à Monte Albán un trésor d'or, de jade et de turquoise. Il a été déposé par les Mixtèques, qui ont réutilisé une tombe zapotèque.",
    },
    {
      id: 'balle',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Le jeu de balle',
      body:
        "Comme dans toute la Mésoamérique, on joue au jeu de balle sur un terrain en forme de I, avec une lourde balle de caoutchouc qu'il faut frapper avec les hanches.",
    },
    {
      id: 'mixteques',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Les voisins mixtèques',
      body:
        "Après 800, les Zapotèques partagent la région de Oaxaca avec un autre peuple, les Mixtèques, avec qui ils commercent, s'allient par mariage ou se font la guerre.",
    },
    {
      id: 'unesco',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Au patrimoine mondial',
      body:
        "Monte Albán et le centre historique de la ville de Oaxaca sont inscrits au patrimoine mondial de l'UNESCO depuis 1987.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'montealban', type: 'mcq', prompt: 'Dans quel pays actuel la civilisation zapotèque est-elle née ?', options: ['Le Mexique', 'Le Honduras', 'Le Guatemala', 'Le Pérou'], answer: 0 },
    { id: 'vallee', carte: 'montealban', type: 'mcq', prompt: 'Dans quelle vallée se trouve la grande ville des Zapotèques ?', options: ['La vallée de Oaxaca', 'La vallée de Cuzco', 'La vallée de Copán', 'La vallée de Moche'], answer: 0 },
    { id: 'capitale', carte: 'montealban', type: 'mcq', prompt: 'Quelle ville les Zapotèques fondent-ils vers 500 av. J.-C. ?', options: ['Monte Albán', 'Chan Chan', 'Tenochtitlan', 'Monte Alto'], answer: 0 },
    { id: 'montagne', carte: 'montealban', type: 'tf', prompt: 'La grande ville des Zapotèques est bâtie au sommet d’une montagne aplanie.', answer: true },
    { id: 'ecriture', carte: 'ecriture', type: 'mcq', prompt: 'Quel type d’écriture les Zapotèques utilisent-ils ?', options: ['Des glyphes', 'Un alphabet', 'Des cunéiformes', 'Des runes'], answer: 0 },
    { id: 'calendrier', carte: 'ecriture', type: 'mcq', prompt: 'Combien de jours compte le calendrier rituel zapotèque ?', options: ['260', '365', '360', '280'], answer: 0 },
    { id: 'danseurs', carte: 'danseurs', type: 'mcq', prompt: 'Que montrent sans doute les dalles surnommées les « danseurs » ?', options: ['Des captifs sacrifiés', 'Des acrobates en fête', 'Des marchands en route', 'Des artisans au travail'], answer: 0 },
    { id: 'teotihuacan', carte: 'teotihuacan', type: 'mcq', prompt: 'Dans quelle grande cité un quartier est-il habité par des Zapotèques ?', options: ['Teotihuacan', 'Palenque', 'Copán', 'Chichén Itzá'], answer: 0 },
    { id: 'mitla', carte: 'mitla', type: 'mcq', prompt: 'Quel décor couvre les palais de Mitla ?', options: ['Des mosaïques de pierre', 'Des coquillages peints', 'Des plaques de bronze', 'Des carreaux de faïence'], answer: 0 },
    { id: 'consequence-declin', carte: 'mitla', type: 'mcq', prompt: 'Quelle est la conséquence, pour les Zapotèques, du déclin de leur grande ville ?', options: ['Ils se divisent en royaumes', 'Ils abandonnent leurs dieux', 'Ils deviennent des nomades', 'Ils s’installent en pays maya'], answer: 0 },
    { id: 'cocijo', carte: 'cocijo', type: 'mcq', prompt: 'De quoi Cocijo est-il le dieu ?', options: ['De la pluie', 'De la guerre', 'De la mort', 'Du soleil'], answer: 0 },
    { id: 'azteques', carte: 'guiengola', type: 'mcq', prompt: 'Contre quel empire les Zapotèques résistent-ils à Guiengola ?', options: ['L’Empire aztèque', 'L’Empire toltèque', 'L’Empire huari', 'L’Empire inca'], answer: 0 },
    { id: 'tombe7', carte: 'tombe7', type: 'mcq', prompt: 'Quel peuple a déposé le trésor de la tombe 7, découvert en 1932 ?', options: ['Les Mixtèques', 'Les Toltèques', 'Les Aztèques', 'Les Espagnols'], answer: 0 },
    { id: 'juarez', carte: 'aujourdhui', type: 'mcq', prompt: 'Quel président du XIXe siècle était zapotèque ?', options: ['Benito Juárez', 'Simón Bolívar', 'Antonio Sucre', 'Abraham Lincoln'], answer: 0 },
    { id: 'langue', carte: 'aujourdhui', type: 'tf', prompt: 'Plus aucune langue zapotèque n’est parlée aujourd’hui.', answer: false, explanation: 'Près d’un demi-million de personnes en parlent encore une.' },
    { id: 'espagnols', carte: 'chronologie', type: 'mcq', prompt: 'Quels Européens arrivent chez les Zapotèques en 1521 ?', options: ['Les Espagnols', 'Les Portugais', 'Les Français', 'Les Anglais'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de la grande ville zapotèque', 'Déclin de la grande ville zapotèque', 'Siège de Guiengola', 'Arrivée des Européens'] },
  ],

  recap: [
    'Vers −500, les Zapotèques fondent Monte Albán au-dessus de la vallée de Oaxaca',
    'Une des premières écritures d’Amérique et deux calendriers',
    'Après 800, des royaumes plus petits et le centre religieux de Mitla',
    'Résistance aux Aztèques, puis arrivée des Espagnols ; un peuple toujours vivant',
  ],
}
