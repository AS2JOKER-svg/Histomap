/** Chapitre rédigé : Pays de Pount (≈ 2500 – 1000 av. J.-C., connu par les sources égyptiennes). */
export default {
  readingTime: 3,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'mystere',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Un pays connu par les Égyptiens',
      body:
        "Pount est un pays lointain avec lequel l'Égypte commerce pendant plus de mille ans. Ses habitants n'ont laissé aucun texte : tout ce que l'on sait vient des inscriptions et des images égyptiennes. On ignore même où se trouvait exactement sa capitale.",
      highlight: { value: '≈ 2500 – 1100 av. J.-C.', label: 'période des expéditions égyptiennes connues' },
    },
    {
      id: 'ou',
      tier: 1,
      type: 'text',
      kicker: 'Territoire',
      title: 'Où se trouvait Pount ?',
      body:
        "On sait que les Égyptiens s'y rendaient par la mer Rouge. La plupart des historiens placent Pount dans le sud de cette mer : sur les côtes de l'actuel Soudan, de l'Érythrée, de l'Éthiopie, de Djibouti ou de la Somalie, peut-être aussi en Arabie. La question n'est pas tranchée.",
    },
    {
      id: 'expeditions',
      tier: 1,
      type: 'dates',
      kicker: 'Durée',
      title: 'Les expéditions vers Pount (dates approximatives)',
      items: [
        { year: -2480, label: 'Sous le pharaon Sahourê, première expédition bien documentée' },
        { year: -2000, label: 'Vers 2000 av. J.-C., nouvelles expéditions sous le Moyen Empire' },
        { year: -1470, label: 'Vers 1470 av. J.-C., grande expédition de la reine Hatchepsout' },
        { year: -1150, label: 'Vers 1150 av. J.-C., dernière grande expédition connue, sous Ramsès III' },
      ],
    },
    {
      id: 'produits',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Les trésors de Pount',
      body:
        "Les Égyptiens rapportent de Pount de l'encens et de la myrrhe, des résines parfumées brûlées dans les temples et utilisées pour l'embaumement. Ils ramènent aussi de l'or, de l'ébène, de l'ivoire, des peaux de panthère et des babouins. En échange, ils offrent des bijoux, des armes et des outils.",
    },
    {
      id: 'hatchepsout',
      tier: 1,
      type: 'text',
      kicker: 'Apogée',
      title: 'L’expédition d’Hatchepsout',
      body:
        "Vers 1470 av. J.-C., la reine-pharaon Hatchepsout envoie cinq navires vers Pount. L'expédition est racontée en images sur les murs de son temple de Deir el-Bahari, près de Thèbes. On y voit même des arbres à encens rapportés vivants, dans des paniers, pour être replantés en Égypte.",
      highlight: { value: '5 navires', label: "envoyés par Hatchepsout vers Pount" },
    },
    {
      id: 'ati',
      tier: 1,
      type: 'person',
      nom: 'Ati',
      role: 'Reine de Pount',
      dates: 'vers 1470 av. J.-C.',
      description: "Épouse du roi Parahou, elle est représentée sur les reliefs de Deir el-Bahari accueillant les Égyptiens. Ces images, avec leurs maisons sur pilotis et leurs palmiers, sont la meilleure source sur la vie à Pount.",
    },
    {
      id: 'pays-dieux',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le « pays du dieu »',
      body:
        "Les Égyptiens appellent Pount Ta-netjer, « le pays du dieu ». Pour eux, c'est une terre presque légendaire, liée à la déesse Hathor, appelée « dame de Pount ». Les parfums qui en viennent sont considérés comme dignes des dieux.",
    },

    // ── Niveau 2 ──
    {
      id: 'port',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Le port retrouvé',
      body:
        "Au début des années 2000, des archéologues fouillent Mersa Gaouasis, sur la côte égyptienne de la mer Rouge. Ils y trouvent des grottes-entrepôts, des cordages, des morceaux de navires et des caisses portant l'inscription « merveilles de Pount ». Les bateaux étaient transportés en pièces à travers le désert, puis assemblés au bord de la mer.",
    },
    {
      id: 'babouins',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Les babouins mènent l’enquête',
      body:
        "En 2020, des chercheurs étudient des momies de babouins conservées dans des tombes égyptiennes. L'analyse chimique de leurs restes montre que certains venaient sans doute d'une région allant de l'Érythrée à la Somalie. Cela renforce l'idée que Pount se trouvait dans la Corne de l'Afrique.",
    },
    {
      id: 'paix',
      tier: 2,
      type: 'text',
      kicker: 'Monde',
      title: 'Un commerce pacifique',
      body:
        "Aucune source ne parle d'une guerre entre l'Égypte et Pount. Les Égyptiens présentent ces échanges comme des « tributs », mais il s'agit surtout de commerce. C'est l'un des plus anciens échanges maritimes à longue distance connus.",
    },
  ],

  quiz: [
    { id: 'source', carte: 'mystere', type: 'mcq', prompt: 'Par quelles sources connaît-on surtout le pays de Pount ?', options: ['Les textes et images égyptiens', 'Les tablettes d’argile babyloniennes', 'Les récits des géographes romains', 'Les chroniques des voyageurs arabes'], answer: 0 },
    { id: 'mer', carte: 'ou', type: 'mcq', prompt: 'Par quelle mer les Égyptiens rejoignaient-ils Pount ?', options: ['La mer Rouge', 'La mer Méditerranée', 'La mer Noire', 'La mer Égée'], answer: 0 },
    { id: 'localisation', carte: 'ou', type: 'tf', prompt: "Les historiens savent avec certitude où se trouvait Pount.", answer: false, explanation: "Plusieurs régions côtières restent possibles : la question n'est toujours pas tranchée par les historiens." },
    { id: 'corne', carte: 'babouins', type: 'mcq', prompt: 'Dans quelle région la plupart des historiens placent-ils Pount ?', options: ["La Corne de l'Afrique", "L'Afrique australe", 'Le bassin du fleuve Congo', "L'Afrique du Nord-Ouest"], answer: 0 },
    { id: 'resines', carte: 'produits', type: 'mcq', prompt: 'Quelles résines parfumées les Égyptiens cherchent-ils à Pount ?', options: ["L'encens et la myrrhe", 'Le goudron de bouleau', 'La laque et le camphre', 'La résine d’ambre jaune'], answer: 0 },
    { id: 'usage', carte: 'produits', type: 'mcq', prompt: 'Pourquoi les résines parfumées de Pount sont-elles si recherchées en Égypte ?', options: ["Elles servent aux temples et à l'embaumement", 'Elles servent à sceller les pierres des pyramides', 'Elles servent à teindre les tuniques des soldats', 'Elles servent à nourrir le bétail pendant l’hiver'], answer: 0 },
    { id: 'animaux', carte: 'produits', type: 'mcq', prompt: 'Quels animaux les Égyptiens rapportent-ils de Pount ?', options: ['Des babouins', 'Des tigres d’Asie', 'Des ours bruns', 'Des chameaux à deux bosses'], answer: 0 },
    { id: 'sahoure', carte: 'expeditions', type: 'mcq', prompt: 'Sous quel pharaon a lieu la première expédition bien documentée vers Pount ?', options: ['Sahourê', 'Ramsès II', 'Akhenaton', 'Toutânkhamon'], answer: 0 },
    { id: 'hatchepsout', carte: 'hatchepsout', type: 'mcq', prompt: 'Quelle reine-pharaon envoie une célèbre expédition vers Pount vers 1470 av. J.-C. ?', options: ['Hatchepsout', 'Cléopâtre VII', 'Cléopâtre Séléné', 'Néfertiti'], answer: 0 },
    { id: 'temple', carte: 'hatchepsout', type: 'mcq', prompt: 'Dans quel monument égyptien la grande expédition vers Pount menée vers 1470 av. J.-C. est-elle sculptée ?', options: ['Au temple de Deir el-Bahari', 'Dans la pyramide de Khéops', 'Au grand temple d’Abou Simbel', 'Au temple ptolémaïque d’Edfou'], answer: 0 },
    { id: 'arbres', carte: 'hatchepsout', type: 'tf', prompt: 'Les Égyptiens rapportent de Pount des arbres à parfum vivants, dans des paniers.', answer: true },
    { id: 'ati', carte: 'ati', type: 'mcq', prompt: 'Comment s’appelle la reine de Pount représentée accueillant les Égyptiens vers 1470 av. J.-C. ?', options: ['Ati', 'Néfertiti', 'Tanit', 'Amanirenas'], answer: 0 },
    { id: 'ta-netjer', carte: 'pays-dieux', type: 'mcq', prompt: 'Que signifie Ta-netjer, le nom égyptien de Pount ?', options: ['Le pays du dieu', "Le pays de l'or", 'Le pays du sud', "Le pays de l'arc"], answer: 0 },
    { id: 'hathor', carte: 'pays-dieux', type: 'mcq', prompt: 'Quelle déesse égyptienne est appelée « dame de Pount » ?', options: ['Hathor', 'Isis', 'Bastet', 'Nephtys'], answer: 0 },
    { id: 'guerre', carte: 'paix', type: 'tf', prompt: "L'Égypte a conquis Pount par une grande guerre.", answer: false, explanation: "Aucune source ne mentionne de guerre : les relations sont commerciales." },
    { id: 'gaouasis', carte: 'port', type: 'mcq', prompt: "Quel port égyptien d'où partaient les navires vers Pount a été fouillé au début des années 2000 ?", options: ['Mersa Gaouasis', 'Héracléion-Thônis', 'Mersa Matrouh', 'Alexandrie'], answer: 0 },
    { id: 'ordre', carte: ['expeditions', 'babouins'], type: 'order', prompt: "Remets dans l'ordre.", items: ['Première expédition bien documentée', 'Expéditions du Moyen Empire', 'Dernière grande expédition sous Ramsès III', 'Analyse chimique de momies animales'] },
    { id: 'pourquoi-mystere', carte: 'mystere', type: 'mcq', prompt: 'Pourquoi ignore-t-on encore tant de choses sur les habitants de Pount ?', options: ['Ils n’ont laissé aucun texte écrit', 'Une éruption a englouti leur capitale', 'Leurs rois brûlaient les bibliothèques', 'Leurs archives ont sombré dans l’océan'], answer: 0 },
  ],

  recap: [
    "Un pays lointain de la mer Rouge, sans doute dans la Corne de l'Afrique",
    "Connu seulement par les sources égyptiennes, de Sahourê à Ramsès III",
    'Encens, myrrhe, or, ébène et babouins contre bijoux et outils',
    "Vers 1470 av. J.-C. : l'expédition d'Hatchepsout, gravée à Deir el-Bahari",
  ],
}
