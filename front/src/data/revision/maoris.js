/** Chapitre rédigé : Maoris (vers 1250 – 1840). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'arrivee',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Les derniers grands voyages',
      body:
        "Vers 1250-1300, des pirogues venues de Polynésie orientale atteignent la Nouvelle-Zélande. C'est l'une des dernières grandes terres du monde à être peuplée par les humains.",
      highlight: { value: 'vers 1250', label: 'arrivée des premiers habitants' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Aotearoa',
      years: [1300, 1783],
      caption: 'Les Maoris occupent les deux grandes îles de la Nouvelle-Zélande, qu’ils appellent Aotearoa.',
    },
    {
      id: 'moas',
      tier: 1,
      type: 'text',
      kicker: 'Environnement',
      title: 'La fin des moas',
      body:
        "Les premiers habitants chassent les moas, d'immenses oiseaux incapables de voler, dont certains dépassaient trois mètres le cou tendu. En un ou deux siècles, les moas disparaissent.",
    },
    {
      id: 'iwi',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Tribus et chefs',
      body:
        "La société s'organise en familles (whānau), sous-tribus (hapū) et tribus (iwi). Chaque tribu descend d'un ancêtre arrivé sur une des grandes pirogues. Les chefs, les rangatira, tirent leur autorité de leur généalogie.",
    },
    {
      id: 'pa',
      tier: 1,
      type: 'text',
      kicker: 'Techniques',
      title: 'Les pā',
      body:
        "Les Maoris fortifient le sommet des collines avec des fossés, des terrasses et des palissades : ce sont les pā. On en compte des milliers en Nouvelle-Zélande.",
    },
    {
      id: 'culture',
      tier: 1,
      type: 'text',
      kicker: 'Arts',
      title: 'Moko, sculpture et haka',
      body:
        "Le tatouage du visage (moko), la sculpture sur bois des maisons de réunion et des pirogues, et le haka, une danse collective qui sert aussi à accueillir des invités ou à honorer un mort, expriment l'identité de chaque tribu.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Maoris en dates',
      items: [
        { year: 1250, label: 'Arrivée en Nouvelle-Zélande' },
        { year: 1642, label: 'Passage d’Abel Tasman' },
        { year: 1769, label: 'Arrivée de James Cook' },
        { year: 1807, label: 'Début des guerres des mousquets' },
        { year: 1840, label: 'Traité de Waitangi' },
      ],
    },
    {
      id: 'mousquets',
      tier: 1,
      type: 'war',
      nom: 'Guerres des mousquets',
      annee: 1807,
      fin: 1842,
      adversaires: ['Tribus maories rivales'],
      allies: ['Tribus maories'],
      vainqueur: 'Aucun (guerres entre tribus)',
      consequences:
        "Les tribus qui obtiennent les premières des mousquets auprès des Européens attaquent leurs rivales. Très meurtrières dans les années 1820 et 1830, ces guerres s'éteignent au début des années 1840 après avoir fait peut-être 20 000 morts ou plus.",
    },
    {
      id: 'waitangi',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Le traité de Waitangi',
      body:
        "Le 6 février 1840, une quarantaine de chefs maoris signent le traité de Waitangi avec la Couronne britannique, suivis d'environ 500 autres dans les mois suivants. Les versions anglaise et maorie ne disent pas la même chose sur la souveraineté : il est toujours discuté aujourd'hui.",
    },

    // ── Niveau 2 ──
    {
      id: 'hongihika',
      tier: 2,
      type: 'person',
      nom: 'Hongi Hika',
      role: 'Chef des Ngāpuhi',
      dates: 'vers 1772 – 1828',
      description: "En 1820, il rencontre le roi George IV en Angleterre. À son retour, il échange les cadeaux reçus contre des centaines de mousquets et attaque les tribus rivales.",
    },
    {
      id: 'pounamu',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'La pierre verte',
      body:
        "Le pounamu, une pierre verte très dure trouvée dans l'île du Sud, sert à fabriquer des herminettes, des armes et des pendentifs, les hei-tiki. Il est échangé dans tout le pays.",
    },
    {
      id: 'tapu',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Dieux et tapu',
      body:
        "Les Maoris honorent des dieux comme Tāne, dieu des forêts, et Tangaroa, dieu de la mer. Les personnes, les choses et les lieux peuvent être tapu, c'est-à-dire sacrés et interdits.",
    },
    {
      id: 'marae',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Le marae',
      body:
        "L'espace devant la maison de réunion, le marae, est le cœur de la communauté : on y accueille les visiteurs, on y débat et on y pleure les morts.",
    },
    {
      id: 'aujourdhui',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Les Maoris aujourd’hui',
      body:
        "Près d'un Néo-Zélandais sur cinq est maori. Le maori est une langue officielle depuis 1987, et le 6 février, jour du traité, est la fête nationale.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'carte', type: 'mcq', prompt: 'Quelles grandes îles les Maoris peuplent-ils ?', options: ['La Nouvelle-Zélande', 'La Nouvelle-Calédonie', 'Les îles Salomon', 'Les îles Fidji'], answer: 0 },
    { id: 'origine', carte: 'arrivee', type: 'mcq', prompt: 'D’où viennent les pirogues qui amènent les ancêtres des Maoris dans leur pays ?', options: ['De Polynésie orientale', 'Des côtes de la Nouvelle-Guinée', 'Du sud de l’Australie', 'Des îles du Japon'], answer: 0 },
    { id: 'date', carte: 'arrivee', type: 'mcq', prompt: 'Vers quel siècle les ancêtres des Maoris arrivent-ils dans leur pays ?', options: ['Le XIIIe siècle', 'Le XVIIIe siècle', 'Le XVIe siècle', 'Le Ve siècle'], answer: 0, explanation: 'Les historiens placent leur arrivée vers 1250-1300.' },
    { id: 'aotearoa', carte: 'carte', type: 'mcq', prompt: 'Quel nom les Maoris donnent-ils à leur pays ?', options: ['Aotearoa', 'Rapa Nui', 'Tongatapu', 'Vanuatu'], answer: 0 },
    { id: 'moa', carte: 'moas', type: 'mcq', prompt: 'Qu’est-ce qu’un moa ?', options: ['Un oiseau géant', 'Un requin géant', 'Un gros lézard', 'Un phoque à fourrure'], answer: 0 },
    { id: 'iwi', carte: 'iwi', type: 'mcq', prompt: 'Comment s’appelle une tribu maorie ?', options: ['Un iwi', 'Un tiki', 'Un marae', 'Un ayllu'], answer: 0 },
    { id: 'pa', carte: 'pa', type: 'mcq', prompt: 'Chez les Maoris, qu’est-ce qu’un pā ?', options: ['Une colline fortifiée', 'Une danse collective', 'Une grande pirogue sculptée', 'Un chef de tribu'], answer: 0 },
    { id: 'moko', carte: 'culture', type: 'mcq', prompt: 'Comment s’appelle le tatouage du visage maori ?', options: ['Le moko', 'Le haka', 'Le tapu', 'Le marae'], answer: 0 },
    { id: 'haka', carte: 'culture', type: 'tf', prompt: 'Le haka ne sert qu’à se préparer à la guerre.', answer: false, explanation: 'Cette danse sert aussi à accueillir des invités ou à honorer un mort.' },
    { id: 'pounamu', carte: 'pounamu', type: 'mcq', prompt: 'Que fabrique-t-on avec le pounamu, la pierre verte des Maoris ?', options: ['Des armes et des bijoux', 'Des marmites et des lampes', 'Des dalles de tombeau', 'Des murs de maison'], answer: 0 },
    { id: 'cook', carte: 'chronologie', type: 'mcq', prompt: 'Quel navigateur britannique arrive chez les Maoris en 1769 ?', options: ['James Cook', 'Henry Hudson', 'Francis Drake', 'Walter Raleigh'], answer: 0 },
    { id: 'mousquets', carte: 'chronologie', type: 'mcq', prompt: 'Quelle arme donne son nom aux guerres entre tribus maories du début du XIXe siècle ?', options: ['Le mousquet', 'Le canon', 'L’arbalète', 'Le sabre'], answer: 0 },
    { id: 'hongihika', carte: 'hongihika', type: 'mcq', prompt: 'Quel chef maori rencontre le roi George IV en 1820 ?', options: ['Hongi Hika', 'Te Rauparaha', 'Te Wherowhero', 'Hōne Heke'], answer: 0 },
    { id: 'waitangi', carte: 'waitangi', type: 'mcq', prompt: 'Quel traité est signé en 1840 entre des chefs maoris et la Couronne britannique ?', options: ['Celui de Waitangi', 'Celui de Versailles', 'Celui de Nankin', 'Celui de Paris'], answer: 0, explanation: 'Une quarantaine de chefs le signent le 6 février, puis environ 500 autres dans les mois suivants.' },
    { id: 'versions', carte: 'waitangi', type: 'tf', prompt: 'Les versions anglaise et maorie du traité de 1840 disent exactement la même chose.', answer: false, explanation: 'Elles diffèrent sur la souveraineté, un point toujours discuté aujourd’hui.' },
    { id: 'ordre', carte: ['chronologie', 'waitangi'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Arrivée des premiers habitants', 'Passage d’Abel Tasman', 'Arrivée d’une expédition britannique', 'Signature d’un traité avec la Couronne britannique'] },
    { id: 'consequence-moas', carte: 'moas', type: 'mcq', prompt: 'Quelle est la conséquence de l’arrivée des humains pour les moas ?', options: ['Ils disparaissent assez vite', 'Ils se réfugient sur des îlots', 'Ils vivent dans des enclos', 'Ils sont vénérés et protégés'], answer: 0, explanation: 'Les premiers habitants les chassent : ils disparaissent en un ou deux siècles.' },
  ],

  recap: [
    'Vers 1250-1300, des Polynésiens peuplent la Nouvelle-Zélande (Aotearoa)',
    'Chasse aux moas, tribus (iwi), villages fortifiés (pā)',
    'Moko, sculpture, haka ; puis guerres des mousquets après l’arrivée des Européens',
    '1840 : traité de Waitangi, toujours au cœur de la vie du pays',
  ],
}
