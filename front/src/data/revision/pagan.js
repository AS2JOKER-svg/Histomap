/** Chapitre rédigé : Royaume de Pagan (849 – 1297). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Une ville au bord de l’Irrawaddy',
      body:
        "Selon les chroniques birmanes, la ville de Pagan est entourée de remparts en 849, au bord du grand fleuve Irrawaddy, en Birmanie (Myanmar). D'abord petite principauté, elle va devenir la capitale d'un royaume.",
      highlight: { value: '849', label: 'fondation selon les chroniques' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le royaume de Pagan',
      years: [1000, 1200],
      caption: 'Compare : de la région de Pagan, le royaume s’étend sur toute la vallée de l’Irrawaddy.',
    },
    {
      id: 'anawrahta',
      tier: 1,
      type: 'person',
      nom: 'Anawrahta',
      role: 'Roi de Pagan',
      dates: 'règne 1044 – 1077',
      description:
        "Il unifie pour la première fois la vallée de l'Irrawaddy et fait du bouddhisme theravada la religion du royaume. Il est considéré comme le fondateur de la Birmanie.",
    },
    {
      id: 'thaton',
      tier: 1,
      type: 'war',
      nom: 'Conquête de Thaton',
      annee: 1057,
      adversaires: ['Royaume môn de Thaton'],
      allies: ['Pagan (Anawrahta)'],
      vainqueur: 'Pagan',
      consequences:
        "Selon les chroniques, Anawrahta prend Thaton et ramène à Pagan des moines, des textes bouddhistes et des artisans. Les historiens discutent aujourd'hui l'importance de cet épisode.",
    },
    {
      id: 'temples',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Une plaine de temples',
      body:
        "En deux siècles et demi, rois, nobles et riches habitants font construire plus de 10 000 temples et stupas dans la plaine de Pagan. Faire bâtir un temple est un acte de mérite pour une meilleure renaissance.",
      highlight: { value: '10 000', label: 'temples et stupas construits' },
    },
    {
      id: 'ecriture',
      tier: 1,
      type: 'text',
      kicker: 'Écriture',
      title: 'Naissance de l’écriture birmane',
      body:
        "L'écriture birmane, aux lettres arrondies, apparaît à cette époque, sans doute à partir de celle des Môns. C'est toujours celle de la Birmanie aujourd'hui.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Pagan en dates',
      items: [
        { year: 849, label: 'Fondation de Pagan' },
        { year: 1044, label: 'Anawrahta roi' },
        { year: 1105, label: 'Temple d’Ananda' },
        { year: 1287, label: 'Invasion mongole' },
        { year: 1297, label: 'Fin du royaume' },
      ],
    },
    {
      id: 'mongols',
      tier: 1,
      type: 'war',
      nom: 'Invasions mongoles de la Birmanie',
      annee: 1277,
      adversaires: ['Empire mongol de Chine (Kubilai Khan)'],
      allies: ['Pagan'],
      vainqueur: 'Empire mongol',
      consequences:
        "Pagan refuse de se soumettre à Kubilai Khan. Battu en 1277, il est envahi en 1287 et se disloque ; le dernier roi est renversé en 1297.",
    },
    {
      id: 'aujourdhui',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Bagan aujourd’hui',
      body:
        "Plus de 2 000 temples subsistent dans la plaine de Bagan, inscrite au patrimoine mondial de l'UNESCO en 2019. Beaucoup ont été endommagés par des tremblements de terre.",
    },

    // ── Niveau 2 ──
    {
      id: 'myazedi',
      tier: 2,
      type: 'text',
      kicker: 'Sources',
      title: 'La stèle de Myazedi',
      body:
        "Gravée en 1113, elle porte le même texte en quatre langues : pyu, môn, birman ancien et pali. Comme la pierre de Rosette, elle a aidé les chercheurs à déchiffrer une langue disparue, le pyu.",
    },
    {
      id: 'ananda',
      tier: 2,
      type: 'text',
      kicker: 'Architecture',
      title: 'Le temple d’Ananda',
      body:
        "Achevé vers 1105 sous le roi Kyansittha, il a la forme d'une croix et abrite quatre grandes statues du Bouddha debout, tournées vers les quatre points cardinaux.",
    },
    {
      id: 'nats',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les nats',
      body:
        "À côté du bouddhisme, les Birmans continuent d'honorer les nats, des esprits protecteurs des lieux, des familles et des villages. Ce culte existe toujours.",
    },
    {
      id: 'monasteres',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Trop de dons ?',
      body:
        "Les fidèles donnent aux monastères des terres et des travailleurs qui ne paient pas d'impôts. À la longue, ces dons appauvrissent le trésor royal et affaiblissent le royaume.",
    },
    {
      id: 'fuite',
      tier: 2,
      type: 'text',
      kicker: 'Récit',
      title: 'Le roi qui s’enfuit',
      body:
        "Le roi Narathihapate est resté dans les chroniques sous le surnom de « roi qui s'enfuit devant les Chinois » : il a quitté sa capitale à l'approche des Mongols.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'fondation', type: 'mcq', prompt: 'Dans quel pays actuel se trouve Pagan ?', options: ['La Birmanie', 'La Thaïlande', 'Le Vietnam', 'Le Laos'], answer: 0, explanation: 'La Birmanie s’appelle aussi le Myanmar.' },
    { id: 'fleuve', carte: 'fondation', type: 'mcq', prompt: 'Au bord de quel fleuve se trouve Pagan ?', options: ['L’Irrawaddy', 'Le Mékong', 'Le Gange', 'Le Brahmapoutre'], answer: 0 },
    { id: 'anawrahta', carte: 'anawrahta', type: 'mcq', prompt: 'Quel roi de Pagan unifie la région au XIe siècle ?', options: ['Anawrahta', 'Jayavarman VII', 'Narathihapate', 'Naresuan'], answer: 0 },
    { id: 'religion', carte: 'anawrahta', type: 'mcq', prompt: 'Quelle religion devient celle du royaume de Pagan au XIe siècle ?', options: ['Le bouddhisme', 'L’hindouisme', 'Le christianisme', 'L’islam'], answer: 0, explanation: 'Il s’agit du bouddhisme theravada.' },
    { id: 'thaton', carte: 'thaton', type: 'mcq', prompt: 'Selon les chroniques, quel royaume Pagan conquiert-il en 1057 ?', options: ['Thaton', 'Srivijaya', 'Sukhothai', 'Le Champa'], answer: 0 },
    { id: 'temples', carte: 'temples', type: 'mcq', prompt: 'Combien de temples et stupas sont construits à Pagan ?', options: ['Plus de 10 000', 'Plus d’un million', 'Environ 1 000', 'Environ 100'], answer: 0 },
    { id: 'merite', carte: 'temples', type: 'tf', prompt: 'À Pagan, construire un temple est vu comme un acte de mérite.', answer: true },
    { id: 'ecriture', carte: 'ecriture', type: 'mcq', prompt: 'À partir de quelle écriture naît sans doute celle du royaume de Pagan ?', options: ['Celle des Môns', 'Celle des Chinois', 'Celle des Arabes', 'Celle des Grecs'], answer: 0 },
    { id: 'myazedi', carte: 'myazedi', type: 'mcq', prompt: 'En combien de langues est gravée la stèle de Myazedi ?', options: ['Quatre', 'Trois', 'Deux', 'Six'], answer: 0 },
    { id: 'pyu', carte: 'myazedi', type: 'mcq', prompt: 'Quelle langue disparue la stèle de Myazedi a-t-elle aidé à déchiffrer ?', options: ['Le pyu', 'Le cham', 'Le khmer', 'Le tokharien'], answer: 0 },
    { id: 'ananda', carte: 'ananda', type: 'mcq', prompt: 'Quelle forme a le temple d’Ananda, à Pagan ?', options: ['Une croix', 'Un cercle', 'Une étoile', 'Un lotus'], answer: 0 },
    { id: 'nats', carte: 'nats', type: 'mcq', prompt: 'Que sont les nats ?', options: ['Des esprits', 'Des moines', 'Des poètes', 'Des temples'], answer: 0, explanation: 'Ils protègent les lieux, les familles et les villages.' },
    { id: 'dons', carte: 'monasteres', type: 'mcq', prompt: 'Qu’est-ce qui appauvrit le trésor royal de Pagan à la longue ?', options: ['Des dons aux monastères', 'La construction de navires', 'Le commerce avec la Chine', 'Des achats d’épices'], answer: 0, explanation: 'Les terres et les travailleurs donnés ne rapportent plus d’impôts.' },
    { id: 'mongols', carte: 'mongols', type: 'mcq', prompt: 'Quels envahisseurs affaiblissent le royaume de Pagan à la fin du XIIIe siècle ?', options: ['Les Mongols', 'Les Khmers', 'Les Arabes', 'Les Chams'], answer: 0 },
    { id: 'unesco', carte: 'aujourdhui', type: 'tf', prompt: 'Tous les temples de Pagan ont aujourd’hui disparu.', answer: false, explanation: 'Beaucoup subsistent, et le site est inscrit au patrimoine mondial de l’UNESCO depuis 2019.' },
    { id: 'ordre', carte: ['fondation', 'anawrahta', 'chronologie', 'mongols'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Construction des remparts de la ville', 'Unification de la vallée', 'Achèvement du temple d’Ananda', 'Renversement du dernier roi'] },
  ],

  recap: [
    'Pagan, au bord de l’Irrawaddy, fondée en 849 selon les chroniques',
    'Anawrahta unifie la Birmanie et impose le bouddhisme theravada',
    'Plus de 10 000 temples ; naissance de l’écriture birmane',
    'Les invasions mongoles font chuter le royaume (1287-1297)',
  ],
}
