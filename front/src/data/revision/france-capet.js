/**
 * Chapitre pilote rédigé à la main : France capétienne (987 – 1492).
 *
 * tier 1 = premier passage (l'essentiel)
 * tier 2 = débloqué quand on reprend le chapitre (nouvelles informations)
 *
 * Types de cartes : voir src/lib/revision.js (text, keyfigure, steps, dates,
 * map, war, person, leaders). Les cartes « couverture » et « bilan » sont
 * ajoutées automatiquement.
 */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 : l'essentiel ─────────────────────────────────────────────
    {
      id: 'creation',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: '987 : un roi élu, presque sans royaume',
      body:
        "À la mort du dernier Carolingien, les grands seigneurs élisent Hugues Capet roi des Francs. Son pouvoir réel ne dépasse guère l'Île-de-France et l'Orléanais : ses vassaux, comme le duc de Normandie ou le comte de Flandre, sont souvent plus puissants que lui.",
      highlight: { value: '987', label: 'Hugues Capet est élu puis sacré' },
    },
    {
      id: 'duree',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Durée',
      value: '505 ans',
      label: 'de Hugues Capet (987) à la fin du Moyen Âge (1492)',
      caption:
        "Les Capétiens « directs » règnent jusqu'en 1328, puis leurs cousins Valois prennent le relais. Secret de la longévité : les premiers rois font sacrer leur fils de leur vivant, et le trône passe de père en fils pendant plus de trois siècles.",
    },
    {
      id: 'territoire',
      tier: 1,
      type: 'map',
      kicker: 'Fluctuations',
      title: 'Le royaume sur la carte',
      years: [1000, 1279, 1400],
      caption:
        "Attention : en l'an 1000, le roi ne contrôle directement qu'un petit domaine autour de Paris ; le reste du royaume est tenu par de grands vassaux. En 1279 et en 1400, repère les terres anglaises du sud-ouest et le duché de Bretagne, vassal du roi mais très autonome.",
    },
    {
      id: 'domaine',
      tier: 1,
      type: 'steps',
      kicker: 'Fluctuations',
      title: 'Les grandes étapes du domaine royal',
      items: [
        { year: 987, label: 'Hugues Capet roi : son domaine se limite à l’Île-de-France et à l’Orléanais' },
        { year: 1204, label: 'Philippe Auguste prend la Normandie aux Plantagenêts' },
        { year: 1271, label: 'Le comté de Toulouse rejoint le domaine' },
        { year: 1420, label: "Traité de Troyes : le nord du royaume passe aux Anglais" },
        { year: 1453, label: 'La Guyenne (Bordeaux) est reconquise' },
        { year: 1481, label: "Louis XI hérite de l'Anjou et de la Provence" },
      ],
    },
    {
      id: 'bouvines',
      tier: 1,
      type: 'war',
      kicker: 'Guerre',
      nom: 'Bataille de Bouvines',
      annee: 1214,
      adversaires: ["Empereur Otton IV", 'Comte de Flandre', "Jean sans Terre (roi d'Angleterre, allié)"],
      allies: ['Milices des communes', 'Chevaliers du roi'],
      vainqueur: 'Philippe Auguste',
      consequences:
        "Une victoire décisive près de Lille : le roi garde ses conquêtes (dont la Normandie) et devient le souverain le plus puissant d'Occident.",
    },
    {
      id: 'age-or',
      tier: 1,
      type: 'text',
      kicker: "Âge d'or",
      title: 'Le « beau XIIIe siècle » de Saint Louis',
      body:
        "Sous Louis IX (1226-1270), la France est le royaume le plus peuplé d'Europe et Paris sa plus grande ville. Le roi, réputé juste, rend la justice lui-même et devient un modèle de souverain chrétien : il sera canonisé en 1297.",
      highlight: { value: '≈ 15 à 20 M', label: "d'habitants vers 1300" },
    },
    {
      id: 'gothique',
      tier: 1,
      type: 'text',
      kicker: 'Découverte',
      title: "L'art gothique naît en Île-de-France",
      body:
        "Vers 1140, l'abbé Suger reconstruit la basilique de Saint-Denis avec des voûtes sur croisée d'ogives et de grands vitraux. Ce nouvel art, plus haut et plus lumineux, s'exporte dans toute l'Europe : Notre-Dame de Paris (commencée en 1163), Chartres, Reims, Amiens.",
    },
    {
      id: 'cent-ans',
      tier: 1,
      type: 'dates',
      kicker: 'Guerre',
      title: 'La guerre de Cent Ans en 5 dates',
      items: [
        { year: 1337, label: 'Édouard III d’Angleterre revendique la couronne de France' },
        { year: 1346, label: 'Désastre français à Crécy' },
        { year: 1415, label: 'Azincourt : la chevalerie française écrasée' },
        { year: 1429, label: "Jeanne d'Arc délivre Orléans, Charles VII sacré à Reims" },
        { year: 1453, label: 'Victoire de Castillon : fin de la guerre' },
      ],
    },
    {
      id: 'jeanne',
      tier: 1,
      type: 'person',
      nom: "Jeanne d'Arc",
      role: 'Chef de guerre, sainte',
      dates: '≈ 1412 – 1431',
      description:
        "Jeune paysanne lorraine, elle convainc Charles VII de lui confier une armée, délivre Orléans et le fait sacrer à Reims. Capturée, elle est jugée par un tribunal d'Église favorable aux Anglais et brûlée à Rouen à 19 ans.",
    },

    // ── Niveau 2 : on approfondit ──────────────────────────────────────────
    {
      id: 'sacre',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un roi sacré et « thaumaturge »',
      body:
        "Le roi est sacré à Reims avec l'huile de la Sainte Ampoule. On lui prête le pouvoir de guérir les écrouelles (une maladie de peau) par simple toucher : un argument de poids face aux seigneurs et même face au pape.",
    },
    {
      id: 'philippe-le-bel',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: "Philippe le Bel tient tête au pape",
      body:
        "Philippe IV (1285-1314) réunit les premiers États généraux en 1302 pour s'appuyer sur le royaume contre le pape Boniface VIII. En 1307, il fait arrêter les Templiers, dont il convoite les richesses : l'ordre est dissous.",
      highlight: { value: '1302', label: 'premiers États généraux' },
    },
    {
      id: 'savoir',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Paris, capitale du savoir',
      body:
        "L'Université de Paris naît vers 1200 et attire des étudiants de toute l'Europe. En 1257, Robert de Sorbon fonde un collège pour les étudiants pauvres en théologie : la future Sorbonne. Les foires de Champagne font du royaume un carrefour du commerce européen.",
    },
    {
      id: 'albigeois',
      tier: 2,
      type: 'war',
      kicker: 'Guerre',
      nom: 'Croisade des Albigeois',
      annee: 1209,
      adversaires: ['Cathares (« hérétiques » du Languedoc)', 'Comte de Toulouse'],
      allies: ['Papauté', 'Barons du nord', 'Roi de France (à partir de 1226)'],
      vainqueur: 'Royaume de France',
      consequences: "Le Languedoc est rattaché au domaine royal ; l'Inquisition traque les derniers cathares.",
    },
    {
      id: '1328',
      tier: 2,
      type: 'text',
      kicker: 'Crise',
      title: '1328 : la couronne sans héritier direct',
      body:
        "Les trois fils de Philippe le Bel meurent sans fils. Les grands du royaume écartent le roi d'Angleterre Édouard III, petit-fils de Philippe le Bel par sa mère, et choisissent Philippe VI de Valois. Cette querelle de succession mène à la guerre de Cent Ans.",
    },
    {
      id: 'peste',
      tier: 2,
      type: 'keyfigure',
      kicker: 'Crise',
      value: '1 sur 3',
      label: 'Français environ emportés par la peste noire (1347-1352)',
      caption: "La guerre, les famines et l'épidémie font chuter la population. Les révoltes paysannes, comme la Jacquerie de 1358, éclatent dans un royaume épuisé.",
    },
    {
      id: 'louis-xi',
      tier: 2,
      type: 'person',
      nom: 'Louis XI',
      role: 'Roi de France (1461 – 1483)',
      dates: '1423 – 1483',
      description:
        "Surnommé « l'universelle aragne » pour son art de tisser des intrigues, il préfère la diplomatie et l'argent à la guerre. À la mort de Charles le Téméraire (1477), il récupère la Bourgogne, puis hérite de l'Anjou et de la Provence.",
    },
    {
      id: 'armee',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'À la sortie du Moyen Âge, un État moderne',
      body:
        "Pour gagner la guerre, Charles VII crée une armée permanente payée par un impôt régulier, la taille, et dote le royaume d'une artillerie redoutable. Le roi n'est plus un seigneur parmi d'autres : il gouverne un véritable État.",
    },
  ],
  // Questions de quiz rédigées à la main (ajoutées aux questions générées automatiquement).
  // Types : mcq (answer = index de la bonne réponse), tf (answer = true/false), order (items dans le bon ordre).
  quiz: [
    { id: 'capet-elu', carte: 'creation', type: 'mcq', prompt: 'Comment Hugues Capet devient-il roi en 987 ?', options: ['Il est élu par les seigneurs', 'Il hérite du trône de son père', 'Il est nommé par le pape', 'Il s’empare du trône par les armes'], answer: 0, explanation: 'À la mort du dernier Carolingien, les grands du royaume l’élisent.' },
    { id: 'pourquoi-sacre-fils', carte: 'duree', type: 'mcq', prompt: 'Pourquoi les premiers Capétiens font-ils sacrer leur fils de leur vivant ?', options: ['Pour lui assurer la succession', 'Pour partager le royaume en deux', 'Pour obéir à un ordre du pape', 'Pour se retirer dans un couvent'], answer: 0, explanation: 'Le trône passe ainsi de père en fils pendant plus de trois siècles.' },
    { id: 'domaine-987', carte: 'creation', type: 'mcq', prompt: 'En 987, quelle région le roi contrôle-t-il vraiment ?', options: ['L’Île-de-France et l’Orléanais', 'La Normandie et la Bretagne', 'La Flandre et la Champagne', 'Le comté de Toulouse et la Provence'], answer: 0 },
    { id: 'vassaux', carte: 'creation', type: 'tf', prompt: 'Au début de la dynastie, le roi est plus puissant que tous ses vassaux.', answer: false, explanation: 'Ses plus grands vassaux sont souvent plus puissants que lui.' },
    { id: 'normandie', carte: 'domaine', type: 'mcq', prompt: 'Quel roi prend la Normandie aux Plantagenêts en 1204 ?', options: ['Philippe Auguste', 'Charles le Simple', 'Philippe le Bel', 'Louis VII'], answer: 0 },
    { id: 'bouvines-lieu', carte: 'bouvines', type: 'mcq', prompt: 'La bataille de Bouvines (1214) se déroule près de quelle ville actuelle ?', options: ['Lille', 'Caen', 'Rouen', 'Orléans'], answer: 0 },
    { id: 'consequence-bouvines', carte: 'bouvines', type: 'mcq', prompt: 'Quelle conséquence la victoire de Bouvines a-t-elle pour le roi de France ?', options: ['Il garde ses conquêtes', 'Il devient empereur à son tour', 'Il doit quitter Paris', 'Il part vivre en Terre sainte'], answer: 0, explanation: 'Il conserve notamment la Normandie et devient le souverain le plus puissant d’Occident.' },
    { id: 'saint-louis', carte: 'age-or', type: 'mcq', prompt: 'Quel roi est surnommé « Saint Louis » ?', options: ['Louis IX', 'Louis VI', 'Louis XI', 'Louis VII'], answer: 0, explanation: 'Louis IX règne de 1226 à 1270 ; il est canonisé en 1297.' },
    { id: 'gothique-abbe', carte: 'gothique', type: 'mcq', prompt: 'Quel abbé fait reconstruire la basilique de Saint-Denis vers 1140 ?', options: ['Suger', 'Abbon', 'Pierre le Vénérable', 'Bernard de Clairvaux'], answer: 0, explanation: 'C’est là que naît l’art gothique.' },
    { id: 'notre-dame', carte: 'gothique', type: 'mcq', prompt: 'En quelle année commence la construction de Notre-Dame de Paris ?', options: ['1163', '1063', '1248', '1305'], answer: 0 },
    { id: 'sorbonne', carte: 'savoir', type: 'tf', prompt: 'Le collège fondé par Robert de Sorbon en 1257 est réservé aux fils de la haute noblesse.', answer: false, explanation: 'Il accueille des étudiants pauvres en théologie ; il deviendra la Sorbonne.' },
    { id: 'etats-generaux', carte: 'philippe-le-bel', type: 'mcq', prompt: 'Quel roi réunit les premiers États généraux en 1302 ?', options: ['Philippe le Bel', 'Charles VII', 'Louis IX', 'Philippe Auguste'], answer: 0, explanation: "Philippe IV s'appuie sur le royaume contre le pape Boniface VIII." },
    { id: 'templiers', carte: 'philippe-le-bel', type: 'tf', prompt: 'Les Templiers sont arrêtés sur ordre de Louis XI.', answer: false, explanation: 'Ils sont arrêtés en 1307, bien avant le règne de ce roi.' },
    { id: 'succession-1328', carte: 'duree', type: 'mcq', prompt: 'Quelle dynastie monte sur le trône en 1328, à la fin des Capétiens « directs » ?', options: ['Les Valois', 'Les Bourbons', 'Les Plantagenêts', 'Les Lancastre'], answer: 0 },
    { id: 'cent-ans-cause', carte: 'cent-ans', type: 'mcq', prompt: 'Pourquoi la guerre de Cent Ans éclate-t-elle ?', options: ['Un roi anglais veut la couronne de France', 'Les Templiers se vengent du roi de France', 'Le pape prêche une croisade contre Paris', 'La Bretagne veut devenir un royaume'], answer: 0 },
    { id: 'cent-ans-ordre', carte: 'cent-ans', type: 'order', prompt: 'Remets dans l’ordre ces moments de la guerre de Cent Ans.', items: ['Crécy', 'Azincourt', 'Délivrance d’Orléans', 'Castillon'], explanation: 'Crécy (1346) → Azincourt (1415) → Orléans (1429) → Castillon (1453).' },
    { id: 'jeanne-sacre', carte: 'cent-ans', type: 'mcq', prompt: 'Où Jeanne d’Arc fait-elle sacrer Charles VII en 1429 ?', options: ['Reims', 'Paris', 'Orléans', 'Chartres'], answer: 0 },
    { id: 'jeanne-mort', carte: 'jeanne', type: 'tf', prompt: "Jeanne d'Arc est brûlée à Rouen en 1431.", answer: true },
    { id: 'peste', carte: 'peste', type: 'mcq', prompt: 'Quelle part des Français la peste noire emporte-t-elle, environ ?', options: ['Un tiers', 'Un dixième', 'Les trois quarts', 'Un centième'], answer: 0 },
    { id: 'louis-xi-surnom', carte: 'louis-xi', type: 'mcq', prompt: 'Quel roi est surnommé « l’universelle aragne » ?', options: ['Louis XI', 'Charles VII', 'Philippe le Bel', 'Louis IX'], answer: 0 },
    { id: 'taille', carte: 'armee', type: 'tf', prompt: 'À la fin de la guerre de Cent Ans, le roi dispose d’une armée permanente payée par un impôt régulier.', answer: true, explanation: 'C’est la taille qui paie cette armée, créée par Charles VII.' },
  ],
  // Points du bilan (carte finale)
  recap: [
    '987 : Hugues Capet fonde une dynastie qui durera des siècles',
    '1214 : Bouvines consacre la puissance de Philippe Auguste',
    "XIIIe siècle : âge d'or de Saint Louis et des cathédrales gothiques",
    "1337-1453 : guerre de Cent Ans, Jeanne d'Arc et victoire finale",
  ],
}
