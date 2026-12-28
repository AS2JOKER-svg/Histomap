/** Chapitre rédigé : Empire de Majapahit (1293 – vers 1527). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Une ruse contre les Mongols',
      body:
        "En 1293, une flotte mongole envoyée par Kubilai Khan débarque à Java. Le prince Raden Wijaya s'allie d'abord aux Mongols pour vaincre un roi rival, puis se retourne contre eux et les chasse. Il fonde Majapahit.",
      highlight: { value: '1293', label: 'fondation de Majapahit' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Majapahit, dans l’est de Java',
      years: [1300, 1400],
      caption: 'Le cœur de l’empire est l’est de Java ; son influence s’étend sur une grande partie de l’archipel.',
    },
    {
      id: 'gajahmada',
      tier: 1,
      type: 'person',
      nom: 'Gajah Mada',
      role: 'Premier ministre',
      dates: '? – 1364',
      description:
        "Selon la tradition, il jure de ne pas goûter au repos avant d'avoir unifié l'archipel. Il étend l'influence de Majapahit à de nombreuses îles. Il est aujourd'hui un héros national en Indonésie.",
    },
    {
      id: 'apogee',
      tier: 1,
      type: 'text',
      kicker: 'Apogée',
      title: 'Le règne de Hayam Wuruk',
      body:
        "Sous le roi Hayam Wuruk (1350-1389), Majapahit domine le commerce du riz et des épices. Un poème de 1365, le Nagarakertagama, énumère près d'une centaine de terres qui reconnaîtraient son autorité.",
    },
    {
      id: 'religions',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Shiva et Bouddha',
      body:
        "À la cour, l'hindouisme et le bouddhisme sont étroitement mêlés, souvent vus comme deux chemins vers la même vérité.",
    },
    {
      id: 'devise',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'L’unité dans la diversité',
      body:
        "Un poème de l'époque contient la formule « Bhinneka Tunggal Ika », « l'unité dans la diversité ». C'est aujourd'hui la devise de l'Indonésie, inscrite sur ses armoiries.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Majapahit en dates',
      items: [
        { year: 1293, label: 'Fondation' },
        { year: 1350, label: 'Hayam Wuruk roi' },
        { year: 1365, label: 'Le poème Nagarakertagama' },
        { year: 1404, label: 'Guerre de Paregreg' },
        { year: 1527, label: 'Fin de l’empire, parfois placée dès 1478' },
      ],
    },
    {
      id: 'declin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Le déclin',
      body:
        "Au XVe siècle, des guerres de succession affaiblissent l'empire, tandis que les ports musulmans de la côte, comme Malacca et Demak, gagnent en puissance. La tradition javanaise place sa chute en 1478, mais ses derniers restes ne disparaissent que vers 1527.",
    },
    {
      id: 'mongols',
      tier: 1,
      type: 'war',
      nom: 'Invasion mongole de Java',
      annee: 1293,
      adversaires: ['Empire mongol de Chine (Kubilai Khan)', 'Royaume de Kediri'],
      allies: ['Raden Wijaya'],
      vainqueur: 'Raden Wijaya',
      consequences:
        "Après avoir battu le roi de Kediri avec l'aide des Mongols, Raden Wijaya les oblige à rembarquer. L'expédition de Kubilai Khan est un échec.",
    },

    // ── Niveau 2 ──
    {
      id: 'cuivre',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Des pièces venues de Chine',
      body:
        "Majapahit utilise surtout des pièces de cuivre chinoises, importées en très grande quantité. On en retrouve encore beaucoup dans le sol de l'est de Java.",
    },
    {
      id: 'trowulan',
      tier: 2,
      type: 'text',
      kicker: 'Archéologie',
      title: 'Les fouilles de Trowulan',
      body:
        "Sur le site de l'ancienne capitale, les archéologues ont retrouvé des temples de brique, des bassins et des milliers d'objets en terre cuite : tuiles, lampes, jouets et tirelires en forme d'animaux.",
    },
    {
      id: 'bali',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Bali',
      body:
        "Selon la tradition, une partie de la noblesse et des prêtres de Majapahit se réfugie à Bali quand l'islam s'impose à Java. Bali reste aujourd'hui majoritairement hindoue.",
    },
    {
      id: 'paregreg',
      tier: 2,
      type: 'war',
      nom: 'Guerre de Paregreg',
      annee: 1404,
      adversaires: ['Prince Wirabhumi'],
      allies: ['Roi Wikramawardhana'],
      vainqueur: 'Wikramawardhana',
      consequences: "Cette guerre de succession divise et affaiblit Majapahit, au moment où les ports musulmans gagnent en puissance.",
    },
    {
      id: 'nom',
      tier: 2,
      type: 'text',
      kicker: 'Récit',
      title: 'Un nom amer',
      body:
        "Le nom « Majapahit » viendrait d'un fruit amer, le maja, trouvé à l'endroit où la ville fut fondée.",
    },
  ],

  quiz: [
    { id: 'ile', carte: 'carte', type: 'mcq', prompt: 'Sur quelle île se trouve le cœur de Majapahit ?', options: ['Java', 'Timor', 'Bornéo', 'Sumatra'], answer: 0 },
    { id: 'pays', carte: 'devise', type: 'mcq', prompt: 'Quel pays actuel a pour devise une formule tirée d’un poème de l’époque de Majapahit ?', options: ['L’Indonésie', 'La Malaisie', 'Singapour', 'Les Philippines'], answer: 0 },
    { id: 'mongols', carte: 'fondation', type: 'mcq', prompt: 'Quels envahisseurs Raden Wijaya chasse-t-il en 1293, avant de fonder Majapahit ?', options: ['Les Mongols', 'Les Birmans', 'Les Khmers', 'Les Vietnamiens'], answer: 0 },
    { id: 'ruse', carte: 'fondation', type: 'tf', prompt: 'En 1293, Raden Wijaya refuse toute alliance avec les envahisseurs.', answer: false, explanation: 'Il s’allie d’abord à eux pour vaincre un roi rival, puis il se retourne contre eux.' },
    { id: 'gajahmada', carte: 'gajahmada', type: 'mcq', prompt: 'Quel Premier ministre étend l’influence de Majapahit sur l’archipel ?', options: ['Gajah Mada', 'Tun Perak', 'Parameswara', 'Zheng He'], answer: 0 },
    { id: 'hayam', carte: 'apogee', type: 'mcq', prompt: 'Sous quel roi Majapahit est-il à son apogée ?', options: ['Hayam Wuruk', 'Raden Wijaya', 'Jayanegara', 'Wikramawardhana'], answer: 0 },
    { id: 'poeme', carte: 'apogee', type: 'mcq', prompt: 'Quel poème de 1365 énumère les terres qui reconnaîtraient l’autorité de Majapahit ?', options: ['Le Nagarakertagama', 'Le Hikayat Hang Tuah', 'Le Mahabharata', 'Le Ramakien'], answer: 0 },
    { id: 'religions', carte: 'religions', type: 'mcq', prompt: 'Quelles religions se mêlent à la cour de Majapahit ?', options: ['L’hindouisme et le bouddhisme', 'Le bouddhisme et le confucianisme', 'Le jaïnisme et le taoïsme', 'L’hindouisme et le jaïnisme'], answer: 0 },
    { id: 'devise', carte: 'devise', type: 'mcq', prompt: 'Que signifie « Bhinneka Tunggal Ika », formule d’un poème de l’époque de Majapahit ?', options: ['L’unité dans la diversité', 'Un peuple, une seule loi', 'La paix par la justice', 'La victoire ou la mort'], answer: 0 },
    { id: 'epices', carte: 'apogee', type: 'mcq', prompt: 'Quel commerce Majapahit domine-t-il à son apogée ?', options: ['Celui du riz et des épices', 'Celui du sel et des chevaux', 'Celui de l’ivoire et du jade', 'Celui du thé et de la soie'], answer: 0 },
    { id: 'monnaie', carte: 'cuivre', type: 'mcq', prompt: 'D’où viennent la plupart des pièces utilisées à Majapahit ?', options: ['De Chine', 'De Perse', 'D’Inde', 'D’Arabie'], answer: 0 },
    { id: 'declin', carte: 'declin', type: 'mcq', prompt: 'Au XVe siècle, qui gagne en puissance pendant que Majapahit décline ?', options: ['Des ports musulmans', 'Des royaumes chrétiens', 'Des cités bouddhistes', 'Des tribus nomades'], answer: 0 },
    { id: 'paregreg', carte: 'paregreg', type: 'mcq', prompt: 'Qu’est-ce que la guerre de Paregreg, en 1404 ?', options: ['Une guerre de succession', 'Une guerre contre des pirates', 'Une révolte de paysans', 'Une invasion chinoise'], answer: 0 },
    { id: 'bali', carte: 'bali', type: 'tf', prompt: 'Selon la tradition, une partie de la noblesse de Majapahit se réfugie à Bali.', answer: true },
    { id: 'fin', carte: 'declin', type: 'mcq', prompt: 'Jusque vers quelle année les derniers restes de Majapahit subsistent-ils ?', options: ['Vers 1527', 'Vers 1350', 'Vers 1700', 'Vers 1850'], answer: 0, explanation: 'La tradition javanaise place déjà sa chute en 1478.' },
    { id: 'ordre', carte: ['chronologie', 'apogee'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de Majapahit', 'Poème énumérant les terres du royaume', 'Guerre de Paregreg', 'Fin de l’empire'] },
    { id: 'pourquoi-religions', carte: 'religions', type: 'mcq', prompt: 'Aux yeux de beaucoup à la cour de Majapahit, pourquoi les deux religions s’accordent-elles ?', options: ['Elles mènent à la même vérité', 'Elles ont le même fondateur', 'Elles partagent un livre sacré', 'Elles sont nées dans l’archipel'], answer: 0 },
  ],

  recap: [
    '1293 : Raden Wijaya chasse les Mongols et fonde Majapahit, à Java',
    'Gajah Mada et Hayam Wuruk étendent son influence sur l’archipel',
    'Hindouisme et bouddhisme mêlés ; la devise « l’unité dans la diversité »',
    'Guerres de succession et essor des sultanats : fin entre 1478 et 1527 environ',
  ],
}
