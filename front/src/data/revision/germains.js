/** Chapitre rédigé : Peuples germaniques (vers −500 – 476). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'origines',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Les peuples du Nord',
      body:
        "Vers −500, des peuples parlant des langues germaniques vivent dans le nord de l'Allemagne et au Danemark. Ils ne forment pas un État, mais des dizaines de peuples souvent rivaux ; plus tard apparaîtront dans les sources les Cimbres, les Goths, les Francs ou les Saxons.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Les Germains',
      years: [-400, 400],
      caption: 'Compare : vers 400, les peuples germaniques sont aux portes de l’Empire romain, et certains déjà à l’intérieur.',
    },
    {
      id: 'cimbres',
      tier: 1,
      type: 'war',
      nom: 'Bataille d’Arausio',
      annee: -105,
      adversaires: ['République romaine'],
      allies: ['Cimbres et Teutons'],
      vainqueur: 'Cimbres et Teutons',
      consequences:
        "Près d'Orange, les Cimbres et les Teutons écrasent une armée romaine : c'est l'une des pires défaites de Rome. Le général Marius les bat ensuite en −102 et −101.",
    },
    {
      id: 'teutobourg',
      tier: 1,
      type: 'text',
      kicker: 'Guerres',
      title: 'Le désastre de Teutobourg',
      body:
        "En l'an 9, le chef Arminius attire trois légions romaines dans un piège, au milieu des forêts et des marais. Elles sont anéanties. Rome renonce à conquérir la Germanie : le Rhin reste sa frontière.",
      highlight: { value: 'an 9', label: 'bataille de Teutobourg' },
    },
    {
      id: 'frontiere',
      tier: 1,
      type: 'text',
      kicker: 'Échanges',
      title: 'De part et d’autre du Rhin',
      body:
        "Pendant des siècles, Germains et Romains commercent, s'affrontent et se mélangent. Beaucoup de Germains servent dans l'armée romaine, parfois jusqu'aux plus hauts grades.",
    },
    {
      id: 'migrations',
      tier: 1,
      type: 'text',
      kicker: 'Migrations',
      title: 'Les grandes migrations',
      body:
        "À partir de 376, poussés par les Huns ou attirés par les richesses de l'Empire, Goths, Vandales, Francs et autres entrent dans les provinces romaines. En 378, les Goths tuent l'empereur Valens à Andrinople.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Germains en dates',
      items: [
        { year: -105, label: 'Bataille d’Arausio' },
        { year: 9, label: 'Bataille de Teutobourg' },
        { year: 378, label: 'Bataille d’Andrinople' },
        { year: 410, label: 'Sac de Rome par Alaric' },
        { year: 476, label: 'Fin de l’Empire d’Occident' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: '476 : la fin de l’Empire d’Occident',
      body:
        "En 410, les Wisigoths d'Alaric pillent Rome. En 476, le chef germanique Odoacre dépose le dernier empereur d'Occident, Romulus Augustule. Des royaumes germaniques remplacent l'Empire.",
    },
    {
      id: 'langues',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Des langues vivantes',
      body:
        "L'anglais, l'allemand, le néerlandais et les langues scandinaves sont des langues germaniques. Le français leur a aussi emprunté des centaines de mots, comme « guerre », « jardin » ou « bleu ».",
    },

    // ── Niveau 2 ──
    {
      id: 'arminius',
      tier: 2,
      type: 'person',
      nom: 'Arminius',
      role: 'Chef chérusque',
      dates: 'vers −18 – 21',
      description: "Formé dans l'armée romaine, il se retourne contre Rome et anéantit les légions de Varus à Teutobourg. Il est tué plus tard par des membres de son propre peuple.",
    },
    {
      id: 'dieux',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Wotan et Donar',
      body:
        "Les Germains honorent Wotan, dieu de la sagesse et de la guerre, et Donar, dieu du tonnerre, dans des bois sacrés. En anglais, Wednesday et Thursday leur rendent encore hommage.",
    },
    {
      id: 'runes',
      tier: 2,
      type: 'text',
      kicker: 'Écriture',
      title: 'Les runes',
      body:
        "À partir du IIe siècle environ, les Germains gravent des inscriptions en runes, un alphabet aux traits droits, facile à tailler dans le bois ou la pierre.",
    },
    {
      id: 'wulfila',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'La Bible des Goths',
      body:
        "Au IVe siècle, l'évêque Wulfila invente un alphabet pour traduire la Bible en gotique. Les Goths deviennent chrétiens, mais ariens, c'est-à-dire différents des catholiques de Rome.",
    },
    {
      id: 'vandales',
      tier: 2,
      type: 'text',
      kicker: 'Mots',
      title: 'Le mot « vandalisme »',
      body:
        "En 455, les Vandales pillent Rome. Le mot « vandalisme » a été inventé bien plus tard, en 1794, en souvenir de ce pillage.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'origines', type: 'mcq', prompt: 'Où vivent les premiers peuples germaniques connus, vers −500 ?', options: ['Dans le nord de l’Allemagne', 'Dans le sud de l’Italie', 'Dans l’ouest de la France', 'Au bord de la mer Noire'], answer: 0 },
    { id: 'etat', carte: 'origines', type: 'tf', prompt: 'Les Germains forment un seul État uni.', answer: false, explanation: 'Ils forment des dizaines de peuples souvent rivaux.' },
    { id: 'arausio', carte: 'cimbres', type: 'mcq', prompt: 'Quels peuples écrasent une armée romaine à Arausio en −105 ?', options: ['Les Cimbres et les Teutons', 'Les Goths et les Vandales', 'Les Francs et les Saxons', 'Les Carthaginois et les Numides'], answer: 0 },
    { id: 'teutobourg', carte: 'teutobourg', type: 'mcq', prompt: 'Quel chef anéantit trois légions romaines à Teutobourg ?', options: ['Arminius', 'Alaric', 'Odoacre', 'Théodoric'], answer: 0 },
    { id: 'rhin', carte: 'teutobourg', type: 'mcq', prompt: 'Quel fleuve reste la frontière de l’Empire face à la Germanie après Teutobourg ?', options: ['Le Rhin', 'L’Elbe', 'La Seine', 'Le Rhône'], answer: 0 },
    { id: 'armee', carte: 'frontiere', type: 'tf', prompt: 'Beaucoup de Germains servent dans l’armée romaine.', answer: true },
    { id: 'andrinople', carte: 'migrations', type: 'mcq', prompt: 'Quel empereur romain est tué par les Goths à Andrinople en 378 ?', options: ['Valens', 'Julien', 'Théodose', 'Constantin'], answer: 0 },
    { id: 'huns', carte: 'migrations', type: 'mcq', prompt: 'Qu’est-ce qui pousse les Goths vers l’Empire romain à partir de 376 ?', options: ['L’arrivée des Huns', 'Une épidémie de peste', 'Un tremblement de terre', 'Une défaite contre les Perses'], answer: 0 },
    { id: 'alaric', carte: 'fin', type: 'mcq', prompt: 'Qui pille Rome en 410 ?', options: ['Les Wisigoths d’Alaric', 'Les Huns d’Attila', 'Les Francs de Clovis', 'Les Vandales de Genséric'], answer: 0 },
    { id: '476', carte: 'fin', type: 'mcq', prompt: 'Que se passe-t-il en 476 ?', options: ['L’Empire d’Occident prend fin', 'Les Vandales pillent Rome', 'Un Franc devient empereur', 'L’Empire est partagé en deux'], answer: 0 },
    { id: 'odoacre', carte: 'fin', type: 'mcq', prompt: 'Qui dépose Romulus Augustule ?', options: ['Odoacre', 'Clovis', 'Arminius', 'Théodoric'], answer: 0 },
    { id: 'dieux', carte: 'dieux', type: 'mcq', prompt: 'Quel est le dieu germanique du tonnerre ?', options: ['Donar', 'Wotan', 'Taranis', 'Jupiter'], answer: 0 },
    { id: 'runes', carte: 'runes', type: 'mcq', prompt: 'Comment s’appelle l’écriture des Germains ?', options: ['Les runes', 'L’ogham', 'Le cunéiforme', 'Les hiéroglyphes'], answer: 0 },
    { id: 'langues', carte: 'langues', type: 'mcq', prompt: 'Laquelle de ces langues est germanique ?', options: ['L’anglais', 'L’italien', 'Le grec', 'Le portugais'], answer: 0 },
    { id: 'vandalisme', carte: 'vandales', type: 'tf', prompt: 'Le mot « vandalisme » est inventé par les Romains, juste après le pillage de 455.', answer: false, explanation: 'Il est inventé bien plus tard, en 1794, en souvenir de ce pillage de Rome par les Vandales.' },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets ces événements dans l’ordre chronologique.', items: ['Bataille d’Arausio', 'Bataille de Teutobourg', 'Bataille d’Andrinople', 'Sac de Rome'] },
  ],

  recap: [
    'Des dizaines de peuples germaniques, venus du nord de l’Europe',
    'Arausio (−105) puis Teutobourg (9) : le Rhin devient la frontière de Rome',
    'À partir de 376, les grandes migrations ; Andrinople (378), sac de Rome (410)',
    '476 : fin de l’Empire d’Occident ; un héritage dans les langues d’Europe',
  ],
}
