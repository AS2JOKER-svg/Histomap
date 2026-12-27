/** Chapitre rédigé : Empire de Srivijaya (≈ VIIe – XIVe siècle). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'inscriptions',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Un royaume né à Palembang',
      body:
        "Srivijaya apparaît au VIIe siècle autour de Palembang, sur l'île de Sumatra (Indonésie actuelle). Une inscription en vieux malais, datée de 682, raconte l'expédition victorieuse d'un roi accompagné, selon le texte, de 20 000 soldats. On connaît peu de chose de ses débuts : les sources sont rares.",
      highlight: { value: '682', label: 'inscription de Kedukan Bukit' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le maître des détroits',
      years: [900, 1200],
      caption: "Srivijaya contrôle les détroits de Malacca et de la Sonde, passages obligés entre l'océan Indien et la mer de Chine.",
    },
    {
      id: 'detroit',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Une puissance de la mer',
      body:
        "Srivijaya est une thalassocratie : sa force vient de la mer. Ses navires surveillent les détroits et obligent les marchands à faire escale dans ses ports, où ils paient des taxes. Plutôt qu'un territoire uni, c'est un réseau de ports et de chefs locaux liés au roi par des serments.",
    },
    {
      id: 'mousson',
      tier: 1,
      type: 'text',
      kicker: 'Monde',
      title: 'Au rythme des moussons',
      body:
        "Les navires entre l'Inde et la Chine dépendent des moussons, des vents qui changent de sens selon les saisons. Les marchands doivent attendre le bon vent dans les ports de Srivijaya. On y échange soie et céramiques chinoises, tissus indiens, mais aussi camphre, résines parfumées, or et épices de l'archipel.",
    },
    {
      id: 'yijing',
      tier: 1,
      type: 'person',
      nom: 'Yijing',
      role: 'Moine bouddhiste chinois',
      dates: '635 – 713',
      description: "En route vers l'Inde, il fait escale à Srivijaya en 671 pour apprendre le sanskrit, puis y revient de longues années. Il écrit que plus de mille moines y étudient et conseille aux pèlerins chinois de s'y préparer avant de partir pour l'Inde.",
    },
    {
      id: 'bouddhisme',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Un grand centre bouddhiste',
      body:
        "Les rois de Srivijaya protègent le bouddhisme du Grand Véhicule (mahayana). Au IXe siècle, un roi de Srivijaya finance un monastère à Nalanda, la grande université bouddhiste de l'Inde. Au début du XIe siècle, le maître indien Atisha vient étudier auprès d'un maître de Sumatra avant de partir enseigner au Tibet.",
    },
    {
      id: 'chola',
      tier: 1,
      type: 'text',
      kicker: 'Crise',
      title: 'Le raid des Chola',
      body:
        "Vers 1025, la flotte de Rajendra Ier, roi chola de l'Inde du Sud, attaque Srivijaya. Selon les inscriptions chola, elle pille de nombreux ports et capture le roi. Srivijaya survit, mais son monopole sur les détroits est ébranlé.",
      highlight: { value: '≈ 1025', label: 'expédition navale des Chola' },
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Durée',
      title: 'Sept siècles sur les détroits',
      items: [
        { year: 671, label: 'Escale du moine chinois Yijing' },
        { year: 682, label: 'Inscription de Kedukan Bukit' },
        { year: 1025, label: 'Raid de la flotte chola' },
        { year: 1377, label: 'Palembang soumise par le royaume javanais de Majapahit (vers)' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Un lent effacement',
      body:
        "Après 1025, le centre du pouvoir se déplace vers Jambi, plus au nord de Sumatra. Des royaumes rivaux grandissent, notamment à Java. Vers 1377, Palembang passe sous la domination de Majapahit. Peu après, un prince venu de Palembang fonde Malacca, nouveau grand port des détroits.",
    },

    // ── Niveau 2 ──
    {
      id: 'redecouverte',
      tier: 2,
      type: 'keyfigure',
      kicker: 'Connaissance',
      value: '1918',
      label: "l'empire de Srivijaya est identifié par les historiens",
      caption: "Le savant français George Cœdès rapproche des inscriptions de Sumatra et des récits chinois et arabes, et reconnaît un même royaume. Avant lui, Srivijaya était presque oublié.",
    },
    {
      id: 'archeologie',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: "Un empire difficile à fouiller",
      body:
        "On a retrouvé peu de monuments : les maisons et palais étaient en bois, dans des régions humides. Les archéologues étudient des inscriptions, des statues de Bouddha, des perles et des tessons de céramique chinoise. L'emplacement exact de la capitale a longtemps été discuté.",
    },
    {
      id: 'navires',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Des navires cousus',
      body:
        "Les navires d'Asie du Sud-Est de cette époque sont souvent assemblés avec des chevilles de bois et des liens de fibres végétales plutôt qu'avec des clous. Des épaves retrouvées près de Sumatra et de Java montrent cette technique.",
    },
    {
      id: 'noms',
      tier: 2,
      type: 'text',
      kicker: 'Monde',
      title: 'Un royaume aux nombreux noms',
      body:
        "Les Chinois l'appellent Shilifoshi, puis Sanfoqi ; les géographes arabes parlent de Zabag ou de Sribuza. Ces mentions montrent que Srivijaya était connu de tous les marchands de l'océan Indien.",
    },
  ],

  quiz: [
    { id: 'ile', carte: 'inscriptions', type: 'mcq', prompt: 'Sur quelle île se trouve Palembang, cœur de Srivijaya ?', options: ['Sumatra', 'Sri Lanka', 'Luçon', 'Java'], answer: 0 },
    { id: 'pays', carte: 'inscriptions', type: 'mcq', prompt: 'Dans quel pays actuel apparaît Srivijaya, au VIIe siècle ?', options: ['L’Indonésie', 'Le Cambodge', 'Le Vietnam', 'Les Philippines'], answer: 0 },
    { id: 'thalasso', carte: 'detroit', type: 'mcq', prompt: 'Comment appelle-t-on une puissance dont la force vient de la mer ?', options: ['Une thalassocratie', 'Une théocratie', 'Une aristocratie', 'Une démocratie'], answer: 0 },
    { id: 'detroit', carte: 'carte', type: 'mcq', prompt: 'Quel détroit, entre l’océan Indien et la mer de Chine, Srivijaya contrôle-t-il ?', options: ['Celui de Malacca', 'Celui d’Ormuz', 'Celui de Bab-el-Mandeb', 'Celui de Corée'], answer: 0 },
    { id: 'taxes', carte: 'detroit', type: 'tf', prompt: 'Srivijaya laisse les marchands passer les détroits sans rien leur demander.', answer: false, explanation: 'Ses navires les obligent à faire escale dans ses ports, où ils paient des taxes.' },
    { id: 'mousson', carte: 'mousson', type: 'mcq', prompt: 'Dans l’océan Indien, que sont les moussons ?', options: ['Des vents qui changent de sens', 'Des courants marins très froids', 'Des pluies de cendres', 'Des tempêtes de poussière'], answer: 0 },
    { id: 'inscription', carte: 'inscriptions', type: 'mcq', prompt: 'En quelle langue est rédigée l’inscription de Kedukan Bukit, datée de 682 ?', options: ['En vieux malais', 'En vieux javanais', 'En vieux khmer', 'En chinois'], answer: 0 },
    { id: 'religion', carte: 'bouddhisme', type: 'mcq', prompt: 'Quelle religion les rois de Srivijaya protègent-ils ?', options: ['Le bouddhisme', 'Le zoroastrisme', 'Le jaïnisme', 'L’islam'], answer: 0 },
    { id: 'yijing', carte: 'yijing', type: 'mcq', prompt: 'Pourquoi le voyageur chinois Yijing fait-il escale à Srivijaya en 671 ?', options: ['Pour apprendre le sanskrit', 'Pour attendre un ambassadeur', 'Pour négocier un mariage', 'Pour acheter des épices'], answer: 0 },
    { id: 'moines', carte: 'yijing', type: 'tf', prompt: 'Selon le voyageur chinois Yijing, plus de mille religieux étudient à Srivijaya.', answer: true },
    { id: 'nalanda', carte: 'bouddhisme', type: 'mcq', prompt: 'Dans quelle grande université de l’Inde un roi de Srivijaya finance-t-il un monastère ?', options: ['Nalanda', 'Valabhi', 'Taxila', 'Vikramashila'], answer: 0 },
    { id: 'atisha', carte: 'bouddhisme', type: 'mcq', prompt: 'Après des études outre-mer, où le maître indien Atisha part-il enseigner ?', options: ['Au Tibet', 'Au Vietnam', 'En Birmanie', 'En Arabie'], answer: 0 },
    { id: 'chola', carte: 'chola', type: 'mcq', prompt: 'Quelle dynastie indienne fait attaquer Srivijaya vers 1025 ?', options: ['Les Chola', 'Les Gupta', 'Les Pala', 'Les Maurya'], answer: 0 },
    { id: 'disparition', carte: 'fin', type: 'tf', prompt: 'Srivijaya disparaît complètement dès le raid de 1025.', answer: false, explanation: 'Il survit encore plus de trois siècles, mais affaibli, avec un centre déplacé vers Jambi.' },
    { id: 'majapahit', carte: 'chronologie', type: 'mcq', prompt: 'Quel royaume de Java soumet Palembang vers 1377 ?', options: ['Majapahit', 'Mataram', 'Kediri', 'Demak'], answer: 0 },
    { id: 'malacca', carte: 'fin', type: 'mcq', prompt: 'Quel nouveau grand port est fondé par un prince venu de Palembang ?', options: ['Malacca', 'Batavia', 'Macassar', 'Penang'], answer: 0 },
    { id: 'coedes', carte: 'redecouverte', type: 'mcq', prompt: 'Quel savant identifie l’empire de Srivijaya en 1918 ?', options: ['George Cœdès', 'Henri Mouhot', 'Howard Carter', 'Victor Segalen'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'fin', 'redecouverte'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Escale du voyageur Yijing', 'Raid d’une flotte venue de l’Inde', 'Soumission de Palembang à un royaume de Java', 'Identification de Srivijaya par un savant'] },
  ],

  recap: [
    'VIIe siècle : un royaume bouddhiste naît à Palembang (Sumatra)',
    'Une thalassocratie qui taxe le commerce des détroits',
    'Un grand centre d’études bouddhiques décrit par Yijing',
    '1025 : raid des Chola, puis lent déclin jusqu’au XIVe siècle',
  ],
}
