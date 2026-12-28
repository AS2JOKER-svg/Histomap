/** Chapitre rédigé : Pueblos ancestraux (vers 750 – 1300). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'desert',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des paysans du désert',
      body:
        "Dans les déserts du sud-ouest des États-Unis, là où se rejoignent l'Arizona, le Nouveau-Mexique, le Colorado et l'Utah, des paysans cultivent le maïs, les haricots et les courges en recueillant chaque goutte de pluie.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le pays des Pueblos ancestraux',
      years: [900],
      caption: 'Vers 900, les Pueblos ancestraux occupent la région des « Four Corners ».',
    },
    {
      id: 'pueblos',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Des villages de pierre',
      body:
        "À partir de 750 environ, ils construisent des villages de maisons accolées, en pierre et en adobe, sur plusieurs étages. Les Espagnols appelleront plus tard ces villages des « pueblos ».",
      highlight: { value: 'vers 750', label: 'premiers villages pueblos' },
    },
    {
      id: 'kivas',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Les kivas',
      body:
        "Les cérémonies ont lieu dans les kivas, des salles rondes souvent enterrées, où l'on entre par une échelle à travers le toit. Elles sont toujours utilisées par les peuples pueblos d'aujourd'hui.",
    },
    {
      id: 'chaco',
      tier: 1,
      type: 'text',
      kicker: 'Ville',
      title: 'Chaco Canyon',
      body:
        "De 850 à 1150 environ, Chaco Canyon devient le grand centre de la région. Pueblo Bonito compte des centaines de pièces sur quatre ou cinq étages, et des routes rectilignes relient Chaco à des dizaines de villages.",
    },
    {
      id: 'echanges',
      tier: 1,
      type: 'text',
      kicker: 'Échanges',
      title: 'Turquoise, aras et cacao',
      body:
        "À Chaco, on a retrouvé des milliers d'objets de turquoise, des squelettes d'aras rouges venus du Mexique et des traces de cacao dans des vases : la preuve d'échanges à très longue distance.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Pueblos ancestraux en dates',
      items: [
        { year: 750, label: 'Premiers villages pueblos' },
        { year: 850, label: 'Grandes maisons de Chaco' },
        { year: 1130, label: 'Début d’une longue sécheresse' },
        { year: 1190, label: 'Premiers villages des falaises à Mesa Verde' },
        { year: 1300, label: 'Grandes migrations' },
      ],
    },
    {
      id: 'mesaverde',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Les villages des falaises',
      body:
        "À partir de la fin du XIIe siècle, vers 1190, et surtout au XIIIe siècle, beaucoup d'habitants s'installent à l'abri de grandes falaises, comme à Mesa Verde, dans le Colorado. Le plus grand village, le Cliff Palace, compte environ 150 pièces.",
    },
    {
      id: 'migrations',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Le grand départ',
      body:
        "Vers 1300, une grande sécheresse et des conflits poussent les habitants à quitter la région. Ils rejoignent le sud et l'est : leurs descendants sont les Hopi, les Zuni et les autres peuples pueblos d'aujourd'hui.",
    },

    // ── Niveau 2 ──
    {
      id: 'eau',
      tier: 2,
      type: 'text',
      kicker: 'Techniques',
      title: 'Recueillir la pluie',
      body:
        "Pour cultiver dans le désert, ils construisent de petits barrages, des canaux et des réservoirs qui recueillent l'eau des orages.",
    },
    {
      id: 'soleil',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Le Soleil et la Lune',
      body:
        "Certains bâtiments de Chaco sont alignés sur les levers du Soleil et de la Lune. Une gravure sur une butte semble marquer les solstices grâce à un rayon de lumière.",
    },
    {
      id: 'poterie',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Les poteries noir et blanc',
      body:
        "Les potières décorent leurs vases de motifs géométriques noirs sur fond blanc, que l'on retrouve dans toute la région.",
    },
    {
      id: 'nom',
      tier: 2,
      type: 'text',
      kicker: 'Mots',
      title: 'Anasazi ou Pueblos ancestraux ?',
      body:
        "On les a longtemps appelés « Anasazi », un mot venu de la langue navajo. Les peuples pueblos préfèrent aujourd'hui parler de « Pueblos ancestraux ».",
    },
    {
      id: 'unesco',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Au patrimoine mondial',
      body:
        "Mesa Verde, inscrite en 1978, est l'un des tout premiers sites du patrimoine mondial de l'UNESCO ; la culture chaco l'est depuis 1987.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'desert', type: 'mcq', prompt: 'Dans quel pays actuel vivaient les Pueblos ancestraux ?', options: ['Les États-Unis', 'Le Guatemala', 'Les Bahamas', 'Le Canada'], answer: 0 },
    { id: 'milieu', carte: 'desert', type: 'mcq', prompt: 'Dans quel milieu les Pueblos ancestraux cultivent-ils leurs champs ?', options: ['Un désert', 'Une jungle', 'Une toundra', 'Un marais'], answer: 0 },
    { id: 'cultures', carte: 'desert', type: 'mcq', prompt: 'Quelles plantes les Pueblos ancestraux cultivent-ils ?', options: ['Maïs, haricots et courges', 'Manioc, vanille et cacao', 'Blé, orge et lentilles', 'Pommes de terre, quinoa et coca'], answer: 0 },
    { id: 'kiva', carte: 'kivas', type: 'mcq', prompt: 'Qu’est-ce qu’une kiva ?', options: ['Une salle de cérémonie', 'Un réservoir d’eau', 'Un grenier à grains', 'Une tour de guet en pierre'], answer: 0 },
    { id: 'chaco', carte: 'chaco', type: 'mcq', prompt: 'Quel est le grand centre des Pueblos ancestraux vers 1050 ?', options: ['Chaco Canyon', 'Tenochtitlan', 'Moundville', 'Cahokia'], answer: 0 },
    { id: 'bonito', carte: 'chaco', type: 'mcq', prompt: 'Combien de pièces compte le grand bâtiment de Pueblo Bonito ?', options: ['Plusieurs centaines', 'Des dizaines de milliers', 'Quelques dizaines', 'Une dizaine'], answer: 0 },
    { id: 'routes', carte: 'chaco', type: 'tf', prompt: 'Le grand centre des Pueblos ancestraux vit isolé, sans route vers les autres villages.', answer: false, explanation: 'Des routes rectilignes le relient à des dizaines de villages.' },
    { id: 'aras', carte: 'echanges', type: 'mcq', prompt: 'D’où viennent les aras rouges retrouvés chez les Pueblos ancestraux ?', options: ['Du Mexique', 'De Floride', 'Des Antilles', 'Du Pérou'], answer: 0 },
    { id: 'mesaverde', carte: 'mesaverde', type: 'mcq', prompt: 'Quel lieu est célèbre pour ses villages bâtis à l’abri de grandes falaises ?', options: ['Mesa Verde', 'Death Valley', 'Yellowstone', 'Cahokia'], answer: 0 },
    { id: 'cliff', carte: 'mesaverde', type: 'mcq', prompt: 'Comment s’appelle le plus grand des villages bâtis à l’abri des falaises ?', options: ['Cliff Palace', 'Balcony House', 'Spruce Tree House', 'Long House'], answer: 0 },
    { id: 'secheresse', carte: 'migrations', type: 'mcq', prompt: 'Qu’est-ce qui a sans doute poussé les Pueblos ancestraux à quitter leur région vers 1300 ?', options: ['Une sécheresse et des conflits', 'L’arrivée de colons espagnols', 'La fin de leurs mines d’or', 'Une attaque des Aztèques'], answer: 0 },
    { id: 'descendants', carte: 'migrations', type: 'mcq', prompt: 'Quels peuples actuels descendent des Pueblos ancestraux ?', options: ['Les Hopi et les Zuni', 'Les Sioux et les Cris', 'Les Mayas et les Incas', 'Les Cherokees et les Creeks'], answer: 0 },
    { id: 'anasazi', carte: 'nom', type: 'mcq', prompt: 'De quelle langue vient « Anasazi », l’ancien nom donné aux Pueblos ancestraux ?', options: ['Du navajo', 'Du nahuatl', 'De l’anglais', 'De l’espagnol'], answer: 0 },
    { id: 'eau', carte: 'eau', type: 'tf', prompt: 'Les Pueblos ancestraux construisent des barrages et des réservoirs pour recueillir l’eau des orages.', answer: true },
    { id: 'poterie', carte: 'poterie', type: 'mcq', prompt: 'Quelles sont les couleurs typiques des poteries des Pueblos ancestraux ?', options: ['Noir et blanc', 'Bleu et vert', 'Bleu et gris', 'Vert et or'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'chaco', 'mesaverde'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Premiers villages pueblos', 'Essor du grand centre de la région', 'Construction de villages sous les falaises', 'Grandes migrations'] },
    { id: 'maisons-accolees', carte: 'pueblos', type: 'mcq', prompt: 'De quoi sont faits les villages des Pueblos ancestraux ?', options: ['De maisons accolées, à étages', 'De huttes rondes sur pilotis', 'De tentes de peaux mobiles', 'De longues maisons en bois et en écorce'], answer: 0 },
  ],

  recap: [
    'Des paysans du désert du sud-ouest des États-Unis, à partir de 750 environ',
    'Villages de pierre, kivas, et le grand centre de Chaco Canyon',
    'Dès la fin du XIIe et au XIIIe siècle, les villages des falaises de Mesa Verde',
    'Vers 1300, sécheresse et migrations : leurs descendants sont les peuples pueblos actuels',
  ],
}
