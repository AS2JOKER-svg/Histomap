/** Chapitre rédigé : Khaganat avar (567 – 822). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'steppes',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des cavaliers venus des steppes',
      body:
        "Vers 558, un peuple de cavaliers venus des steppes d'Asie centrale, les Avars, apparaît aux frontières de l'Empire byzantin. Leurs origines exactes restent discutées.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le khaganat avar',
      years: [600, 800],
      caption: 'Compare : les Avars dominent la plaine du Danube, au cœur de l’Europe.',
    },
    {
      id: 'pannonie',
      tier: 1,
      type: 'text',
      kicker: 'Installation',
      title: 'La plaine de Pannonie',
      body:
        "En 567, alliés aux Lombards, les Avars détruisent le royaume des Gépides. Quand les Lombards partent pour l'Italie, en 568, les Avars s'installent dans la plaine du Danube, l'actuelle Hongrie.",
      highlight: { value: '568', label: 'installation en Pannonie' },
    },
    {
      id: 'bayan',
      tier: 1,
      type: 'person',
      nom: 'Bayan Ier',
      role: 'Khagan des Avars',
      dates: 'règne vers 562 – vers 602',
      description:
        "Sous son règne, les Avars lancent des raids dans les Balkans, prennent la ville byzantine de Sirmium (582) et obtiennent de Byzance des tributs en or de plus en plus élevés.",
    },
    {
      id: 'constantinople',
      tier: 1,
      type: 'war',
      nom: 'Siège de Constantinople (626)',
      annee: 626,
      adversaires: ['Empire byzantin'],
      allies: ['Avars', 'Perses sassanides'],
      vainqueur: 'Empire byzantin',
      consequences:
        "Avec les Perses, les Avars assiègent Constantinople, mais les murailles et la flotte byzantines résistent. L'échec affaiblit le khagan, et plusieurs peuples soumis se révoltent.",
    },
    {
      id: 'slaves',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Les peuples soumis',
      body:
        "Une élite de cavaliers avars domine de nombreux peuples, surtout slaves, qui cultivent la terre et fournissent des guerriers.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Avars en dates',
      items: [
        { year: 567, label: 'Destruction des Gépides' },
        { year: 582, label: 'Prise de Sirmium' },
        { year: 626, label: 'Siège de Constantinople' },
        { year: 796, label: 'Prise du Ring par les Francs' },
        { year: 822, label: 'Dernière mention des Avars' },
      ],
    },
    {
      id: 'francs',
      tier: 1,
      type: 'war',
      nom: 'Guerres avaro-franques',
      annee: 791,
      adversaires: ['Royaume franc (Charlemagne)'],
      allies: ['Avars'],
      vainqueur: 'Francs',
      consequences:
        "Les Francs de Charlemagne pénètrent dans la plaine du Danube et prennent le Ring, le grand camp fortifié des khagans, avec son trésor. Les Avars se soumettent et disparaissent peu à peu.",
    },
    {
      id: 'etrier',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'L’étrier',
      body:
        "Les plus anciens étriers de fer retrouvés en Europe viennent de tombes avares. Les Avars ont sans doute contribué à diffuser cette invention qui permet de mieux tenir à cheval.",
    },

    // ── Niveau 2 ──
    {
      id: 'tresor',
      tier: 2,
      type: 'text',
      kicker: 'Récit',
      title: 'Le trésor du Ring',
      body:
        "Selon une source franque, le trésor pris aux Avars en 796 était si grand qu'il fallut quinze chariots tirés par des bœufs pour le transporter.",
    },
    {
      id: 'ceintures',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Les ceintures',
      body:
        "La ceinture est un signe de rang : elle porte des plaques de bronze décorées de griffons et de rinceaux, auxquelles on accroche armes et outils.",
    },
    {
      id: 'tributs',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'L’or de Byzance',
      body:
        "Pour éviter leurs raids, l'Empire byzantin verse aux Avars d'énormes tributs en or chaque année.",
    },
    {
      id: 'samo',
      tier: 2,
      type: 'text',
      kicker: 'Résistance',
      title: 'La révolte de Samo',
      body:
        "Selon une chronique franque, vers 623, un marchand franc, Samo, prend la tête des Slaves révoltés contre les Avars et fonde un royaume.",
    },
    {
      id: 'hongrois',
      tier: 2,
      type: 'text',
      kicker: 'Après',
      title: 'Après les Avars',
      body:
        "Après leur disparition, la plaine de Pannonie est occupée par des Slaves, puis, à la fin du IXe siècle, par les Hongrois.",
    },
  ],

  quiz: [
    { id: 'origine', carte: 'steppes', type: 'mcq', prompt: 'D’où viennent les Avars ?', options: ['Des steppes d’Asie centrale', 'Des bords de la mer Baltique', 'Des plaines de Germanie', 'Des déserts d’Arabie'], answer: 0 },
    { id: 'mode', carte: 'steppes', type: 'mcq', prompt: 'Comment se déplacent et combattent les Avars ?', options: ['À cheval', 'En bateau', 'Sur des chars', 'À pied'], answer: 0 },
    { id: 'pays', carte: 'pannonie', type: 'mcq', prompt: 'Dans quel pays actuel s’installent les Avars ?', options: ['La Hongrie', 'L’Allemagne', 'La Pologne', 'La Grèce'], answer: 0 },
    { id: 'gepides', carte: 'pannonie', type: 'mcq', prompt: 'Avec qui les Avars détruisent-ils le royaume des Gépides ?', options: ['Les Lombards', 'Les Byzantins', 'Les Bulgares', 'Les Francs'], answer: 0 },
    { id: 'titre', carte: 'bayan', type: 'mcq', prompt: 'Quel titre porte le chef des Avars ?', options: ['Khagan', 'Calife', 'Tsar', 'Basileus'], answer: 0 },
    { id: 'bayan', carte: 'bayan', type: 'mcq', prompt: 'Sous quel chef les Avars prennent-ils la ville de Sirmium ?', options: ['Bayan Ier', 'Cunimond', 'Alboin', 'Samo'], answer: 0 },
    { id: 'tributs', carte: 'tributs', type: 'mcq', prompt: 'Que verse Byzance aux Avars, chaque année, pour éviter leurs raids ?', options: ['Un tribut en or', 'Un tribut en blé', 'Un tribut en fer', 'Un tribut en bétail'], answer: 0 },
    { id: 'siege', carte: 'constantinople', type: 'mcq', prompt: 'Quelle ville les Avars assiègent-ils en vain en 626 ?', options: ['Constantinople', 'Thessalonique', 'Jérusalem', 'Antioche'], answer: 0 },
    { id: 'perses', carte: 'constantinople', type: 'tf', prompt: 'En 626, les Perses viennent défendre la ville assiégée par les Avars.', answer: false, explanation: 'Les Perses sont au contraire les alliés des Avars contre les Byzantins.' },
    { id: 'consequence-626', carte: 'constantinople', type: 'mcq', prompt: 'Quelle conséquence l’échec du siège de 626 a-t-il pour les Avars ?', options: ['Des peuples soumis se révoltent', 'Ils quittent la plaine du Danube', 'Ils se convertissent au christianisme', 'Ils s’allient aux Francs'], answer: 0 },
    { id: 'slaves', carte: 'slaves', type: 'mcq', prompt: 'Quels peuples les Avars dominent-ils surtout ?', options: ['Des peuples slaves', 'Des peuples baltes', 'Des peuples celtes', 'Des peuples scandinaves'], answer: 0 },
    { id: 'ring', carte: 'francs', type: 'mcq', prompt: 'Comment s’appelle le grand camp fortifié des chefs avars ?', options: ['Le Ring', 'Le Limes', 'La Horde', 'Le Kremlin'], answer: 0 },
    { id: 'charlemagne', carte: 'francs', type: 'mcq', prompt: 'Qui détruit la puissance avare à la fin du VIIIe siècle ?', options: ['Charlemagne', 'Charles Martel', 'Charles le Chauve', 'Otton Ier'], answer: 0 },
    { id: 'etrier', carte: 'etrier', type: 'mcq', prompt: 'Quelle invention les Avars ont-ils sans doute contribué à diffuser en Europe ?', options: ['L’étrier', 'Le papier', 'La poudre', 'La boussole'], answer: 0 },
    { id: 'ceinture', carte: 'ceintures', type: 'tf', prompt: 'Chez les Avars, la ceinture décorée est un signe de rang.', answer: true },
    { id: 'apres', carte: 'hongrois', type: 'mcq', prompt: 'Quel peuple occupe la plaine de Pannonie à la fin du IXe siècle ?', options: ['Les Hongrois', 'Les Petchénègues', 'Les Normands', 'Les Mongols'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire des Avars.', items: ['Destruction des Gépides', 'Prise de Sirmium', 'Grand siège manqué contre les Byzantins', 'Prise du grand camp avar'] },
  ],

  recap: [
    'Des cavaliers venus des steppes s’installent en Pannonie (568)',
    'Sous Bayan Ier, ils rançonnent Byzance ; échec devant Constantinople (626)',
    'Ils dominent des peuples slaves ; les plus anciens étriers de fer d’Europe',
    'Charlemagne détruit leur puissance (791-796) ; ils disparaissent après 822',
  ],
}
