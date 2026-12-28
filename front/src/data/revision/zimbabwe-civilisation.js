/** Chapitre rédigé : Grand Zimbabwe (≈ 1100 – 1450). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'maisons-pierre',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Les « maisons de pierre »',
      body:
        "Sur un plateau du sud-est de l'actuel Zimbabwe, des ancêtres des Shona s'installent vers le XIe siècle. À partir du XIIIe siècle, ils bâtissent en pierre une véritable capitale. En langue shona, « zimbabwe » signifierait « maisons de pierre ».",
      highlight: { value: 'XIIIe – XVe s.', label: 'grande époque des constructions en pierre' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: "Un royaume entre deux fleuves",
      years: [1300, 1400],
      caption: "Le royaume contrôle le plateau situé entre le Zambèze au nord et le Limpopo au sud, une région riche en or et en pâturages.",
    },
    {
      id: 'enceinte',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Culture',
      value: '≈ 11 m',
      label: 'de haut pour le mur de la Grande Enceinte',
      caption: "Ce mur de granit d'environ 250 m de long est monté à sec : les blocs taillés tiennent ensemble sans aucun mortier. À l'intérieur se dresse une tour conique pleine d'environ 10 m.",
    },
    {
      id: 'trois-ensembles',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Une colline, une enceinte, une vallée',
      body:
        "Le site comprend trois ensembles : le complexe de la Colline, sans doute la résidence du roi et un lieu religieux ; la Grande Enceinte, peut-être réservée à l'élite ; et les ruines de la Vallée, où vivait une partie de la population, dans des maisons de terre.",
    },
    {
      id: 'population',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Apogée',
      value: '≈ 10 000',
      label: "habitants au XIVe siècle, peut-être plus selon les estimations",
      caption: "C'est la plus grande ville d'Afrique australe avant la colonisation. Des estimations anciennes allaient jusqu'à 18 000 ou 20 000 habitants, mais des travaux récents concluent qu'elle n'a sans doute pas dépassé 10 000.",
    },
    {
      id: 'commerce',
      tier: 1,
      type: 'text',
      kicker: 'Monde',
      title: "De l'or contre des porcelaines",
      body:
        "Les élites contrôlent le commerce de l'or et de l'ivoire, envoyés vers les ports swahilis de l'océan Indien, comme Sofala et Kilwa. Les fouilles ont livré en échange des perles de verre venues d'Inde, des céramiques de Perse et des céladons de Chine.",
    },
    {
      id: 'oiseaux',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les oiseaux de stéatite',
      body:
        "Huit oiseaux sculptés dans de la stéatite (une pierre tendre) ont été retrouvés, surtout sur la Colline. Ils sont peut-être liés au culte des ancêtres royaux. L'un d'eux figure aujourd'hui sur le drapeau du Zimbabwe.",
    },
    {
      id: 'abandon',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Un abandon progressif',
      body:
        "Vers le milieu du XVe siècle, la ville se vide. Les historiens avancent plusieurs explications : sols, bois et pâturages épuisés, et déplacement des routes de l'or vers le nord. Le pouvoir passe au royaume du Mutapa, au nord, et à celui de Khami (Torwa), au sud-ouest.",
      highlight: { value: '≈ 1450', label: 'abandon de la capitale' },
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Durée',
      title: "Quatre siècles d'histoire",
      items: [
        { year: 1100, label: 'Vers 1100 : premiers villages shona sur le site' },
        { year: 1290, label: 'Vers 1290 : déclin de Mapungubwe, le royaume voisin au sud' },
        { year: 1350, label: 'XIVe siècle : apogée de la ville' },
        { year: 1450, label: "Vers 1450 : abandon progressif de la capitale" },
      ],
    },

    // ── Niveau 2 ──
    {
      id: 'mythe',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Un mythe colonial démonté',
      body:
        "Au XIXe siècle, des Européens refusent de croire que des Africains ont bâti ces murs : ils les attribuent à la reine de Saba ou aux Phéniciens. Les fouilles de David Randall-MacIver (1905) puis de Gertrude Caton-Thompson (1929) prouvent l'origine africaine du site.",
    },
    {
      id: 'datation',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Comment date-t-on le site ?',
      body:
        "Faute d'écrits locaux, les archéologues utilisent le carbone 14 sur des restes de bois ou de charbon, et datent les objets importés (céramiques chinoises ou persanes) dont on connaît l'époque de fabrication. Beaucoup de questions restent ouvertes, comme le nom des rois.",
    },
    {
      id: 'betail',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'La richesse du bétail',
      body:
        "La puissance des chefs ne repose pas seulement sur l'or : les grands troupeaux de bovins sont une richesse essentielle. Les ossements retrouvés montrent que l'élite consommait beaucoup de viande de bœuf.",
    },
    {
      id: 'heritage',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Un nom pour un pays',
      body:
        "En 1980, à son indépendance, l'ancienne Rhodésie prend le nom de Zimbabwe en hommage au site. Les ruines sont inscrites au patrimoine mondial de l'UNESCO depuis 1986.",
      highlight: { value: '1980', label: 'la Rhodésie devient le Zimbabwe' },
    },
  ],

  quiz: [
    { id: 'pays', carte: 'heritage', type: 'mcq', prompt: 'Que deviennent les ruines du Grand Zimbabwe en 1986 ?', options: ['Un site du patrimoine mondial', 'Un lieu de pèlerinage chrétien', 'Une réserve de chasse privée', 'Un camp militaire'], answer: 0 },
    { id: 'peuple', carte: 'maisons-pierre', type: 'mcq', prompt: 'Selon les historiens, qui a bâti le Grand Zimbabwe ?', options: ['Les ancêtres des Shona', 'Les ancêtres des Masaï', 'Les ancêtres des Zoulous', 'Les ancêtres des Swahilis'], answer: 0 },
    { id: 'sens', carte: 'maisons-pierre', type: 'mcq', prompt: 'Que signifierait le mot « zimbabwe » ?', options: ['Maisons de pierre', 'Terre des ancêtres', 'Pays du grand fleuve', 'Ville de l’or'], answer: 0 },
    { id: 'mortier', carte: 'enceinte', type: 'tf', prompt: 'Les murs de la Grande Enceinte tiennent grâce à un mortier de chaux.', answer: false, explanation: 'Ils sont montés à sec : les blocs de granit taillés tiennent ensemble sans aucun mortier.' },
    { id: 'tour', carte: 'enceinte', type: 'mcq', prompt: 'Quel monument se dresse à l’intérieur de la Grande Enceinte ?', options: ['Une tour conique', 'Une statue de roi', 'Une pyramide à degrés', 'Un obélisque'], answer: 0 },
    { id: 'hauteur', carte: 'enceinte', type: 'mcq', prompt: 'Quelle hauteur atteint le mur de la Grande Enceinte ?', options: ['Environ 11 m', 'Environ 4 m', 'Environ 25 m', 'Environ 40 m'], answer: 0 },
    { id: 'ensembles', carte: 'trois-ensembles', type: 'mcq', prompt: 'Lequel de ces ensembles ne fait pas partie du Grand Zimbabwe ?', options: ['La Digue', 'La Grande Enceinte', 'La Colline', 'La Vallée'], answer: 0 },
    { id: 'apogee', carte: 'population', type: 'mcq', prompt: 'À quel siècle la ville connaît-elle son apogée ?', options: ['Au XIVe siècle', 'Au IXe siècle', 'Au XVIe siècle', 'Au XVIIIe siècle'], answer: 0 },
    { id: 'ocean', carte: 'commerce', type: 'mcq', prompt: 'Vers quel océan l’or du Grand Zimbabwe est-il exporté ?', options: ['L’océan Indien', 'L’océan Atlantique', 'L’océan Pacifique', 'L’océan Austral'], answer: 0 },
    { id: 'objets', carte: 'commerce', type: 'tf', prompt: 'On a retrouvé au Grand Zimbabwe des céramiques venues de Chine.', answer: true },
    { id: 'oiseaux', carte: 'oiseaux', type: 'mcq', prompt: 'Quel objet trouvé sur le site figure sur le drapeau du Zimbabwe ?', options: ['Un oiseau sculpté', 'Un masque de bois', 'Un lion en bronze', 'Un collier de perles'], answer: 0 },
    { id: 'successeur', carte: 'abandon', type: 'mcq', prompt: 'Quel royaume, plus au nord, prend le relais après l’abandon de la ville ?', options: ['Le Mutapa', 'Le Kongo', 'Le Dahomey', 'Le Mapungubwe'], answer: 0 },
    { id: 'abandon', carte: 'abandon', type: 'tf', prompt: 'On sait avec certitude pourquoi la ville a été abandonnée.', answer: false, explanation: 'Plusieurs hypothèses existent (épuisement des ressources, déplacement des routes de l’or), mais aucune n’est certaine.' },
    { id: 'mythe', carte: 'mythe', type: 'mcq', prompt: 'À qui des Européens du XIXe siècle attribuaient-ils à tort la construction du site ?', options: ['À la reine de Saba', 'À Alexandre le Grand', 'Aux croisés', 'À Marco Polo'], answer: 0 },
    { id: 'caton', carte: 'mythe', type: 'mcq', prompt: 'Quelle archéologue confirme, en 1929, l’origine africaine du site ?', options: ['Gertrude Caton-Thompson', 'Tatiana Proskouriakoff', 'Dorothy Garrod', 'Mary Leakey'], answer: 0 },
    { id: 'datation', carte: 'datation', type: 'mcq', prompt: 'Quelle méthode permet de dater des restes de bois ou de charbon ?', options: ['Le carbone 14', 'La radiographie', 'La photo aérienne', 'Le sonar'], answer: 0 },
    { id: 'rhodesie', carte: 'heritage', type: 'mcq', prompt: 'Quel pays prend le nom de Zimbabwe en 1980 ?', options: ['La Rhodésie', 'Le Nyassaland', 'Le Tanganyika', 'Le Dahomey'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'mythe'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Premiers villages sur le site', 'Apogée de la ville', 'Abandon de la capitale', 'Fouilles qui prouvent l’origine du site'] },
  ],

  recap: [
    'Une capitale shona en pierre sèche, bâtie surtout du XIIIe au XVe siècle',
    "La Grande Enceinte : un mur de granit d'environ 11 m sans mortier",
    "Or et ivoire échangés avec l'océan Indien contre perles et porcelaines",
    'Vers 1450 : abandon, le pouvoir passe au Mutapa',
  ],
}
