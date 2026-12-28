/** Chapitre rédigé : Royaume d’Écosse (843 – 1707). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'alba',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Le royaume d’Alba',
      body:
        "Selon la tradition, Kenneth MacAlpin réunit vers 843 deux peuples du nord de la Grande-Bretagne, les Pictes et les Scots. Leur royaume, Alba, deviendra l'Écosse.",
      highlight: { value: 'vers 843', label: 'naissance du royaume' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’Écosse',
      years: [1000, 1600],
      caption: 'Compare : le royaume occupe le nord de la Grande-Bretagne, face à l’Angleterre.',
    },
    {
      id: 'wallace',
      tier: 1,
      type: 'text',
      kicker: 'Résistance',
      title: 'William Wallace',
      body:
        "À la fin du XIIIe siècle, le roi d'Angleterre Édouard Ier tente de soumettre l'Écosse. William Wallace prend la tête de la résistance et bat les Anglais à Stirling Bridge (1297), avant d'être capturé et exécuté.",
    },
    {
      id: 'bruce',
      tier: 1,
      type: 'person',
      nom: 'Robert Bruce',
      role: 'Roi d’Écosse',
      dates: 'règne 1306 – 1329',
      description:
        "Couronné en 1306, il mène une guérilla contre les Anglais puis les écrase à Bannockburn en 1314. En 1328, l'Angleterre reconnaît l'indépendance de l'Écosse.",
    },
    {
      id: 'bannockburn',
      tier: 1,
      type: 'war',
      nom: 'Guerres d’indépendance de l’Écosse',
      annee: 1296,
      adversaires: ['Royaume d’Angleterre'],
      allies: ['Écosse', 'France'],
      vainqueur: 'Écosse (indépendance reconnue en 1328)',
      consequences:
        "À Bannockburn (1314), les fantassins écossais armés de longues lances repoussent les chevaliers anglais. L'indépendance de l'Écosse est reconnue en 1328.",
    },
    {
      id: 'alliance',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'L’« Auld Alliance »',
      body:
        "Menacée par l'Angleterre, l'Écosse s'allie à la France dès 1295. Cette « vieille alliance » dure plus de deux siècles.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'L’Écosse en dates',
      items: [
        { year: 843, label: 'Kenneth MacAlpin' },
        { year: 1314, label: 'Bataille de Bannockburn' },
        { year: 1560, label: 'Réforme protestante' },
        { year: 1603, label: 'Union des couronnes' },
        { year: 1707, label: 'Acte d’Union' },
      ],
    },
    {
      id: 'marie',
      tier: 1,
      type: 'person',
      nom: 'Marie Stuart',
      role: 'Reine d’Écosse',
      dates: '1542 – 1587',
      description:
        "Reine catholique d'un pays devenu protestant en 1560, elle est forcée d'abdiquer et s'enfuit en Angleterre. Sa cousine Élisabeth Ire la fait emprisonner puis exécuter en 1587.",
    },
    {
      id: 'union',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'De l’union des couronnes à l’Acte d’Union',
      body:
        "En 1603, le fils de Marie Stuart, Jacques VI, devient aussi roi d'Angleterre. En 1707, les deux royaumes s'unissent pour former la Grande-Bretagne.",
    },

    // ── Niveau 2 ──
    {
      id: 'macbeth',
      tier: 2,
      type: 'text',
      kicker: 'Personnages',
      title: 'Le vrai Macbeth',
      body:
        "Macbeth, le héros de la tragédie de Shakespeare, a vraiment régné sur l'Écosse de 1040 à 1057. La pièce prend de grandes libertés avec l'histoire.",
    },
    {
      id: 'knox',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'John Knox et la Réforme',
      body:
        "En 1560, sous l'influence du prédicateur John Knox, l'Écosse adopte le protestantisme. Son Église est dirigée par des assemblées plutôt que par des évêques.",
    },
    {
      id: 'pierre',
      tier: 2,
      type: 'text',
      kicker: 'Symboles',
      title: 'La pierre du destin',
      body:
        "Les rois d'Écosse étaient couronnés sur une pierre sacrée, emportée par les Anglais en 1296. Elle n'a été rendue à l'Écosse qu'en 1996.",
    },
    {
      id: 'napier',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Les logarithmes',
      body:
        "Au début du XVIIe siècle, le mathématicien écossais John Napier invente les logarithmes, qui facilitent énormément les calculs des astronomes et des navigateurs.",
    },
    {
      id: 'clans',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Les clans des Highlands',
      body:
        "Dans les montagnes du nord, les Highlands, la société est organisée en clans dirigés par des chefs, et l'on parle gaélique. On y porte des tissus à carreaux, les tartans — l'idée d'un motif propre à chaque clan s'impose surtout au XIXe siècle.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'carte', type: 'mcq', prompt: 'Quelle partie de son île le royaume d’Écosse occupe-t-il ?', options: ['Le nord', 'Le sud', 'L’ouest', 'Le centre'], answer: 0 },
    { id: 'peuples', carte: 'alba', type: 'mcq', prompt: 'Selon la tradition, quels peuples s’unissent vers 843 pour former le royaume ?', options: ['Les Pictes et les Scots', 'Les Angles et les Saxons', 'Les Vikings et les Normands', 'Les Gallois et les Bretons'], answer: 0 },
    { id: 'ennemi', carte: 'wallace', type: 'mcq', prompt: 'Quel roi tente de soumettre l’Écosse à la fin du XIIIe siècle ?', options: ['Édouard Ier', 'Jean sans Terre', 'Frédéric II', 'Louis IX'], answer: 0, explanation: 'Les Écossais lui résistent pendant des années.' },
    { id: 'wallace', carte: 'wallace', type: 'mcq', prompt: 'Quel héros écossais est vainqueur à Stirling Bridge en 1297 ?', options: ['William Wallace', 'Robert Bruce', 'Kenneth MacAlpin', 'John Knox'], answer: 0 },
    { id: 'bannockburn', carte: 'bruce', type: 'mcq', prompt: 'Quelle grande victoire les Écossais remportent-ils en 1314 ?', options: ['Bannockburn', 'Otterburn', 'Falkirk', 'Flodden'], answer: 0 },
    { id: 'bruce', carte: 'bruce', type: 'mcq', prompt: 'Quel roi mène les Écossais à la victoire en 1314 ?', options: ['Robert Bruce', 'Kenneth MacAlpin', 'Jacques VI', 'Macbeth'], answer: 0 },
    { id: 'alliance', carte: 'alliance', type: 'mcq', prompt: 'Avec quel pays l’Écosse conclut-elle l’« Auld Alliance » ?', options: ['La France', 'L’Espagne', 'Le Danemark', 'L’Irlande'], answer: 0 },
    { id: 'pourquoi-alliance', carte: 'alliance', type: 'mcq', prompt: 'Pourquoi l’Écosse conclut-elle l’« Auld Alliance » en 1295 ?', options: ['Pour résister à l’Angleterre', 'Pour partir ensemble en croisade', 'Pour envahir ensemble la Norvège', 'Pour vendre sa laine en Flandre'], answer: 0, explanation: 'Menacée par ce puissant voisin, elle cherche un allié.' },
    { id: 'macbeth', carte: 'macbeth', type: 'tf', prompt: 'Macbeth est un roi imaginaire, inventé par Shakespeare.', answer: false, explanation: 'Il a vraiment régné sur l’Écosse, de 1040 à 1057 ; la pièce prend de grandes libertés avec l’histoire.' },
    { id: 'reforme', carte: 'knox', type: 'mcq', prompt: 'Quelle religion l’Écosse adopte-t-elle en 1560 ?', options: ['Le protestantisme', 'Le catholicisme romain', 'Le christianisme orthodoxe', 'Le judaïsme'], answer: 0 },
    { id: 'knox', carte: 'knox', type: 'mcq', prompt: 'Quel prédicateur influence les choix religieux de l’Écosse en 1560 ?', options: ['John Knox', 'John Wyclif', 'Thomas More', 'Thomas Becket'], answer: 0 },
    { id: 'marie', carte: 'marie', type: 'mcq', prompt: 'Quelle reine d’Écosse est exécutée en Angleterre en 1587 ?', options: ['Marie Stuart', 'Marie Tudor', 'Anne Boleyn', 'Jane Grey'], answer: 0 },
    { id: 'elisabeth', carte: 'marie', type: 'mcq', prompt: 'Qui fait exécuter la reine d’Écosse réfugiée en Angleterre ?', options: ['Sa cousine Élisabeth Ire', 'Son fils Jacques VI', 'Son beau-frère Henri III', 'Le roi d’Espagne Philippe II'], answer: 0 },
    { id: 'union', carte: 'union', type: 'mcq', prompt: 'Que se passe-t-il en 1603 pour le royaume d’Écosse ?', options: ['Il a le même roi que l’Angleterre', 'Il est conquis par l’Angleterre', 'Il devient une république', 'Il est partagé entre les chefs de clans'], answer: 0 },
    { id: '1707', carte: 'union', type: 'mcq', prompt: 'Que forment l’Écosse et l’Angleterre en 1707 ?', options: ['La Grande-Bretagne', 'Le Commonwealth', 'Les Provinces-Unies', 'La Nouvelle-Angleterre'], answer: 0 },
    { id: 'napier', carte: 'napier', type: 'mcq', prompt: 'Qu’invente le mathématicien écossais John Napier ?', options: ['Les logarithmes', 'Les fractions', 'Le télescope', 'La géométrie'], answer: 0 },
    { id: 'ordre', carte: ['alba', 'wallace', 'bruce', 'marie', 'union'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire de l’Écosse.', items: ['Naissance du royaume d’Alba', 'Bataille de Stirling Bridge', 'Reconnaissance de l’indépendance', 'Exécution d’une reine d’Écosse', 'Acte d’Union'] },
  ],

  recap: [
    'Vers 843, Kenneth MacAlpin unit Pictes et Scots : naissance de l’Écosse',
    'Guerres d’indépendance : Wallace, puis Robert Bruce à Bannockburn (1314)',
    'Auld Alliance avec la France ; Réforme protestante (1560) ; Marie Stuart',
    '1603 : union des couronnes ; 1707 : naissance de la Grande-Bretagne',
  ],
}
