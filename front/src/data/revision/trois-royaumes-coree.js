/** Chapitre rédigé : Trois Royaumes de Corée et Silla (−57 – 935). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'trois',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Trois royaumes rivaux',
      body:
        "Selon les chroniques coréennes, trois royaumes naissent au Ier siècle av. J.-C. : Silla au sud-est, Koguryo au nord et Paekche au sud-ouest. Pendant sept siècles, ils se disputent la péninsule.",
      highlight: { value: '3', label: 'royaumes : Koguryo, Paekche, Silla' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'De trois royaumes à un seul',
      years: [400, 900],
      caption: 'Compare : vers 400, trois royaumes et la confédération de Gaya ; vers 900, le Silla unifié au sud de la péninsule.',
    },
    {
      id: 'gwanggaeto',
      tier: 1,
      type: 'person',
      nom: 'Gwanggaeto le Grand',
      role: 'Roi de Koguryo',
      dates: 'règne 391 – 413',
      description:
        "Il fait de Koguryo la grande puissance du nord-est de l'Asie et conquiert une grande partie de la Mandchourie. Une stèle de plus de six mètres raconte encore ses exploits.",
    },
    {
      id: 'sui',
      tier: 1,
      type: 'war',
      nom: 'Guerre de Koguryo contre les Sui',
      annee: 612,
      adversaires: ['Chine des Sui'],
      allies: ['Koguryo (général Eulji Mundeok)'],
      vainqueur: 'Koguryo',
      consequences:
        "Le général Eulji Mundeok écrase une armée chinoise à la rivière Salsu. Les échecs contre Koguryo contribuent à la chute de la dynastie Sui en 618.",
    },
    {
      id: 'paekche',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Paekche et le Japon',
      body:
        "Le royaume de Paekche entretient des liens étroits avec le Japon. Il lui envoie des lettrés, des artisans, des moines, et lui transmet le bouddhisme et l'écriture chinoise.",
    },
    {
      id: 'seondeok',
      tier: 1,
      type: 'person',
      nom: 'Seondeok',
      role: 'Reine de Silla',
      dates: 'règne 632 – 647',
      description:
        "Première femme à régner sur un royaume coréen, elle prépare l'alliance avec la Chine qui permettra l'unification. Elle fait construire la tour de Cheomseongdae, qui servait sans doute à observer le ciel, même si son usage exact reste discuté. Deux autres reines régneront après elle sur Silla.",
    },
    {
      id: 'unification',
      tier: 1,
      type: 'steps',
      kicker: 'Unification',
      title: 'Comment Silla unifie la Corée',
      items: [
        { year: 660, label: 'Allié à la Chine des Tang, Silla conquiert Paekche' },
        { year: 668, label: 'Les deux alliés prennent Koguryo' },
        { year: 676, label: 'Silla se retourne contre les Tang et les chasse de la péninsule' },
      ],
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Trois Royaumes en dates',
      items: [
        { year: -57, label: 'Fondation de Silla (tradition)' },
        { year: 391, label: 'Gwanggaeto roi de Koguryo' },
        { year: 527, label: 'Silla adopte le bouddhisme' },
        { year: 676, label: 'Silla unifie la péninsule' },
        { year: 935, label: 'Soumission à Goryeo' },
      ],
    },
    {
      id: 'gyeongju',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Gyeongju, la capitale dorée',
      body:
        "La capitale de Silla, Gyeongju, est l'une des grandes villes d'Asie. Ses tombeaux ont livré des couronnes d'or, et le temple de Bulguksa et la grotte de Seokguram sont des chefs-d'œuvre de l'art bouddhiste.",
    },

    // ── Niveau 2 ──
    {
      id: 'os',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Les rangs d’os',
      body:
        "À Silla, la naissance fixe la place de chacun : c'est le système des « rangs d'os ». Seuls les membres du plus haut rang peuvent devenir roi ou reine.",
    },
    {
      id: 'hwarang',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Les hwarang',
      body:
        "Les hwarang sont des groupes de jeunes nobles de Silla. Ils s'entraînent aux armes, à la poésie et à la morale, et fournissent de nombreux chefs militaires.",
    },
    {
      id: 'imprime',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'Un des plus anciens imprimés',
      body:
        "Dans une pagode du temple de Bulguksa, on a retrouvé un texte bouddhiste imprimé avec des planches de bois, daté d'avant 751. C'est l'un des plus anciens imprimés connus au monde.",
    },
    {
      id: 'jangbogo',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Jang Bogo, maître des mers',
      body:
        "Au IXe siècle, le commandant Jang Bogo chasse les pirates et contrôle le commerce maritime entre la Corée, la Chine et le Japon.",
    },
    {
      id: 'coree',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le nom de la Corée',
      body:
        "En 935, Silla se soumet au royaume de Goryeo. Ce nom, inspiré de Koguryo, est à l'origine du mot « Corée ».",
    },
  ],

  quiz: [
    { id: 'trois', carte: 'trois', type: 'mcq', prompt: 'Quels sont les Trois Royaumes de Corée ?', options: ['Koguryo, Paekche et Silla', 'Koguryo, Paekche et Gaya', 'Silla, Goryeo et Joseon', 'Koguryo, Gaya et Silla'], answer: 0 },
    { id: 'nord', carte: 'trois', type: 'mcq', prompt: 'Quel royaume se trouve au nord de la péninsule coréenne ?', options: ['Koguryo', 'Silla', 'Paekche', 'Gaya'], answer: 0 },
    { id: 'gwanggaeto', carte: 'gwanggaeto', type: 'mcq', prompt: 'Quel roi conquérant de Koguryo est surnommé « le Grand » ?', options: ['Gwanggaeto', 'Geunchogo', 'Jinheung', 'Muyeol'], answer: 0 },
    { id: 'salsu', carte: 'sui', type: 'mcq', prompt: 'Quelle dynastie chinoise perd la bataille de la rivière Salsu en 612 ?', options: ['Les Sui', 'Les Han', 'Les Wei', 'Les Jin'], answer: 0 },
    { id: 'consequence-echecs', carte: 'sui', type: 'mcq', prompt: 'À quelle conséquence les échecs face à Koguryo contribuent-ils en Chine ?', options: ['À la chute d’une dynastie', 'À l’abandon du bouddhisme', 'À une invasion japonaise', 'À la conquête du Tibet'], answer: 0 },
    { id: 'japon', carte: 'paekche', type: 'mcq', prompt: 'Quel royaume coréen, très lié au Japon, lui transmet le bouddhisme ?', options: ['Paekche', 'Koguryo', 'Silla', 'Goryeo'], answer: 0 },
    { id: 'seondeok', carte: 'seondeok', type: 'mcq', prompt: 'Quelle reine monte sur le trône de Silla en 632 ?', options: ['Seondeok', 'Jindeok', 'Himiko', 'Suiko'], answer: 0 },
    { id: 'reines', carte: 'seondeok', type: 'tf', prompt: 'Une seule femme a régné sur Silla.', answer: false, explanation: 'Trois reines ont gouverné ce royaume.' },
    { id: 'allie', carte: 'unification', type: 'mcq', prompt: 'Avec quelle puissance Silla s’allie-t-il pour vaincre ses rivaux ?', options: ['La Chine des Tang', 'La Chine des Song', 'La Chine des Wei', 'Le Japon de Yamato'], answer: 0 },
    { id: 'unification', carte: 'unification', type: 'mcq', prompt: 'En quelle année Silla unifie-t-il la péninsule coréenne ?', options: ['676', '476', '576', '776'], answer: 0 },
    { id: 'capitale', carte: 'gyeongju', type: 'mcq', prompt: 'Quelle est la capitale de Silla ?', options: ['Gyeongju', 'Kaesong', 'Pyongyang', 'Séoul'], answer: 0 },
    { id: 'cheomseongdae', carte: 'seondeok', type: 'mcq', prompt: 'À quoi servait sans doute la tour de Cheomseongdae, à Silla ?', options: ['À observer le ciel', 'À défendre la ville', 'À guider les navires', 'À stocker le grain'], answer: 0 },
    { id: 'os', carte: 'os', type: 'mcq', prompt: 'Quel système fixe la place de chacun à Silla selon sa naissance ?', options: ['Les rangs d’os', 'Les neuf provinces', 'Les trois ordres', 'Les quatre peuples'], answer: 0 },
    { id: 'hwarang', carte: 'hwarang', type: 'mcq', prompt: 'Qui sont les hwarang de Silla ?', options: ['De jeunes nobles', 'Des juges du palais', 'Des pirates coréens', 'De riches marchands'], answer: 0 },
    { id: 'imprime', carte: 'imprime', type: 'tf', prompt: 'On a retrouvé à Bulguksa l’un des plus anciens textes imprimés connus.', answer: true },
    { id: 'goryeo', carte: 'coree', type: 'mcq', prompt: 'À quel royaume Silla se soumet-il en 935 ?', options: ['Goryeo', 'Joseon', 'Yamato', 'Koguryo'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de Silla selon la tradition', 'Silla adopte le bouddhisme', 'Silla unifie la péninsule', 'Silla se soumet à un autre royaume'] },
  ],

  recap: [
    'Koguryo, Paekche et Silla se disputent la Corée pendant sept siècles',
    'Koguryo, puissance militaire ; Paekche transmet le bouddhisme au Japon',
    'Allié aux Tang, Silla unifie la péninsule en 676, puis les chasse',
    'Gyeongju, Seokguram, couronnes d’or ; en 935, place à Goryeo',
  ],
}
