/** Chapitre rédigé : Allemagne (1871 – aujourd'hui). */
export default {
  readingTime: 6,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'unification',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: "L'unité par le « fer et le sang »",
      body:
        "Avant 1871, l'Allemagne est divisée en dizaines d'États. La Prusse les rassemble après trois guerres victorieuses : contre le Danemark (1864), l'Autriche (1866) et la France (1870-1871). Le 18 janvier 1871, le roi de Prusse Guillaume Ier est proclamé empereur allemand dans la galerie des Glaces du château de Versailles.",
      highlight: { value: '1871', label: "naissance de l'Empire allemand" },
    },
    {
      id: 'bismarck',
      tier: 1,
      type: 'person',
      nom: 'Otto von Bismarck',
      role: 'Chancelier, le « Chancelier de fer »',
      dates: '1815 – 1898 (chancelier 1871 – 1890)',
      description:
        "Ministre-président de Prusse, il réalise l'unité allemande par la guerre et la diplomatie. Chancelier de l'Empire, il crée dans les années 1880 les premières assurances sociales pour les ouvriers : maladie, accidents du travail, vieillesse.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Des frontières qui bougent',
      years: [1914, 1920, 2000],
      caption:
        "Compare : en 1920, l'Allemagne vaincue a perdu l'Alsace-Moselle, une partie de l'Est et toutes ses colonies ; l'Allemagne réunifiée d'aujourd'hui est plus petite encore.",
    },
    {
      id: 'weimar',
      tier: 1,
      type: 'text',
      kicker: 'Crise',
      title: 'Défaite et république fragile',
      body:
        "Vaincue en 1918, l'Allemagne devient une république, dite « de Weimar ». Le traité de Versailles (1919) lui impose de lourdes réparations et limite son armée à 100 000 hommes. Beaucoup d'Allemands le vivent comme une humiliation. L'inflation de 1923, puis la crise de 1929 et ses millions de chômeurs affaiblissent le régime.",
      highlight: { value: '1919', label: 'traité de Versailles' },
    },
    {
      id: 'nazisme',
      tier: 1,
      type: 'dates',
      kicker: 'Pouvoir',
      title: 'Le IIIe Reich, une dictature',
      items: [
        { year: 1933, label: 'Hitler est nommé chancelier par le président Hindenburg' },
        { year: 1933, label: 'Fin des libertés, parti unique, premiers camps de concentration' },
        { year: 1935, label: 'Lois de Nuremberg : les Juifs perdent leurs droits de citoyens' },
        { year: 1938, label: "Annexion de l'Autriche ; pogrom de la « Nuit de cristal »" },
      ],
    },
    {
      id: 'guerre',
      tier: 1,
      type: 'war',
      nom: 'Seconde Guerre mondiale',
      annee: 1939,
      adversaires: ['Royaume-Uni', 'France', 'URSS (à partir de 1941)', 'États-Unis (à partir de 1941)'],
      allies: ['Italie', 'Japon'],
      vainqueur: 'Les Alliés',
      consequences:
        "L'invasion de la Pologne, le 1er septembre 1939, déclenche la guerre. Après de grandes victoires, l'Allemagne recule à partir de 1943. Elle capitule sans condition le 8 mai 1945 ; le pays est en ruines et occupé.",
    },
    {
      id: 'shoah',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Crise',
      value: '≈ 6 millions',
      label: "de Juifs d'Europe assassinés par les nazis : la Shoah",
      caption:
        "Ghettos, fusillades de masse, puis centres de mise à mort comme Auschwitz-Birkenau : c'est un génocide, l'extermination planifiée d'un peuple. Les Roms et les personnes handicapées sont aussi victimes de massacres.",
    },
    {
      id: 'division',
      tier: 1,
      type: 'dates',
      kicker: 'Fluctuations',
      title: 'Divisée puis réunifiée',
      items: [
        { year: 1949, label: "Naissance de la RFA (à l'Ouest) et de la RDA communiste (à l'Est)" },
        { year: 1961, label: 'Construction du mur de Berlin' },
        { year: 1989, label: 'Chute du mur, le 9 novembre' },
        { year: 1990, label: 'Réunification, le 3 octobre' },
      ],
    },
    {
      id: 'europe',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: "Une puissance pacifique au cœur de l'Europe",
      body:
        "Grâce au « miracle économique » des années 1950, la RFA se relève très vite. Elle participe à la fondation de la Communauté européenne en 1957. Aujourd'hui, l'Allemagne est la première économie d'Europe. Angela Merkel, première femme chancelière, la dirige de 2005 à 2021.",
      highlight: { value: '2005 – 2021', label: "Angela Merkel chancelière" },
    },

    // ── Niveau 2 ──
    {
      id: 'marx',
      tier: 2,
      type: 'person',
      nom: 'Karl Marx',
      role: 'Philosophe et économiste',
      dates: '1818 – 1883',
      description:
        "Né en Rhénanie, il écrit avec Friedrich Engels le « Manifeste du parti communiste » (1848), puis « Le Capital » (1867). Ses idées inspireront les révolutions communistes du XXe siècle.",
    },
    {
      id: 'sciences',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Un pays de savants et d’ingénieurs',
      body:
        "Carl Benz fait breveter l'une des premières automobiles en 1886. Wilhelm Röntgen découvre les rayons X en 1895 et reçoit le premier prix Nobel de physique (1901). L'industrie chimique allemande (Bayer, BASF) devient la première du monde.",
    },
    {
      id: 'einstein',
      tier: 2,
      type: 'person',
      nom: 'Albert Einstein',
      role: 'Physicien',
      dates: '1879 – 1955',
      description:
        "Ses théories de la relativité (1905 et 1915) changent notre vision de l'espace et du temps. Prix Nobel de physique en 1921, il est juif et quitte l'Allemagne nazie en 1933 pour les États-Unis.",
    },
    {
      id: 'scholl',
      tier: 2,
      type: 'person',
      nom: 'Sophie Scholl',
      role: 'Étudiante, résistante au nazisme',
      dates: '1921 – 1943',
      description:
        "Membre du groupe de la « Rose blanche », elle distribue des tracts contre Hitler à l'université de Munich. Arrêtée en février 1943, elle est condamnée à mort et exécutée à 21 ans.",
    },
    {
      id: 'memoire',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le devoir de mémoire',
      body:
        "Après 1945, l'Allemagne reconnaît les crimes du nazisme. En 1970, le chancelier Willy Brandt s'agenouille devant le monument aux héros du ghetto de Varsovie. Au centre de Berlin, un grand mémorial aux Juifs assassinés d'Europe est inauguré en 2005.",
    },
  ],

  quiz: [
    { id: 'unification', carte: 'unification', type: 'mcq', prompt: 'En quelle année naît l’Empire allemand ?', options: ['1871', '1848', '1815', '1918'], answer: 0 },
    { id: 'cause-unite', carte: 'unification', type: 'mcq', prompt: 'Grâce à quoi la Prusse rassemble-t-elle les États allemands ?', options: ['À trois guerres victorieuses', 'À un vote de tous les Allemands', 'À l’achat des petits royaumes', 'À un mariage entre dynasties'], answer: 0 },
    { id: 'versailles-1871', carte: 'unification', type: 'mcq', prompt: 'Où l’Empire allemand est-il proclamé ?', options: ['Au château de Versailles', 'Au château de Berlin', 'À la cathédrale de Cologne', 'Au palais de Schönbrunn'], answer: 0 },
    { id: 'bismarck', carte: 'bismarck', type: 'mcq', prompt: 'Quel homme politique surnomme-t-on le « Chancelier de fer » ?', options: ['Otto von Bismarck', 'Paul von Hindenburg', 'Konrad Adenauer', 'Willy Brandt'], answer: 0 },
    { id: 'assurances', carte: 'bismarck', type: 'tf', prompt: 'Bismarck crée les premières assurances sociales pour les ouvriers.', answer: true },
    { id: 'weimar', carte: 'weimar', type: 'mcq', prompt: 'Quel nom donne-t-on à la république allemande née après la défaite de 1918 ?', options: ['La république de Weimar', 'La république de Bonn', 'La république de Berlin', 'La Confédération du Rhin'], answer: 0 },
    { id: 'traite', carte: 'weimar', type: 'mcq', prompt: 'Quel traité de 1919 impose de lourdes conditions à l’Allemagne vaincue ?', options: ['Le traité de Versailles', 'Le traité de Francfort', 'Le traité de Trianon', 'Le traité de Brest-Litovsk'], answer: 0 },
    { id: 'cause-crise', carte: 'weimar', type: 'mcq', prompt: 'Qu’est-ce qui affaiblit la jeune république allemande dans les années 1920 et 1930 ?', options: ['L’inflation, puis le chômage de masse', 'Le retour de l’empereur sur le trône', 'L’occupation du pays par l’armée russe', 'Une guerre perdue contre l’Autriche'], answer: 0 },
    { id: 'hitler', carte: 'nazisme', type: 'mcq', prompt: 'En quelle année Hitler devient-il chancelier ?', options: ['1933', '1929', '1939', '1923'], answer: 0 },
    { id: 'coup', carte: 'nazisme', type: 'tf', prompt: 'Hitler arrive au pouvoir grâce à un coup d’État réussi.', answer: false, explanation: 'Il est nommé chancelier par le président Hindenburg ; il détruit ensuite les libertés et installe une dictature.' },
    { id: 'cristal', carte: 'nazisme', type: 'mcq', prompt: 'Comment appelle-t-on le pogrom antisémite de novembre 1938 ?', options: ['La Nuit de cristal', 'La Nuit des longs couteaux', 'Le putsch de Munich', 'L’incendie du Reichstag'], answer: 0 },
    { id: 'pologne', carte: 'guerre', type: 'mcq', prompt: 'L’invasion de quel pays déclenche la Seconde Guerre mondiale en 1939 ?', options: ['La Pologne', 'La France', 'La Grèce', 'L’URSS'], answer: 0 },
    { id: 'shoah', carte: 'shoah', type: 'mcq', prompt: 'Qu’appelle-t-on la Shoah ?', options: ['Le génocide des Juifs d’Europe par les nazis', 'La répression des opposants politiques au nazisme', 'L’occupation de la France par l’armée allemande', 'Le jugement des chefs nazis après la guerre'], answer: 0, explanation: 'Environ 6 millions de Juifs d’Europe sont assassinés.' },
    { id: 'auschwitz', carte: 'shoah', type: 'mcq', prompt: 'Lequel de ces lieux a été un centre de mise à mort nazi ?', options: ['Auschwitz', 'Nuremberg', 'Potsdam', 'Berchtesgaden'], answer: 0 },
    { id: 'rda', carte: 'division', type: 'mcq', prompt: 'Après 1949, comment s’appelle l’Allemagne communiste ?', options: ['La RDA', 'La RFA', 'La Prusse', 'La Bavière'], answer: 0 },
    { id: 'mur', carte: 'division', type: 'mcq', prompt: 'En quelle année le mur de Berlin tombe-t-il ?', options: ['1989', '1961', '1990', '1945'], answer: 0 },
    { id: 'einstein', carte: 'einstein', type: 'mcq', prompt: 'Quelle théorie Albert Einstein a-t-il formulée ?', options: ['La relativité', 'L’évolution', 'La psychanalyse', 'La dérive des continents'], answer: 0 },
    { id: 'marx', carte: 'marx', type: 'mcq', prompt: 'Quel texte Karl Marx écrit-il avec Engels en 1848 ?', options: ['Le Manifeste du parti communiste', 'Discours à la nation allemande', 'Critique de la raison pure', 'Ainsi parlait Zarathoustra'], answer: 0 },
    { id: 'scholl', carte: 'scholl', type: 'tf', prompt: 'Sophie Scholl est une résistante allemande au nazisme.', answer: true },
    { id: 'merkel', carte: 'europe', type: 'mcq', prompt: 'Qui est la première femme chancelière d’Allemagne ?', options: ['Angela Merkel', 'Sophie Scholl', 'Rosa Luxemburg', 'Ursula von der Leyen'], answer: 0 },
    { id: 'ordre', carte: ['unification', 'nazisme', 'division'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Proclamation de l’Empire allemand', 'Hitler devient chancelier', 'Construction du mur de Berlin', 'Réunification de l’Allemagne'] },
  ],

  recap: [
    '1871 : Bismarck unifie l’Allemagne autour de la Prusse',
    'Défaite de 1918, république de Weimar fragile, puis dictature de Hitler (1933)',
    'Seconde Guerre mondiale et Shoah : environ 6 millions de Juifs assassinés',
    'Divisée en RFA et RDA (1949), réunifiée en 1990, moteur de l’Europe',
  ],
}
