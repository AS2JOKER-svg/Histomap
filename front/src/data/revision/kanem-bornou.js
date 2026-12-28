/** Chapitre rédigé : Kanem-Bornou (vers 700 – 1893). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'lac',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Un royaume autour du lac Tchad',
      body:
        "Vers le VIIIe siècle, un royaume se forme au Kanem, au nord-est du lac Tchad. Il s'enrichit grâce au commerce à travers le Sahara : il vend des esclaves, de l'ivoire et des plumes d'autruche, et achète des chevaux, du sel, du cuivre et des armes.",
      highlight: { value: '> 1 000 ans', label: 'd’existence' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Du Kanem au Bornou',
      years: [800, 1300, 1600, 1880],
      caption: 'Compare : le royaume se déplace de l’est à l’ouest du lac Tchad et change de forme au fil des siècles.',
    },
    {
      id: 'islam',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'L’un des premiers États musulmans au sud du Sahara',
      body:
        "Vers 1085, le roi Hummay se convertit à l'islam. Plusieurs de ses successeurs font le pèlerinage à La Mecque, et le royaume entretient au Caire une maison pour ses étudiants et ses pèlerins.",
    },
    {
      id: 'bornou',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le déménagement vers le Bornou',
      body:
        "Au XIVe siècle, chassée du Kanem par des rivaux, la dynastie des Sefuwa s'installe à l'ouest du lac, au Bornou. Vers 1470, le roi Ali Gaji y fonde une capitale fortifiée en brique, Ngazargamu.",
    },
    {
      id: 'idris',
      tier: 1,
      type: 'person',
      nom: 'Idris Alaoma',
      role: 'Mai (roi) du Bornou',
      dates: 'règne vers 1564 – 1596',
      description:
        "Le plus célèbre souverain du Bornou fait venir des fusils et des instructeurs de l'Empire ottoman. Il mène de nombreuses campagnes et fait le pèlerinage à La Mecque. Son imam raconte ses exploits en arabe.",
    },
    {
      id: 'commerce',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le commerce transsaharien',
      body:
        "Les caravanes relient le lac Tchad à la Libye et à l'Égypte. Le Bornou échange des ambassades avec Tripoli, le Caire et l'Empire ottoman. La traite des esclaves vers le nord du Sahara est une source importante de revenus.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Mille ans de royaume',
      items: [
        { year: 1085, label: 'Conversion du roi Hummay' },
        { year: 1380, label: 'Installation au Bornou' },
        { year: 1470, label: 'Fondation de Ngazargamu' },
        { year: 1564, label: 'Règne d’Idris Alaoma' },
        { year: 1808, label: 'Chute de Ngazargamu' },
        { year: 1893, label: 'Conquête par Rabih' },
      ],
    },
    {
      id: 'djihad',
      tier: 1,
      type: 'war',
      nom: 'Djihad peul contre le Bornou',
      annee: 1808,
      adversaires: ['Califat de Sokoto (combattants peuls)'],
      allies: ['Bornou'],
      vainqueur: 'Bornou (grâce à al-Kanemi)',
      consequences:
        "Les combattants peuls incendient la capitale, Ngazargamu. Le lettré al-Kanemi repousse les assaillants et sauve le royaume ; sa famille finit par remplacer la vieille dynastie des Sefuwa.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Rabih et la colonisation',
      body:
        "En 1893, le conquérant Rabih az-Zubayr, venu du Soudan, s'empare du Bornou. Il est tué par les Français en 1900, et le Bornou est partagé entre les colonies britannique, française et allemande.",
    },

    // ── Niveau 2 ──
    {
      id: 'mai',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un roi caché',
      body:
        "Le mai est un roi sacré. Il vit retiré dans son palais et, lors des audiences, il parle souvent caché derrière un rideau. Il s'appuie sur des officiers et une aristocratie de cavaliers.",
    },
    {
      id: 'cavaliers',
      tier: 2,
      type: 'text',
      kicker: 'Armée',
      title: 'Des cavaliers en cotte de mailles',
      body:
        "La cavalerie du Bornou porte des cottes de mailles et des vêtements matelassés, et les chevaux sont protégés par des caparaçons. Les chevaux, achetés au nord du Sahara, valent très cher.",
    },
    {
      id: 'kanemi',
      tier: 2,
      type: 'person',
      nom: 'Muhammad al-Amin al-Kanemi',
      role: 'Shehu du Bornou',
      dates: 'vers 1776 – 1837',
      description: "Lettré musulman, il sauve le Bornou en 1808, fonde une nouvelle capitale, Kukawa, et échange avec le chef de Sokoto des lettres célèbres sur la légitimité de la guerre sainte.",
    },
    {
      id: 'barth',
      tier: 2,
      type: 'text',
      kicker: 'Sources',
      title: 'Un explorateur à Kukawa',
      body:
        "Dans les années 1850, l'explorateur allemand Heinrich Barth séjourne à Kukawa. Il décrit en détail le royaume, ses marchés et ses habitants, et recopie l'histoire de ses rois.",
    },
    {
      id: 'shehu',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le shehu de Bornou aujourd’hui',
      body:
        "Le titre de shehu de Bornou existe toujours au Nigeria. Son titulaire est une autorité traditionnelle respectée, sans pouvoir politique officiel.",
    },
  ],

  quiz: [
    { id: 'lac', carte: 'lac', type: 'mcq', prompt: 'Autour de quel lac se trouve le Kanem-Bornou ?', options: ['Le lac Tchad', 'Le lac Victoria', 'Le lac Tanganyika', 'Le lac Tana'], answer: 0 },
    { id: 'pays', carte: 'fin', type: 'mcq', prompt: 'Que devient le Bornou après 1900 ?', options: ['Trois pays européens se le partagent', 'Il redevient un royaume indépendant', 'Il est rattaché à l’Empire ottoman', 'Il devient une colonie portugaise'], answer: 0 },
    { id: 'duree', carte: 'lac', type: 'mcq', prompt: 'Combien de temps le royaume dure-t-il ?', options: ['Plus de 1 000 ans', 'Moins de 200 ans', 'Environ 400 ans', 'Plus de 2 000 ans'], answer: 0 },
    { id: 'commerce', carte: 'lac', type: 'mcq', prompt: 'Grâce à quoi le royaume s’enrichit-il ?', options: ['Le commerce à travers le désert', 'Le commerce par la mer Rouge', 'La vente de blé aux villes du nord', 'L’exploitation de mines d’argent'], answer: 0 },
    { id: 'chevaux', carte: 'lac', type: 'mcq', prompt: 'Que le royaume achète-t-il à des marchands venus de loin ?', options: ['Des chevaux', 'De l’ivoire', 'Des peaux de léopard', 'Des plumes d’autruche'], answer: 0 },
    { id: 'islam', carte: 'islam', type: 'mcq', prompt: 'Vers quand le roi Hummay se convertit-il à l’islam ?', options: ['Vers 1085', 'Vers 780', 'Vers 1240', 'Vers 1420'], answer: 0 },
    { id: 'titre', carte: 'idris', type: 'mcq', prompt: 'Quel titre portent les rois du Kanem-Bornou ?', options: ['Mai', 'Oba', 'Mansa', 'Négus'], answer: 0 },
    { id: 'bornou', carte: 'bornou', type: 'tf', prompt: 'Au XIVe siècle, la dynastie royale s’installe au Bornou après une victoire sur ses rivaux.', answer: false, explanation: 'Au contraire, ce sont ses rivaux qui la chassent du Kanem.' },
    { id: 'capitale', carte: 'bornou', type: 'mcq', prompt: 'Quelle capitale fortifiée le roi Ali Gaji fonde-t-il vers 1470 ?', options: ['Ngazargamu', 'Koumbi Saleh', 'Tombouctou', 'Agadez'], answer: 0 },
    { id: 'idris', carte: 'idris', type: 'mcq', prompt: 'Quel souverain du Bornou fait venir des fusils de l’Empire ottoman ?', options: ['Idris Alaoma', 'Askia Mohammed', 'Mansa Moussa', 'Ali Gaji'], answer: 0 },
    { id: 'rideau', carte: 'mai', type: 'tf', prompt: 'Lors des audiences, le roi parle souvent caché derrière un rideau.', answer: true },
    { id: 'djihad', carte: 'djihad', type: 'mcq', prompt: 'Qui incendie la capitale du Bornou en 1808 ?', options: ['Les Peuls de Sokoto', 'Les Ottomans de Tripoli', 'Les Marocains de Fès', 'Les Yorubas d’Oyo'], answer: 0 },
    { id: 'kanemi', carte: 'djihad', type: 'mcq', prompt: 'Que fait le lettré al-Kanemi en 1808 ?', options: ['Il repousse les assaillants', 'Il ouvre la ville à l’ennemi', 'Il part pour La Mecque', 'Il traduit le Coran'], answer: 0 },
    { id: 'rabih', carte: 'fin', type: 'mcq', prompt: 'Quel conquérant s’empare du Bornou en 1893 ?', options: ['Rabih az-Zubayr', 'El Hadj Omar Tall', 'Samory Touré', 'Ménélik II'], answer: 0 },
    { id: 'barth', carte: 'barth', type: 'mcq', prompt: 'Quel explorateur allemand décrit le Bornou dans les années 1850 ?', options: ['Heinrich Barth', 'Georg Schweinfurth', 'Alexander von Humboldt', 'Carl Peters'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'bornou', 'idris', 'fin'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Conversion du roi Hummay', 'Fondation d’une capitale en brique', 'Arrivée de fusils ottomans', 'Conquête par un chef venu du Soudan'] },
    { id: 'libye-egypte', carte: 'commerce', type: 'mcq', prompt: 'Avec quelles régions les marchands du Kanem-Bornou commercent-ils surtout ?', options: ['La Libye et l’Égypte', 'Le Portugal et l’Espagne', 'L’Éthiopie et le Yémen', 'Le Congo et l’Angola'], answer: 0 },
  ],

  recap: [
    'Un royaume né au VIIIe siècle autour du lac Tchad, enrichi par le commerce saharien',
    'Islam vers 1085 ; installation au Bornou au XIVe siècle',
    'Apogée sous Idris Alaoma, armé de fusils ottomans',
    'Djihad peul (1808), dynastie d’al-Kanemi, conquête de Rabih (1893)',
  ],
}
