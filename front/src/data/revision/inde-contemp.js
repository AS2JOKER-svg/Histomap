/** Chapitre rédigé : Inde, du Raj britannique à l'indépendance (1789 – aujourd'hui). */
export default {
  readingTime: 5,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'compagnie',
      tier: 1,
      type: 'text',
      kicker: 'Expansion',
      title: 'Une entreprise conquiert l’Inde',
      body:
        "Au XVIIIe siècle, l'Empire moghol s'affaiblit. La Compagnie anglaise des Indes orientales, une entreprise de commerce dotée de sa propre armée, en profite : après sa victoire de Plassey (1757), elle conquiert peu à peu l'Inde. Ses soldats sont surtout des Indiens, les cipayes.",
      highlight: { value: '1757', label: 'victoire de Plassey' },
    },
    {
      id: 'cipayes',
      tier: 1,
      type: 'war',
      nom: 'Révolte des Cipayes',
      annee: 1857,
      adversaires: ['Compagnie anglaise des Indes orientales', 'Armée britannique'],
      allies: ['Soldats indiens révoltés', 'Princes et paysans insurgés'],
      vainqueur: 'Les Britanniques',
      consequences:
        "La révolte est écrasée en 1858, avec de grandes violences des deux côtés. Le dernier empereur moghol est exilé. La Compagnie est supprimée : désormais, la Couronne britannique gouverne directement l'Inde. C'est le début du Raj.",
    },
    {
      id: 'raj',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le « joyau de la Couronne »',
      body:
        "Le Raj britannique est dirigé par un vice-roi. En 1876, la reine Victoria devient impératrice des Indes. Les Britanniques construisent un immense réseau de chemins de fer, surtout pour exporter coton, thé et blé. Mais de graves famines tuent des millions d'Indiens, et l'artisanat local est ruiné par les tissus anglais.",
      highlight: { value: '1876', label: 'Victoria impératrice des Indes' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: "De l'Inde britannique à l'Inde indépendante",
      years: [1900, 1960],
      caption:
        "Compare : l'Inde britannique comprend en 1900 les futurs Pakistan et Bangladesh ; en 1960, le Pakistan est un État séparé.",
    },
    {
      id: 'independance-route',
      tier: 1,
      type: 'dates',
      kicker: 'Droits',
      title: "Le chemin vers l'indépendance",
      items: [
        { year: 1885, label: 'Fondation du Congrès national indien' },
        { year: 1919, label: "Massacre d'Amritsar : l'armée tire sur une foule désarmée" },
        { year: 1930, label: 'Marche du sel de Gandhi' },
        { year: 1942, label: 'Campagne « Quittez l’Inde » contre les Britanniques' },
        { year: 1947, label: 'Indépendance, le 15 août' },
      ],
    },
    {
      id: 'gandhi',
      tier: 1,
      type: 'person',
      nom: 'Gandhi',
      role: 'Guide de l’indépendance, surnommé « Mahatma » (« grande âme »)',
      dates: '1869 – 1948',
      description:
        "Avocat formé à Londres, il lutte d'abord contre le racisme en Afrique du Sud. En Inde, il mène la résistance non violente : boycotts, grèves, désobéissance aux lois injustes. Il est assassiné en 1948 par un extrémiste hindou.",
    },
    {
      id: 'sel',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Droits',
      value: '≈ 390 km',
      label: 'parcourus à pied lors de la marche du sel (1930)',
      caption:
        "Pour protester contre l'impôt britannique sur le sel, Gandhi marche 24 jours jusqu'à la mer, suivi par des milliers de personnes, et y ramasse du sel. Des dizaines de milliers d'Indiens sont ensuite arrêtés.",
    },
    {
      id: 'partition',
      tier: 1,
      type: 'text',
      kicker: 'Crise',
      title: 'Indépendance et Partition',
      body:
        "Le 15 août 1947, l'Inde devient indépendante, mais elle est partagée en deux États : l'Inde, à majorité hindoue, et le Pakistan, à majorité musulmane. Environ 15 millions de personnes doivent fuir pour changer de pays. Les violences entre communautés font plusieurs centaines de milliers de morts, peut-être un million ou davantage.",
      highlight: { value: '15 août 1947', label: 'indépendance' },
    },
    {
      id: 'nehru',
      tier: 1,
      type: 'person',
      nom: 'Jawaharlal Nehru',
      role: 'Premier chef du gouvernement de l’Inde',
      dates: '1889 – 1964 (au pouvoir 1947 – 1964)',
      description:
        "Compagnon de Gandhi, il fait de l'Inde une république démocratique et laïque. Pendant la guerre froide, il refuse de choisir entre les États-Unis et l'URSS et contribue à fonder le mouvement des non-alignés.",
    },

    // ── Niveau 2 ──
    {
      id: 'ambedkar',
      tier: 2,
      type: 'person',
      nom: 'B. R. Ambedkar',
      role: 'Juriste, père de la Constitution',
      dates: '1891 – 1956',
      description:
        "Né parmi les « intouchables », les plus méprisés du système des castes, il fait de brillantes études de droit et d'économie à New York et à Londres. Il dirige la rédaction de la Constitution de 1950, qui abolit l'intouchabilité.",
    },
    {
      id: 'pakistan',
      tier: 2,
      type: 'war',
      nom: 'Guerres indo-pakistanaises',
      annee: 1947,
      adversaires: ['Pakistan'],
      vainqueur: 'Sans vainqueur net, sauf en 1971 (victoire indienne)',
      consequences:
        "L'Inde et le Pakistan se battent en 1947-1948, 1965, 1971 et 1999. Ils se disputent toujours la région du Cachemire. En 1971, la guerre aboutit à l'indépendance du Pakistan oriental, qui devient le Bangladesh.",
    },
    {
      id: 'indira',
      tier: 2,
      type: 'person',
      nom: 'Indira Gandhi',
      role: 'Première ministre',
      dates: '1917 – 1984',
      description:
        "Fille de Nehru – et sans lien de parenté avec le Mahatma –, elle est la première femme à diriger l'Inde (1966-1977, puis 1980-1984). Elle est assassinée en 1984 par deux de ses gardes du corps sikhs.",
    },
    {
      id: 'sciences',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Une puissance scientifique',
      body:
        "La « révolution verte » des années 1960, avec de nouvelles semences et des engrais, permet à l'Inde de mieux nourrir sa population. Le pays devient un géant de l'informatique, autour de Bangalore. En 2014, sa sonde atteint Mars dès le premier essai ; en 2023, elle se pose près du pôle Sud de la Lune.",
    },
    {
      id: 'population',
      tier: 2,
      type: 'keyfigure',
      kicker: 'Société',
      value: '≈ 1,4 milliard',
      label: "d'habitants : le pays le plus peuplé du monde depuis 2023",
      caption:
        "Selon l'ONU, l'Inde a dépassé la Chine. Avec des centaines de millions d'électeurs, on la présente souvent comme « la plus grande démocratie du monde ».",
    },
  ],

  quiz: [
    { id: 'compagnie', carte: 'compagnie', type: 'mcq', prompt: 'Qui conquiert peu à peu l’Inde après la victoire de Plassey, en 1757 ?', options: ['Une entreprise de commerce', 'L’armée du roi d’Angleterre', 'Un groupe de missionnaires', 'Une alliance de princes'], answer: 0, explanation: 'La Compagnie anglaise des Indes orientales a sa propre armée.' },
    { id: 'cipayes', carte: 'compagnie', type: 'mcq', prompt: 'Qui sont les cipayes ?', options: ['Des soldats indiens au service des Anglais', 'Des paysans indiens ruinés par les impôts', 'Des marchands indiens de thé et de coton', 'Des princes indiens fidèles à l’empereur moghol'], answer: 0 },
    { id: 'revolte', carte: 'cipayes', type: 'mcq', prompt: 'En quelle année éclate la révolte des Cipayes ?', options: ['1857', '1757', '1947', '1919'], answer: 0 },
    { id: 'couronne', carte: 'cipayes', type: 'tf', prompt: 'Après la révolte des Cipayes, l’empereur moghol reprend le pouvoir en Inde.', answer: false, explanation: 'Le dernier empereur moghol est exilé, et la Couronne britannique gouverne directement l’Inde.' },
    { id: 'victoria', carte: 'raj', type: 'mcq', prompt: 'Quelle reine britannique devient impératrice des Indes en 1876 ?', options: ['Victoria', 'Élisabeth II', 'Élisabeth Ire', 'Anne'], answer: 0 },
    { id: 'raison-trains', carte: 'raj', type: 'mcq', prompt: 'Pourquoi les Britanniques construisent-ils un immense réseau de chemins de fer en Inde ?', options: ['Surtout pour exporter coton, thé et blé', 'Surtout pour transporter les pèlerins', 'Surtout pour relier l’Inde à la Chine', 'Surtout pour aider les paysans pauvres'], answer: 0 },
    { id: 'effet-tissus', carte: 'raj', type: 'mcq', prompt: 'Quelle est la conséquence de l’arrivée des tissus anglais en Inde ?', options: ['L’artisanat local est ruiné', 'Les tisserands s’enrichissent', 'Le coton n’est plus cultivé', 'Les usines anglaises ferment'], answer: 0 },
    { id: 'congres', carte: 'independance-route', type: 'mcq', prompt: 'Quel parti, fondé en 1885, mène la lutte pour l’indépendance ?', options: ['Le Congrès national indien', 'La Ligue musulmane', 'Le Parti communiste de l’Inde', 'Le Parti du peuple indien'], answer: 0 },
    { id: 'non-violence', carte: 'gandhi', type: 'mcq', prompt: 'Quelle méthode Gandhi défend-il ?', options: ['La résistance non violente', 'La guerre de guérilla', 'Le coup d’État militaire', 'L’alliance avec le Japon'], answer: 0 },
    { id: 'sel', carte: 'sel', type: 'mcq', prompt: 'Contre quoi Gandhi proteste-t-il avec la marche de 1930 ?', options: ['L’impôt britannique sur le sel', 'La vente de tissus britanniques', 'Le partage de la province du Bengale', 'Le système des castes'], answer: 0 },
    { id: 'annee', carte: 'partition', type: 'mcq', prompt: 'En quelle année l’Inde devient-elle indépendante ?', options: ['1947', '1942', '1950', '1971'], answer: 0 },
    { id: 'pakistan', carte: 'partition', type: 'mcq', prompt: 'Quel État naît en même temps que l’Inde indépendante ?', options: ['Le Pakistan', 'Le Bangladesh', 'Le Sri Lanka', 'Le Népal'], answer: 0 },
    { id: 'partition', carte: 'partition', type: 'tf', prompt: 'Lors de la Partition, des millions de personnes doivent fuir pour changer de pays.', answer: true, explanation: 'Elles sont environ 15 millions selon les estimations. Les violences entre communautés font plusieurs centaines de milliers de morts, peut-être un million ou davantage.' },
    { id: 'gandhi-mort', carte: 'gandhi', type: 'tf', prompt: 'Gandhi est assassiné en 1948.', answer: true },
    { id: 'nehru', carte: 'nehru', type: 'mcq', prompt: 'Qui est le premier chef du gouvernement de l’Inde indépendante ?', options: ['Jawaharlal Nehru', 'Vallabhbhai Patel', 'Indira Gandhi', 'B. R. Ambedkar'], answer: 0 },
    { id: 'non-alignes', carte: 'nehru', type: 'mcq', prompt: 'Pendant la guerre froide, que contribue à fonder Nehru ?', options: ['Le mouvement des non-alignés', 'L’Organisation de l’unité africaine', 'L’Alliance atlantique', 'Le pacte de Varsovie'], answer: 0 },
    { id: 'indira', carte: 'indira', type: 'tf', prompt: 'Indira Gandhi est la fille du Mahatma Gandhi.', answer: false, explanation: "Elle est la fille de Nehru. Elle n'a pas de lien de parenté avec le Mahatma." },
    { id: 'ambedkar', carte: 'ambedkar', type: 'mcq', prompt: 'Qui dirige la rédaction de la Constitution indienne de 1950 ?', options: ['B. R. Ambedkar', 'Jawaharlal Nehru', 'Vallabhbhai Patel', 'Subhas Chandra Bose'], answer: 0 },
    { id: 'bangladesh', carte: 'pakistan', type: 'mcq', prompt: 'Quel pays naît en 1971 du Pakistan oriental ?', options: ['Le Bangladesh', 'Le Sri Lanka', 'La Birmanie', 'Le Népal'], answer: 0 },
    { id: 'cachemire', carte: 'pakistan', type: 'mcq', prompt: 'Quelle région l’Inde et le Pakistan se disputent-ils ?', options: ['Le Cachemire', 'Le Kerala', 'Le Tamil Nadu', 'Le Rajasthan'], answer: 0 },
    { id: 'ordre', carte: ['cipayes', 'independance-route', 'partition', 'ambedkar'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Révolte des Cipayes', 'Massacre d’Amritsar', 'Campagne « Quittez l’Inde »', 'Partition de l’Inde', 'Constitution qui abolit l’intouchabilité'] },
  ],

  recap: [
    'La Compagnie anglaise des Indes conquiert l’Inde à partir de 1757',
    'Après la révolte des Cipayes (1857), le Raj britannique gouverne directement',
    'Gandhi mène une lutte non violente ; indépendance le 15 août 1947',
    'Partition sanglante avec le Pakistan ; l’Inde devient une grande démocratie',
  ],
}
