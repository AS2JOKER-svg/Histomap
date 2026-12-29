/** Chapitre rédigé : Nigeria (1914 – 2020). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'unification',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Une colonie créée en 1914',
      body:
        "Les Britanniques prennent le contrôle de la région à la fin du XIXe siècle. En 1914, le gouverneur Frederick Lugard réunit le nord et le sud en une seule colonie : le Nigeria.",
      highlight: { value: '1914', label: 'naissance du Nigeria' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le Nigeria',
      years: [1960],
      caption: 'Le Nigeria à son indépendance, en 1960 : un immense pays qui va du golfe de Guinée au Sahel.',
    },
    {
      id: 'peuples',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Un pays aux nombreux peuples',
      body:
        "Pays le plus peuplé d'Afrique, le Nigeria compte plus de 250 groupes ethniques et plus de 500 langues. Les plus nombreux sont les Haoussas et les Peuls au nord, les Yorubas au sud-ouest et les Igbos au sud-est.",
    },
    {
      id: 'religions',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Un nord musulman, un sud chrétien',
      body:
        "Le nord, héritier du califat de Sokoto, est surtout musulman ; le sud est surtout chrétien. Les religions traditionnelles restent vivantes.",
    },
    {
      id: 'independance',
      tier: 1,
      type: 'text',
      kicker: 'Indépendance',
      title: 'L’indépendance',
      body:
        "Le Nigeria devient indépendant le 1er octobre 1960. Mais dès 1966, deux coups d'État militaires renversent les gouvernements successifs.",
    },
    {
      id: 'biafra',
      tier: 1,
      type: 'war',
      nom: 'Guerre du Biafra',
      annee: 1967,
      adversaires: ['République du Biafra (Odumegwu Ojukwu)'],
      allies: ['Gouvernement fédéral du Nigeria'],
      vainqueur: 'Gouvernement fédéral',
      consequences:
        "Après des massacres d'Igbos dans le nord, le sud-est fait sécession. Le blocus du Biafra provoque une terrible famine, cause de la plupart des morts : la guerre fait entre 500 000 et 2 millions de morts selon les estimations.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le Nigeria en dates',
      items: [
        { year: 1914, label: 'Création de la colonie' },
        { year: 1960, label: 'Indépendance' },
        { year: 1967, label: 'Guerre du Biafra' },
        { year: 1991, label: 'Abuja remplace Lagos comme capitale' },
        { year: 1999, label: 'Retour des civils au pouvoir' },
      ],
    },
    {
      id: 'militaires',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Les militaires au pouvoir',
      body:
        "Les militaires gouvernent la plus grande partie du temps jusqu'en 1999. Depuis, les présidents sont des civils élus ; en 2015, pour la première fois, un président sortant est battu dans les urnes.",
    },
    {
      id: 'petrole',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le pétrole',
      body:
        "Depuis les années 1970, le pétrole du delta du Niger fournit l'essentiel des exportations. Mais sa production pollue la région et provoque des conflits locaux.",
    },

    // ── Niveau 2 ──
    {
      id: 'achebe',
      tier: 2,
      type: 'person',
      nom: 'Chinua Achebe',
      role: 'Écrivain',
      dates: '1930 – 2013',
      description: "Son roman Le monde s'effondre (1958), qui raconte l'arrivée des colonisateurs dans un village igbo, est l'un des livres africains les plus lus au monde.",
    },
    {
      id: 'fela',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Fela Kuti et l’afrobeat',
      body:
        "Le musicien Fela Kuti crée l'afrobeat, un mélange de musiques yorubas, de jazz et de funk. Ses chansons critiquent les régimes militaires.",
    },
    {
      id: 'boko-haram',
      tier: 2,
      type: 'text',
      kicker: 'Guerre',
      title: 'Boko Haram',
      body:
        "Depuis 2009, le groupe djihadiste Boko Haram multiplie attentats, massacres et enlèvements dans le nord-est, comme celui de 276 lycéennes à Chibok en 2014.",
    },
    {
      id: 'nollywood',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Nollywood',
      body:
        "L'industrie du cinéma nigérian, surnommée Nollywood, produit chaque année des centaines de films regardés dans toute l'Afrique.",
    },
    {
      id: 'nom',
      tier: 2,
      type: 'text',
      kicker: 'Mots',
      title: 'D’où vient le nom ?',
      body:
        "Le nom « Nigeria », tiré du fleuve Niger, a été proposé en 1897 par la journaliste britannique Flora Shaw.",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'chronologie', type: 'mcq', prompt: 'Quelle est la capitale du Nigeria depuis 1991 ?', options: ['Abuja', 'Lagos', 'Kano', 'Ibadan'], answer: 0 },
    { id: 'lagos', carte: 'chronologie', type: 'mcq', prompt: 'Quelle était la capitale du Nigeria avant 1991 ?', options: ['Lagos', 'Ibadan', 'Kano', 'Enugu'], answer: 0 },
    { id: 'colonisateur', carte: 'unification', type: 'mcq', prompt: 'Quel pays colonise le Nigeria à la fin du XIXe siècle ?', options: ['Le Royaume-Uni', 'La France', 'Le Portugal', 'L’Allemagne'], answer: 0 },
    { id: 'creation', carte: 'unification', type: 'mcq', prompt: 'En quelle année le nord et le sud sont-ils réunis en une seule colonie ?', options: ['1914', '1897', '1906', '1922'], answer: 0 },
    { id: 'fleuve', carte: 'nom', type: 'mcq', prompt: 'D’où vient le nom « Nigeria », proposé en 1897 ?', options: ['Du nom d’un fleuve', 'Du nom d’une ville', 'Du nom d’un explorateur', 'Du nom d’un ancien royaume'], answer: 0, explanation: 'La journaliste Flora Shaw le propose, à partir du nom du Niger.' },
    { id: 'peuple', carte: 'peuples', type: 'tf', prompt: 'L’Égypte est plus peuplée que le Nigeria.', answer: false, explanation: 'Le Nigeria est le pays le plus peuplé d’Afrique.' },
    { id: 'nord', carte: 'religions', type: 'mcq', prompt: 'Quelle est la religion majoritaire dans le nord du Nigeria ?', options: ['L’islam', 'Le vodun', 'Le judaïsme', 'Le christianisme'], answer: 0 },
    { id: 'yorubas', carte: 'peuples', type: 'mcq', prompt: 'Quel peuple vit surtout dans le sud-ouest du Nigeria ?', options: ['Les Yorubas', 'Les Igbos', 'Les Peuls', 'Les Tiv'], answer: 0 },
    { id: 'independance', carte: 'independance', type: 'mcq', prompt: 'En quelle année le Nigeria devient-il indépendant ?', options: ['1960', '1948', '1957', '1975'], answer: 0 },
    { id: 'biafra', carte: 'biafra', type: 'mcq', prompt: 'Comment s’appelle la région qui fait sécession en 1967 ?', options: ['Le Biafra', 'Le Katanga', 'Le Darfour', 'Le Sahel'], answer: 0 },
    { id: 'famine', carte: 'biafra', type: 'tf', prompt: 'Pendant la guerre civile commencée en 1967, la famine cause la plupart des morts.', answer: true },
    { id: 'civils', carte: 'militaires', type: 'mcq', prompt: 'En 2020, depuis quelle année des civils élus gouvernent-ils le Nigeria sans interruption ?', options: ['1999', '1988', '1992', '2007'], answer: 0 },
    { id: 'petrole', carte: 'petrole', type: 'mcq', prompt: 'Quelle ressource fournit l’essentiel des exportations du Nigeria depuis les années 1970 ?', options: ['Le pétrole', 'Le caoutchouc', 'Le cuivre', 'Le cacao'], answer: 0 },
    { id: 'effet-delta', carte: 'petrole', type: 'mcq', prompt: 'Quelles conséquences la principale ressource exportée a-t-elle dans la région qui la produit ?', options: ['De la pollution et des conflits', 'Une forte baisse de la population', 'Des inondations et des séismes', 'La disparition des petits ports'], answer: 0 },
    { id: 'achebe', carte: 'achebe', type: 'mcq', prompt: 'Qui a écrit Le monde s’effondre ?', options: ['Chinua Achebe', 'Wole Soyinka', 'Léopold Sédar Senghor', 'Fela Kuti'], answer: 0 },
    { id: 'boko', carte: 'boko-haram', type: 'mcq', prompt: 'Quel groupe djihadiste enlève 276 lycéennes à Chibok en 2014 ?', options: ['Boko Haram', 'Al-Shabaab', 'Le GIA', 'Les Talibans'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'biafra', 'militaires'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Réunion du nord et du sud en une colonie', 'Indépendance du Nigeria', 'Sécession du sud-est', 'Première défaite électorale d’un président sortant'] },
  ],

  recap: [
    '1914 : les Britanniques réunissent le nord et le sud en une colonie, le Nigeria',
    'Un pays aux centaines de peuples, musulman au nord et chrétien au sud',
    'Indépendance (1960), coups d’État et guerre du Biafra (1967-1970)',
    'Pétrole, retour des civils (1999), Boko Haram dans le nord-est',
  ],
}
