/** Chapitre rédigé : Serbie médiévale (1166 – 1459). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'nemanja',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Stefan Nemanja',
      body:
        "Vers 1166, Stefan Nemanja unifie les terres serbes et fonde la dynastie des Nemanjić, qui règne pendant deux siècles. À la fin de sa vie, il devient moine.",
      highlight: { value: 'vers 1166', label: 'fondation de la dynastie Nemanjić' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'La Serbie médiévale',
      years: [1300],
      caption: 'Vers 1300, la Serbie s’étend dans le centre des Balkans.',
    },
    {
      id: 'sava',
      tier: 1,
      type: 'person',
      nom: 'Saint Sava',
      role: 'Premier archevêque serbe',
      dates: 'vers 1175 – 1236',
      description:
        "Fils de Stefan Nemanja, il devient moine au mont Athos. En 1219, il obtient l'autonomie de l'Église serbe, dont il est le premier archevêque, et fonde des écoles.",
    },
    {
      id: 'royaume',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le royaume',
      body:
        "En 1217, un autre fils de Nemanja, Étienne, est couronné roi : on l'appelle « le Premier Couronné ». La Serbie devient un royaume reconnu.",
    },
    {
      id: 'monasteres',
      tier: 1,
      type: 'text',
      kicker: 'Arts',
      title: 'Des monastères peints',
      body:
        "Les souverains serbes bâtissent de grands monastères, comme Studenica ou Sopoćani, dont les fresques comptent parmi les chefs-d'œuvre de l'art médiéval.",
    },
    {
      id: 'dusan',
      tier: 1,
      type: 'person',
      nom: 'Étienne Dušan',
      role: 'Empereur des Serbes',
      dates: 'règne 1331 – 1355',
      description:
        "Il conquiert une grande partie des Balkans sur les Byzantins, se fait couronner « empereur des Serbes et des Grecs » en 1346 et donne à son empire un code de lois.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'La Serbie médiévale en dates',
      items: [
        { year: 1166, label: 'Stefan Nemanja' },
        { year: 1219, label: 'Église serbe autonome' },
        { year: 1346, label: 'Dušan empereur' },
        { year: 1389, label: 'Bataille de Kosovo' },
        { year: 1459, label: 'Chute de Smederevo' },
      ],
    },
    {
      id: 'kosovo',
      tier: 1,
      type: 'war',
      nom: 'Bataille de Kosovo (1389)',
      annee: 1389,
      adversaires: ['Empire ottoman (Murad Ier)'],
      allies: ['Serbes et Bosniens (prince Lazar)'],
      vainqueur: 'Empire ottoman (victoire coûteuse)',
      consequences:
        "Le prince Lazar et le sultan Murad Ier sont tués. La Serbie devient vassale des Ottomans ; la bataille occupe une place centrale dans la mémoire serbe.",
    },
    {
      id: 'smederevo',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'La chute de Smederevo',
      body:
        "Les princes serbes résistent encore quelques décennies et bâtissent la forteresse de Smederevo, au bord du Danube, leur dernière capitale. Elle tombe aux mains des Ottomans en 1459.",
    },

    // ── Niveau 2 ──
    {
      id: 'argent',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Les mines d’argent',
      body:
        "Grâce à des mineurs venus de Saxe, la Serbie exploite de riches mines d'argent, comme Novo Brdo, et devient l'un des grands producteurs d'argent d'Europe.",
    },
    {
      id: 'raguse',
      tier: 2,
      type: 'text',
      kicker: 'Échanges',
      title: 'Raguse (Dubrovnik)',
      body:
        "La Serbie commerce beaucoup avec la république de Raguse, l'actuelle Dubrovnik, dont les marchands s'installent dans les villes minières.",
    },
    {
      id: 'hilandar',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le monastère de Hilandar',
      body:
        "En 1198, Stefan Nemanja, devenu moine, et son fils Sava fondent le monastère de Hilandar, au mont Athos, en Grèce. Il reste un grand centre de l'orthodoxie serbe.",
    },
    {
      id: 'ange',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'L’ange blanc',
      body:
        "La fresque de l'ange blanc du monastère de Mileševa, peinte vers 1235, est l'une des images les plus célèbres de l'art serbe.",
    },
    {
      id: 'vidovdan',
      tier: 2,
      type: 'text',
      kicker: 'Mémoire',
      title: 'Vidovdan',
      body:
        "La bataille de Kosovo est commémorée chaque 28 juin, le jour de la Saint-Guy (Vidovdan), et chantée par de nombreux poèmes épiques serbes.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'carte', type: 'mcq', prompt: 'Dans quelle région d’Europe se trouve la Serbie ?', options: ['Les Balkans', 'La Scandinavie', 'La péninsule Ibérique', 'Le Caucase'], answer: 0 },
    { id: 'fondateur', carte: 'nemanja', type: 'mcq', prompt: 'Qui unifie les terres serbes vers 1166 ?', options: ['Stefan Nemanja', 'Étienne Dušan', 'Georges Branković', 'Saint Sava'], answer: 0 },
    { id: 'sava', carte: 'sava', type: 'mcq', prompt: 'Qui obtient l’autonomie de l’Église serbe en 1219 ?', options: ['Saint Sava', 'Stefan Nemanja', 'Étienne Dušan', 'Lazar'], answer: 0 },
    { id: 'religion', carte: 'hilandar', type: 'mcq', prompt: 'À quelle Église les Serbes du Moyen Âge appartiennent-ils ?', options: ['À l’Église orthodoxe', 'À l’Église catholique', 'À l’Église arménienne', 'À l’Église nestorienne'], answer: 0 },
    { id: 'premier', carte: 'royaume', type: 'mcq', prompt: 'Quel surnom porte Étienne, roi de Serbie à partir de 1217 ?', options: ['Le Premier Couronné', 'Le Père du Peuple', 'Le Moine Guerrier', 'Le Lion de Serbie'], answer: 0 },
    { id: 'dusan', carte: 'dusan', type: 'mcq', prompt: 'Quel souverain se fait couronner empereur en 1346 ?', options: ['Étienne Dušan', 'Stefan Nemanja', 'Lazar', 'Milutin'], answer: 0 },
    { id: 'code', carte: 'dusan', type: 'tf', prompt: 'Au XIVe siècle, l’Empire serbe n’a pas encore de lois écrites.', answer: false, explanation: 'L’empereur couronné en 1346 lui donne un code de lois.' },
    { id: 'monasteres', carte: 'monasteres', type: 'mcq', prompt: 'Qu’est-ce qui rend célèbres les monastères serbes ?', options: ['Leurs fresques', 'Leurs bronzes', 'Leurs vitraux', 'Leurs statues'], answer: 0 },
    { id: 'hilandar', carte: 'hilandar', type: 'mcq', prompt: 'Où se trouve le monastère de Hilandar ?', options: ['Au mont Athos', 'Au mont Sinaï', 'À Constantinople', 'À Belgrade'], answer: 0 },
    { id: 'argent', carte: 'argent', type: 'mcq', prompt: 'Quel métal fait la richesse de la Serbie médiévale ?', options: ['L’argent', 'Le mercure', 'L’étain', 'Le fer'], answer: 0 },
    { id: 'kosovo', carte: 'kosovo', type: 'mcq', prompt: 'Contre qui les Serbes combattent-ils à Kosovo en 1389 ?', options: ['Les Ottomans', 'Les Hongrois', 'Les Byzantins', 'Les Mongols'], answer: 0 },
    { id: 'consequence-kosovo', carte: 'kosovo', type: 'mcq', prompt: 'Quelle conséquence la bataille de Kosovo a-t-elle pour la Serbie ?', options: ['Elle devient vassale du vainqueur', 'Elle se convertit au catholicisme', 'Elle est annexée la même année', 'Elle s’empare de Constantinople'], answer: 0 },
    { id: 'chefs', carte: 'kosovo', type: 'tf', prompt: 'À la bataille de Kosovo, les chefs des deux armées sont tués.', answer: true },
    { id: 'smederevo', carte: 'smederevo', type: 'mcq', prompt: 'Quelle est la dernière capitale de la Serbie médiévale ?', options: ['Smederevo', 'Belgrade', 'Skopje', 'Ras'], answer: 0 },
    { id: 'raguse', carte: 'raguse', type: 'mcq', prompt: 'Avec quelle république la Serbie commerce-t-elle beaucoup ?', options: ['Raguse', 'Florence', 'Novgorod', 'Amalfi'], answer: 0 },
    { id: 'vidovdan', carte: 'vidovdan', type: 'mcq', prompt: 'Comment s’appelle le jour de commémoration de la bataille de Kosovo ?', options: ['Vidovdan', 'Mitrovdan', 'Đurđevdan', 'Savindan'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire serbe.', items: ['Unification des terres serbes', 'Église serbe autonome', 'Couronnement d’un empereur', 'Chute de la dernière capitale'] },
    { id: 'studenica', carte: 'monasteres', type: 'mcq', prompt: 'Lequel de ces grands monastères a été bâti en Serbie ?', options: ['Studenica', 'Monte Cassino', 'Cluny', 'Rila'], answer: 0 },
    { id: 'smederevo-danube', carte: 'smederevo', type: 'mcq', prompt: 'Au bord de quel fleuve se trouve la dernière capitale de la Serbie médiévale ?', options: ['Le Danube', 'La Vistule', 'Le Dniepr', 'Le Rhin'], answer: 0 },
  ],

  recap: [
    'Vers 1166, Stefan Nemanja fonde la dynastie des Nemanjić',
    'Saint Sava fonde l’Église serbe (1219) ; des monastères aux célèbres fresques',
    'Apogée sous Étienne Dušan, empereur en 1346',
    'Bataille de Kosovo (1389), puis chute de Smederevo (1459)',
  ],
}
