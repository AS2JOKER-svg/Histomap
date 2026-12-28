/** Chapitre rédigé : Empire du Ghana (Wagadou), vers le VIe siècle – vers 1240. */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'wagadou',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Le Wagadou des Soninkés',
      body:
        "L'Empire du Ghana est fondé par les Soninkés, qui l'appellent Wagadou. Ses débuts sont mal connus : il existe sans doute dès le VIe ou le VIIe siècle, peut-être avant. Au VIIIe siècle, un savant de Bagdad, al-Fazari, le mentionne déjà comme le « pays de l'or ».",
      highlight: { value: 'VIIIe siècle', label: "première mention écrite, par al-Fazari" },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Aux portes du Sahara',
      years: [800, 1200],
      caption: "Le Ghana s'étend dans le Sahel, au sud de l'actuelle Mauritanie et à l'ouest de l'actuel Mali. Compare son étendue vers 800 et vers 1200.",
    },
    {
      id: 'nom',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Rien à voir avec le Ghana actuel ?',
      body:
        "« Ghana » était à l'origine un titre du roi, qui a fini par désigner tout le pays. L'État actuel du Ghana, situé bien plus au sud-est, sur le golfe de Guinée, a pris ce nom à son indépendance en 1957 en souvenir de cet ancien empire.",
      highlight: { value: '1957', label: "l'ancienne Gold Coast devient le Ghana" },
    },
    {
      id: 'or',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: "Le roi de l'or",
      body:
        "L'or ne vient pas du Ghana lui-même mais de régions plus au sud, comme le Bambouk. Le roi contrôle son passage vers le nord. Selon le géographe al-Bakri, toutes les pépites trouvées appartiennent au roi : les marchands n'ont droit qu'à la poudre d'or. Ainsi, l'or reste rare et précieux.",
    },
    {
      id: 'douane',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Société',
      value: '1 dinar',
      label: "d'or pour chaque charge d'âne de sel qui entre dans le pays",
      caption: "Selon al-Bakri, le roi taxe les marchandises : un dinar pour une charge de sel qui entre, deux dinars pour une charge qui sort. Le cuivre et les autres produits sont taxés aussi. Ces droits de douane font la richesse du royaume.",
    },
    {
      id: 'villes',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Une capitale, deux villes',
      body:
        "D'après al-Bakri, la capitale est formée de deux villes séparées d'environ dix kilomètres. L'une est habitée par les marchands musulmans venus d'Afrique du Nord, avec une douzaine de mosquées. L'autre est la ville du roi, qui garde la religion traditionnelle, entourée de bois sacrés.",
    },
    {
      id: 'al-bakri',
      tier: 1,
      type: 'person',
      nom: 'Al-Bakri',
      role: 'Géographe andalou',
      dates: 'vers 1014 – 1094',
      description: "Installé à Cordoue, il n'est jamais allé au Ghana. En 1068, il rédige une grande description du monde à partir des récits de marchands et de voyageurs. Son texte est la principale source sur l'Empire du Ghana et sur son roi Tunka Manin.",
    },
    {
      id: 'almoravides',
      tier: 1,
      type: 'war',
      nom: 'Offensive des Almoravides',
      annee: 1076,
      adversaires: ['Almoravides (Berbères musulmans du Sahara)'],
      allies: ['Royaume du Ghana'],
      vainqueur: 'Almoravides selon la tradition ; conquête discutée',
      consequences: "Les Almoravides prennent Aoudaghost, ville marchande soumise au Ghana, vers 1054. Selon des auteurs arabes plus tardifs, ils s'emparent de la capitale du Ghana vers 1076. Des historiens discutent aujourd'hui de cette conquête, mais le Ghana en sort affaibli.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'dates',
      kicker: 'Fin',
      title: "Du Ghana au Mali",
      items: [
        { year: 1054, label: 'Vers 1054 : les Almoravides prennent Aoudaghost' },
        { year: 1076, label: 'Vers 1076 : prise de la capitale selon la tradition' },
        { year: 1200, label: 'Vers 1200 : le royaume de Sosso domine la région' },
        { year: 1240, label: 'Vers 1240 : les restes du Ghana passent sous le contrôle du Mali' },
      ],
    },

    // ── Niveau 2 ──
    {
      id: 'cour',
      tier: 2,
      type: 'text',
      kicker: 'Apogée',
      title: 'Une cour couverte d’or',
      body:
        "Al-Bakri décrit les audiences du roi : il siège sous un pavillon, entouré de chevaux couverts d'étoffes d'or et de pages portant des boucliers et des épées décorés d'or. Même les chiens de garde portent des colliers d'or et d'argent ! Le roi pouvait, dit-il, réunir 200 000 guerriers.",
    },
    {
      id: 'bida',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'La légende du serpent Bida',
      body:
        "Selon une légende soninké, le serpent Bida protégeait le Wagadou et faisait pleuvoir l'or, en échange d'une jeune fille offerte chaque année. Un jour, un jeune homme tue le serpent pour sauver sa fiancée. Le pays est alors frappé par la sécheresse et les Soninkés se dispersent.",
    },
    {
      id: 'koumbi',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Koumbi Saleh, la capitale ?',
      body:
        "Dans le sud-est de la Mauritanie, les ruines de Koumbi Saleh sont fouillées depuis le début du XXe siècle : maisons de pierre, mosquée, cimetières. La plupart des historiens y voient la ville des marchands de la capitale du Ghana, mais la ville royale n'a jamais été retrouvée avec certitude.",
    },
    {
      id: 'tunka',
      tier: 2,
      type: 'person',
      nom: 'Tunka Manin',
      role: 'Roi du Ghana',
      dates: 'règne à partir de 1063',
      description: "Neveu du roi précédent, il hérite du trône car la succession passe par le fils de la sœur du roi. Al-Bakri le décrit comme un roi puissant et redouté. Il n'est pas musulman, mais plusieurs de ses ministres le sont.",
    },
    {
      id: 'islam',
      tier: 2,
      type: 'text',
      kicker: 'Monde',
      title: "L'islam arrive par les caravanes",
      body:
        "Les marchands musulmans apportent l'islam dans le Sahel. Le roi garde sa religion mais emploie des musulmans comme ministres, car ils savent écrire en arabe. Au XIIe siècle, selon des auteurs arabes, les souverains du Ghana sont devenus musulmans.",
    },
  ],

  quiz: [
    { id: 'peuple', carte: 'wagadou', type: 'mcq', prompt: 'Quel peuple fonde l’Empire du Ghana ?', options: ['Les Soninkés', 'Les Songhaï', 'Les Yorubas', 'Les Ashantis'], answer: 0 },
    { id: 'wagadou', carte: 'wagadou', type: 'mcq', prompt: 'Quel nom les fondateurs de l’Empire du Ghana donnent-ils à leur pays ?', options: ['Wagadou', 'Manden', 'Takrour', 'Kanem'], answer: 0 },
    { id: 'localisation', carte: 'carte', type: 'mcq', prompt: 'Dans quels pays actuels se trouvait l’Empire du Ghana ?', options: ['La Mauritanie et le Mali', 'Le Nigeria et le Cameroun', 'Le Niger et le Tchad', 'Le Togo et le Bénin'], answer: 0 },
    { id: 'meme-lieu', carte: 'nom', type: 'tf', prompt: 'L’État actuel du Ghana porte ce nom depuis le Moyen Âge.', answer: false, explanation: 'Il l’a pris à son indépendance, en 1957, en souvenir de l’ancien empire.' },
    { id: 'titre', carte: 'nom', type: 'mcq', prompt: 'Que désignait d’abord le mot « Ghana » ?', options: ['Un titre du roi', 'Un clan de marchands', 'Un dieu de la pluie', 'Un fleuve'], answer: 0 },
    { id: 'surnom', carte: 'wagadou', type: 'mcq', prompt: 'Comment un savant de Bagdad appelle-t-il déjà le Ghana au VIIIe siècle ?', options: ['Le pays de l’or', 'Le pays du sel', 'Le pays du cuivre', 'Le pays de l’ivoire'], answer: 0 },
    { id: 'pepites', carte: 'or', type: 'mcq', prompt: 'Selon un géographe du XIe siècle, à qui reviennent toutes les pépites trouvées ?', options: ['Au souverain', 'Aux marchands', 'Aux mineurs', 'Aux orfèvres'], answer: 0 },
    { id: 'origine-or', carte: 'or', type: 'tf', prompt: 'Les pépites qui passent par le Ghana viennent de régions situées plus au sud, comme le Bambouk.', answer: true },
    { id: 'douane', carte: 'douane', type: 'mcq', prompt: 'Grâce à quoi le royaume du Ghana s’enrichit-il ?', options: ['Les taxes sur le commerce', 'Le pillage des caravanes', 'La vente des récoltes', 'Les mines de cuivre'], answer: 0 },
    { id: 'bakri', carte: 'al-bakri', type: 'mcq', prompt: 'Quel géographe décrit le Ghana en 1068 ?', options: ['Al-Bakri', 'Ibn Battuta', 'Al-Idrissi', 'Ptolémée'], answer: 0 },
    { id: 'visite', carte: 'al-bakri', type: 'tf', prompt: 'Le géographe qui décrit le Ghana en 1068 a visité lui-même la capitale.', answer: false, explanation: 'Il vivait en Andalousie et s’appuyait sur les récits de marchands et de voyageurs.' },
    { id: 'villes', carte: 'villes', type: 'mcq', prompt: 'Qui habite la ville située à côté de celle du roi, dans la capitale du Ghana ?', options: ['Des marchands musulmans', 'Des soldats de la garde', 'Des paysans du fleuve', 'Des éleveurs de chevaux'], answer: 0 },
    { id: 'tunka', carte: 'tunka', type: 'mcq', prompt: 'Quel roi règne sur le Ghana à partir de 1063 ?', options: ['Tunka Manin', 'Mansa Moussa', 'Soundiata Keïta', 'Sonni Ali'], answer: 0 },
    { id: 'almoravides', carte: 'almoravides', type: 'mcq', prompt: 'Quel mouvement berbère musulman mène une offensive contre le Ghana au XIe siècle ?', options: ['Les Almoravides', 'Les Almohades', 'Les Mérinides', 'Les Abbassides'], answer: 0 },
    { id: 'koumbi', carte: 'koumbi', type: 'mcq', prompt: 'Quelles ruines sont souvent identifiées à une partie de la capitale du Ghana ?', options: ['Koumbi Saleh', 'Djenné-Djéno', 'Aoudaghost', 'Grand Zimbabwe'], answer: 0 },
    { id: 'bida', carte: 'bida', type: 'mcq', prompt: 'Dans une légende, quel animal protège le royaume du Ghana ?', options: ['Un serpent', 'Un lion', 'Un crocodile', 'Un éléphant'], answer: 0 },
    { id: 'successeur', carte: 'fin', type: 'mcq', prompt: 'Quel empire prend le contrôle de la région du Ghana vers 1240 ?', options: ['L’Empire du Mali', 'L’Empire songhaï', 'Le Kanem-Bornou', 'L’Empire du Monomotapa'], answer: 0 },
    { id: 'ordre', carte: ['wagadou', 'al-bakri', 'fin'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Première mention écrite du Ghana', 'Description du Ghana par un géographe d’Andalousie', 'Domination du royaume de Sosso', 'Passage sous le contrôle d’un empire voisin'] },
  ],

  recap: [
    'Le Wagadou des Soninkés, au sud de la Mauritanie et à l’ouest du Mali',
    "Le « pays de l'or » : le roi taxe le commerce de l'or et du sel",
    'Une capitale double, ville du roi et ville des marchands musulmans',
    'Affaibli au XIe siècle, il passe sous le contrôle du Mali vers 1240',
  ],
}
