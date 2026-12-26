/** Chapitre rédigé : Huns (vers 370 – 469). */
export default {
  readingTime: 5,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'arrivee',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des cavaliers venus d’Asie',
      body:
        "Vers 370, des nomades venus des steppes d'Asie centrale apparaissent au nord de la mer Noire : les Huns. Archers à cheval redoutables, ils soumettent les Alains puis une partie des Goths. Leur origine exacte reste discutée.",
      highlight: { value: '≈ 370', label: 'arrivée des Huns en Europe' },
    },
    {
      id: 'goths',
      tier: 1,
      type: 'text',
      kicker: 'Conséquences',
      title: 'Le grand ébranlement',
      body:
        "Pour fuir les Huns, des dizaines de milliers de Goths demandent en 376 à entrer dans l'Empire romain. Mal accueillis, ils se révoltent et battent l'empereur Valens à Andrinople en 378. D'autres peuples suivent : c'est le début des grandes migrations qui affaiblissent Rome.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’empire hunnique',
      years: [400],
      caption: 'Depuis la plaine de Hongrie, les Huns dominent de nombreux peuples entre le Rhin et les steppes.',
    },
    {
      id: 'attila',
      tier: 1,
      type: 'person',
      nom: 'Attila',
      role: 'Roi des Huns',
      dates: 'vers 395 – 453',
      description:
        "Roi avec son frère Bleda à partir de 434, puis seul après 445, il domine les peuples d'Europe centrale. L'Empire romain d'Orient lui verse chaque année des centaines de kilos d'or pour éviter ses invasions.",
    },
    {
      id: 'tribut',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Richesse',
      value: '2 100',
      label: 'livres d’or par an versées par l’Empire d’Orient (447)',
      caption: "Après une invasion dévastatrice des Balkans, Constantinople accepte de payer un énorme tribut annuel, soit environ 700 kilos d'or.",
    },
    {
      id: 'catalauniques',
      tier: 1,
      type: 'war',
      nom: 'Bataille des champs Catalauniques',
      annee: 451,
      adversaires: ['Romains d’Aetius', 'Wisigoths', 'Francs', 'Alains'],
      allies: ['Huns d’Attila', 'Ostrogoths', 'Gépides'],
      vainqueur: 'Romains et Wisigoths (Attila se retire)',
      consequences:
        "En Champagne, la coalition menée par le général Aetius arrête Attila. Le roi wisigoth Théodoric Ier est tué. Attila se retire de Gaule, mais envahit l'Italie l'année suivante.",
    },
    {
      id: 'italie',
      tier: 1,
      type: 'text',
      kicker: 'Conquêtes',
      title: 'L’Italie ravagée',
      body:
        "En 452, Attila détruit Aquilée, puis pille Milan et Pavie. Il se retire après avoir reçu une ambassade conduite par le pape Léon Ier. La famine, les épidémies dans son armée et une attaque de l'Empire d'Orient l'y ont sans doute aussi poussé.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Un siècle de puissance',
      items: [
        { year: 370, label: 'Les Huns arrivent au nord de la mer Noire' },
        { year: 376, label: 'Les Goths fuient dans l’Empire romain' },
        { year: 434, label: 'Attila et Bleda rois' },
        { year: 451, label: 'Bataille des champs Catalauniques' },
        { year: 453, label: 'Mort d’Attila' },
        { year: 454, label: 'Défaite de la Nedao' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Un empire qui s’effondre',
      body:
        "Attila meurt en 453, la nuit de ses noces. Ses fils se disputent l'héritage. En 454, les peuples soumis, menés par les Gépides, se révoltent et les écrasent à la bataille de la Nedao. En quelques années, l'empire hunnique disparaît.",
    },

    // ── Niveau 2 ──
    {
      id: 'priscus',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Un dîner chez Attila',
      body:
        "En 449, le diplomate Priscus accompagne une ambassade de Constantinople. Il décrit le village de bois d'Attila et un banquet : les invités boivent dans des coupes d'or et d'argent, mais Attila mange dans une assiette de bois et boit dans une coupe de bois.",
    },
    {
      id: 'aetius',
      tier: 2,
      type: 'person',
      nom: 'Aetius',
      role: 'Général romain',
      dates: 'vers 391 – 454',
      description:
        "Ancien otage chez les Huns, il les connaît bien et les emploie longtemps comme mercenaires. En 451, il réunit Romains et Wisigoths contre Attila. L'empereur Valentinien III le tue de sa propre main en 454.",
    },
    {
      id: 'honoria',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'L’anneau d’Honoria',
      body:
        "En 450, Honoria, sœur de l'empereur d'Occident, envoie son anneau à Attila pour échapper à un mariage forcé. Attila y voit une demande en mariage et réclame en dot la moitié de l'Empire d'Occident : un prétexte pour l'envahir.",
    },
    {
      id: 'arc',
      tier: 2,
      type: 'text',
      kicker: 'Armée',
      title: 'L’arc asymétrique',
      body:
        "Les Huns utilisent un arc composite fait de bois, de corne et de tendons, plus long au-dessus de la poignée qu'en dessous. Très puissant, il leur permet de tirer au galop avec précision.",
    },
    {
      id: 'legende',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le « fléau de Dieu »',
      body:
        "Plus tard, des auteurs chrétiens surnomment Attila le « fléau de Dieu », envoyé pour punir les péchés. Il devient Etzel dans la Chanson des Nibelungen. Les Hongrois, arrivés bien plus tard, forment un peuple distinct, même si des légendes médiévales les ont rattachés aux Huns.",
    },
  ],

  quiz: [
    { id: 'origine', carte: 'arrivee', type: 'mcq', prompt: 'D’où viennent les Huns ?', options: ['Des steppes d’Asie', 'De Scandinavie', 'Du delta du Nil', 'Du sud de l’Inde'], answer: 0 },
    { id: 'arrivee', carte: 'arrivee', type: 'mcq', prompt: 'Vers quand les Huns arrivent-ils au nord de la mer Noire ?', options: ['Vers 370', 'Vers 270', 'Vers 470', 'Vers 570'], answer: 0 },
    { id: 'goths', carte: 'goths', type: 'mcq', prompt: 'Quel peuple fuit les Huns et entre dans l’Empire romain en 376 ?', options: ['Les Goths', 'Les Francs', 'Les Vandales', 'Les Saxons'], answer: 0 },
    { id: 'roi', carte: 'attila', type: 'mcq', prompt: 'Quel roi des Huns domine les peuples d’Europe centrale après 445 ?', options: ['Attila', 'Alaric', 'Genséric', 'Théodoric'], answer: 0 },
    { id: 'bleda', carte: 'attila', type: 'mcq', prompt: 'Avec qui le plus célèbre roi des Huns partage-t-il d’abord le pouvoir, à partir de 434 ?', options: ['Son frère Bleda', 'Son fils Ellac', 'Sa sœur Honoria', 'Son cousin Alaric'], answer: 0 },
    { id: 'tribut', carte: 'tribut', type: 'mcq', prompt: 'Que verse chaque année l’Empire romain d’Orient au roi des Huns pour éviter ses invasions ?', options: ['Des centaines de kilos d’or', 'Des milliers de chevaux', 'Des dizaines de navires', 'Des tonnes de blé et de vin'], answer: 0 },
    { id: 'catalauniques', carte: 'catalauniques', type: 'mcq', prompt: 'Dans quelle région actuelle se déroule la bataille des champs Catalauniques ?', options: ['En Champagne', 'En Provence', 'En Rhénanie', 'Dans les Alpes'], answer: 0 },
    { id: 'aetius', carte: 'catalauniques', type: 'mcq', prompt: 'Quel général romain arrête les Huns en Gaule en 451 ?', options: ['Aetius', 'Ricimer', 'Bélisaire', 'Stilicon'], answer: 0 },
    { id: 'wisigoths', carte: 'aetius', type: 'tf', prompt: 'En 451, les Wisigoths combattent aux côtés des Romains contre les Huns.', answer: true },
    { id: 'aquilee', carte: 'italie', type: 'mcq', prompt: 'Quelle ville d’Italie les Huns détruisent-ils en 452 ?', options: ['Aquilée', 'Ravenne', 'Syracuse', 'Naples'], answer: 0 },
    { id: 'pape', carte: 'italie', type: 'mcq', prompt: 'Quel pape conduit une ambassade auprès du roi des Huns en 452 ?', options: ['Léon Ier', 'Damase Ier', 'Jules Ier', 'Grégoire Ier'], answer: 0 },
    { id: 'pourquoi-italie', carte: 'italie', type: 'mcq', prompt: 'Outre l’ambassade du pape, qu’est-ce qui pousse sans doute les Huns à quitter l’Italie en 452 ?', options: ['La famine et les épidémies', 'Une défaite près de Rome', 'L’arrivée des Wisigoths', 'Une révolte des Ostrogoths'], answer: 0 },
    { id: 'priscus', carte: 'priscus', type: 'mcq', prompt: 'Selon Priscus, dans quoi le roi des Huns mange-t-il pendant un banquet ?', options: ['Une assiette de bois', 'Une assiette d’argent', 'Une coupe de cristal', 'Un plat d’or'], answer: 0 },
    { id: 'nedao', carte: 'fin', type: 'mcq', prompt: 'Quelle bataille de 454 marque la fin de la puissance des Huns ?', options: ['La Nedao', 'Andrinople', 'Vouillé', 'Tolbiac'], answer: 0 },
    { id: 'hongrie', carte: 'legende', type: 'tf', prompt: 'Les Huns et les Hongrois arrivent en Europe à la même époque.', answer: false, explanation: 'Les Hongrois s’installent en Europe centrale bien plus tard, à la fin du IXe siècle ; des légendes les ont rattachés aux Huns.' },
    { id: 'arc', carte: 'arc', type: 'mcq', prompt: 'Avec quelle arme les cavaliers huns tirent-ils au galop ?', options: ['Un arc composite', 'Une fronde', 'Une arbalète', 'Une hache de jet'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'goths', 'fin'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Les Huns arrivent au nord de la mer Noire', 'Défaite de l’empereur Valens', 'Bataille des champs Catalauniques', 'Révolte des peuples soumis aux Huns'] },
  ],

  recap: [
    'Vers 370 : les Huns arrivent en Europe et poussent les Goths dans l’Empire',
    'Attila (434-453) rançonne l’Empire d’Orient',
    '451 : arrêté aux champs Catalauniques ; 452 : invasion de l’Italie',
    '454 : défaite de la Nedao, fin de l’empire hunnique',
  ],
}
