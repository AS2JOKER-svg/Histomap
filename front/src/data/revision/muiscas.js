/** Chapitre rédigé : Confédération muisca (vers 800 – 1540). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'plateaux',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Les hauts plateaux de Colombie',
      body:
        "Les Muiscas vivent sur les hauts plateaux froids des Andes, autour de l'actuelle Bogotá, en Colombie. Ils cultivent le maïs, la pomme de terre et le quinoa.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le pays muisca',
      years: [1492],
      caption: 'Vers 1492, les Muiscas occupent les hauts plateaux de la cordillère orientale des Andes.',
    },
    {
      id: 'zipazaque',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le zipa et le zaque',
      body:
        "Les Muiscas sont organisés en chefferies. Au XVe siècle, deux grands chefs rivaux les dominent : le zipa, à Bacatá, au sud, et le zaque, à Hunza, au nord.",
    },
    {
      id: 'sel',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le sel et les émeraudes',
      body:
        "Les Muiscas tirent leur richesse du sel, qu'ils extraient de mines comme celle de Zipaquirá, et des émeraudes. Ils les échangent contre l'or et le coton des peuples des basses terres.",
    },
    {
      id: 'guatavita',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'La cérémonie du lac Guatavita',
      body:
        "Selon un récit espagnol, le nouveau chef, couvert de poudre d'or, partait sur un radeau jeter des offrandes d'or et d'émeraudes au milieu du lac sacré de Guatavita.",
    },
    {
      id: 'eldorado',
      tier: 1,
      type: 'text',
      kicker: 'Légende',
      title: 'L’Eldorado',
      body:
        "Ce récit fait naître chez les Européens la légende de l'Eldorado, « l'homme doré », puis d'une cité d'or. Pendant des siècles, des explorateurs la cherchent en vain.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Muiscas en dates',
      items: [
        { year: 800, label: 'Débuts de la culture muisca' },
        { year: 1490, label: 'Bataille de Chocontá' },
        { year: 1537, label: 'Arrivée des Espagnols' },
        { year: 1538, label: 'Fondation de Bogotá' },
        { year: 1540, label: 'Exécution du dernier zaque' },
      ],
    },
    {
      id: 'conquete',
      tier: 1,
      type: 'war',
      nom: 'Conquête espagnole des Muiscas',
      annee: 1537,
      adversaires: ['Conquistadors espagnols (Gonzalo Jiménez de Quesada)'],
      allies: ['Muiscas'],
      vainqueur: 'Espagne',
      consequences:
        "Divisés entre le zipa et le zaque, les Muiscas ne parviennent pas à s'unir contre quelques centaines d'Espagnols, qui pillent leurs sanctuaires et prennent leurs terres. Le dernier zaque est exécuté en 1540.",
    },
    {
      id: 'bogota',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Bogotá',
      body:
        "En 1538, les Espagnols fondent Santa Fe de Bogotá. Le nom de la capitale de la Colombie vient de Bacatá, le domaine du zipa.",
    },

    // ── Niveau 2 ──
    {
      id: 'radeau',
      tier: 2,
      type: 'text',
      kicker: 'Art',
      title: 'Le radeau d’or',
      body:
        "En 1969, on découvre dans une grotte une petite sculpture d'or représentant un chef sur un radeau, entouré de compagnons. Elle est exposée au musée de l'Or de Bogotá.",
    },
    {
      id: 'chocconta',
      tier: 2,
      type: 'war',
      nom: 'Bataille de Chocontá',
      annee: 1490,
      adversaires: ['Le zaque de Hunza'],
      allies: ['Le zipa de Bacatá'],
      vainqueur: 'Indécis',
      consequences: "Le zipa et le zaque meurent tous les deux dans la bataille. La rivalité entre le sud et le nord continue jusqu'à l'arrivée des Espagnols.",
    },
    {
      id: 'bochica',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Bochica',
      body:
        "Selon les mythes muiscas, le sage Bochica, venu de l'est, enseigne le tissage et les lois, et ouvre la chute du Tequendama pour sauver la plaine d'une inondation.",
    },
    {
      id: 'heritage',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'L’héritage par la sœur',
      body:
        "Chez les Muiscas, le pouvoir d'un chef passe souvent non pas à son fils, mais au fils de sa sœur.",
    },
    {
      id: 'cathedrale',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'La cathédrale de sel',
      body:
        "Dans l'ancienne mine de sel de Zipaquirá, exploitée depuis l'époque muisca, une cathédrale souterraine a été creusée au XXe siècle.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'plateaux', type: 'mcq', prompt: 'Dans quel pays actuel vivaient les Muiscas ?', options: ['La Colombie', 'Le Venezuela', 'Le Mexique', 'Le Pérou'], answer: 0 },
    { id: 'milieu', carte: 'plateaux', type: 'mcq', prompt: 'Où vivent les Muiscas ?', options: ['Sur de hauts plateaux froids', 'Dans la forêt amazonienne', 'Sur des îles tropicales', 'Dans un désert au bord de la mer'], answer: 0 },
    { id: 'chefs', carte: 'zipazaque', type: 'mcq', prompt: 'Comment s’appellent les deux grands chefs muiscas ?', options: ['Le zipa et le zaque', 'Le khan et le vizir', 'Le lonko et le toqui', 'Le sapa inca et la coya'], answer: 0 },
    { id: 'bacata', carte: 'zipazaque', type: 'mcq', prompt: 'Où réside le grand chef muisca du nord ?', options: ['À Hunza', 'À Cuzco', 'À Tula', 'À Chan Chan'], answer: 0 },
    { id: 'sel', carte: 'sel', type: 'mcq', prompt: 'Que tirent les Muiscas de la mine de Zipaquirá ?', options: ['Du sel', 'Du fer', 'De l’or', 'Du cuivre'], answer: 0 },
    { id: 'pierres', carte: 'sel', type: 'mcq', prompt: 'Quelles pierres précieuses font la richesse des Muiscas ?', options: ['Les émeraudes', 'Les diamants', 'Les rubis', 'Les saphirs'], answer: 0 },
    { id: 'guatavita', carte: 'guatavita', type: 'mcq', prompt: 'Selon un récit espagnol, que fait le nouveau chef muisca au lac Guatavita ?', options: ['Il y jette des offrandes d’or', 'Il y pêche un poisson sacré', 'Il y jette ses armes de guerre', 'Il y fait bâtir un temple'], answer: 0 },
    { id: 'eldorado', carte: 'eldorado', type: 'mcq', prompt: 'Quelle légende naît chez les Européens d’un récit sur les chefs muiscas ?', options: ['L’Eldorado', 'L’Atlantide', 'La fontaine de Jouvence', 'Le Graal'], answer: 0 },
    { id: 'radeau', carte: 'radeau', type: 'mcq', prompt: 'Que représente la célèbre sculpture muisca découverte dans une grotte en 1969 ?', options: ['Un chef sur un radeau', 'Un condor en plein vol', 'Un temple au bord d’un lac', 'Un jaguar qui attaque un homme'], answer: 0 },
    { id: 'chocconta', carte: 'chocconta', type: 'tf', prompt: 'Vers 1490, les deux grands chefs muiscas meurent dans la même bataille.', answer: true },
    { id: 'conquistador', carte: 'conquete', type: 'mcq', prompt: 'Quel conquistador soumet les Muiscas ?', options: ['Gonzalo Jiménez de Quesada', 'Francisco Vásquez de Coronado', 'Vasco Núñez de Balboa', 'Juan Ponce de León'], answer: 0 },
    { id: 'bogota', carte: 'bogota', type: 'mcq', prompt: 'Quelle ville les Espagnols fondent-ils en 1538 en pays muisca ?', options: ['Bogotá', 'Quito', 'Caracas', 'Lima'], answer: 0 },
    { id: 'divises', carte: 'conquete', type: 'tf', prompt: 'Les Muiscas s’unissent pour combattre les Espagnols.', answer: false, explanation: 'Divisés entre deux grands chefs, ils ne parviennent pas à s’unir.' },
    { id: 'bochica', carte: 'bochica', type: 'mcq', prompt: 'Qui est Bochica dans les mythes muiscas ?', options: ['Un sage qui enseigne les lois', 'Un géant qui garde les mines', 'Un chef qui trahit les siens', 'Un guerrier qui vole le feu'], answer: 0 },
    { id: 'cathedrale', carte: 'cathedrale', type: 'mcq', prompt: 'Qu’a-t-on creusé au XXe siècle dans l’ancienne mine de Zipaquirá ?', options: ['Une cathédrale', 'Une cave à vin', 'Un abri antiaérien', 'Une prison'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Débuts de la culture muisca', 'Bataille de Chocontá', 'Arrivée des Espagnols', 'Exécution du dernier grand chef muisca'] },
    { id: 'pourquoi-echanges', carte: 'sel', type: 'mcq', prompt: 'Pourquoi les Muiscas échangent-ils avec les peuples des basses terres ?', options: ['Pour obtenir de l’or et du coton', 'Pour obtenir de la laine de lama', 'Pour obtenir du fer et du charbon', 'Pour obtenir du blé et du vin'], answer: 0 },
  ],

  recap: [
    'Les Muiscas, peuple des hauts plateaux de Colombie, autour de Bogotá',
    'Deux grands chefs rivaux : le zipa au sud, le zaque au nord',
    'Sel, émeraudes, or ; la cérémonie de Guatavita et la légende de l’Eldorado',
    '1537-1540 : conquête espagnole ; fondation de Bogotá',
  ],
}
