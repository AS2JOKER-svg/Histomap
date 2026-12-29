/** Chapitre rédigé : RD Congo (1885 – 2020). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'leopold',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Le Congo de Léopold II',
      body:
        "En 1885, les puissances européennes reconnaissent l'État indépendant du Congo, propriété personnelle du roi des Belges Léopold II.",
      highlight: { value: '1885', label: 'État indépendant du Congo' },
    },
    {
      id: 'caoutchouc',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le « caoutchouc rouge »',
      body:
        "Pour récolter le caoutchouc, les agents du roi imposent le travail forcé, avec prises d'otages, mutilations et massacres ; la population chute fortement. Le scandale pousse la Belgique à reprendre le Congo en 1908.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Du Congo belge à l’indépendance',
      years: [1914, 1960],
      caption: 'Un immense pays du cœur de l’Afrique, plus de quatre fois plus grand que la France, qui garde ses frontières coloniales. Sa capitale, Kinshasa, est souvent présentée comme la plus grande ville francophone du monde.',
    },
    {
      id: 'lumumba',
      tier: 1,
      type: 'person',
      nom: 'Patrice Lumumba',
      role: 'Premier ministre',
      dates: '1925 – 1961',
      description:
        "Héros de l'indépendance, il devient en 1960 le premier Premier ministre du Congo. Renversé quelques mois plus tard, il est assassiné au Katanga en janvier 1961.",
    },
    {
      id: 'crise',
      tier: 1,
      type: 'war',
      nom: 'Crise congolaise',
      annee: 1960,
      adversaires: ['Sécessions du Katanga et du Sud-Kasaï', 'Rébellions (1964-1965)'],
      allies: ['Gouvernement congolais', 'Casques bleus de l’ONU'],
      vainqueur: 'Gouvernement central',
      consequences:
        "Indépendant le 30 juin 1960, le pays plonge aussitôt dans la crise. La sécession du Katanga, riche en mines, dure jusqu'en 1963.",
    },
    {
      id: 'mobutu',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Mobutu et le Zaïre',
      body:
        "En 1965, Mobutu prend le pouvoir. Il rebaptise le pays Zaïre en 1971 et le gouverne en dictateur pendant trente-deux ans, soutenu par les pays occidentaux pendant la guerre froide.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'La RD Congo en dates',
      items: [
        { year: 1885, label: 'État indépendant du Congo' },
        { year: 1908, label: 'Congo belge' },
        { year: 1960, label: 'Indépendance' },
        { year: 1965, label: 'Mobutu prend le pouvoir' },
        { year: 1997, label: 'Chute de Mobutu' },
      ],
    },
    {
      id: 'guerres',
      tier: 1,
      type: 'war',
      nom: 'Deuxième guerre du Congo',
      annee: 1998,
      adversaires: ['Rwanda', 'Ouganda', 'Burundi', 'Rébellions congolaises'],
      allies: ['Gouvernement congolais (Kabila)', 'Angola', 'Zimbabwe', 'Namibie'],
      vainqueur: 'Aucun (accords de paix de 2002-2003)',
      consequences:
        "Surnommée la « guerre mondiale africaine », elle fait avec les famines et les épidémies plusieurs millions de morts selon les estimations. Des groupes armés restent actifs dans l'est.",
    },
    {
      id: 'richesses',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Un pays riche, une population pauvre',
      body:
        "Le sous-sol contient cuivre, cobalt, diamants et or : le pays produit la plus grande partie du cobalt mondial, utilisé dans les batteries. Pourtant, sa population reste parmi les plus pauvres du monde.",
    },

    // ── Niveau 2 ──
    {
      id: 'discours',
      tier: 2,
      type: 'text',
      kicker: 'Récit',
      title: 'Le discours du 30 juin',
      body:
        "Le jour de l'indépendance, devant le roi des Belges, Patrice Lumumba prononce un discours qui dénonce les humiliations de la colonisation.",
    },
    {
      id: 'kimbangu',
      tier: 2,
      type: 'person',
      nom: 'Simon Kimbangu',
      role: 'Prophète',
      dates: 'vers 1887 – 1951',
      description: "Ce prédicateur chrétien est emprisonné par les Belges de 1921 à sa mort. L'Église qu'il a inspirée compte aujourd'hui des millions de fidèles.",
    },
    {
      id: 'ebola',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Le virus Ebola',
      body:
        "En 1976, le virus Ebola est identifié après une épidémie près de la rivière Ebola, dans le nord du pays. Le médecin congolais Jean-Jacques Muyembe participe plus tard à la mise au point d'un traitement.",
    },
    {
      id: 'rumba',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'La rumba congolaise',
      body:
        "Née à Léopoldville (Kinshasa) et à Brazzaville dans les années 1940, la rumba congolaise a fait danser toute l'Afrique.",
    },
    {
      id: 'mukwege',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Denis Mukwege',
      body:
        "Dans l'est du pays, le gynécologue Denis Mukwege soigne des milliers de femmes victimes de violences sexuelles pendant les guerres. Il reçoit le prix Nobel de la paix en 2018.",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'carte', type: 'mcq', prompt: 'Quelle est la capitale de la RD Congo ?', options: ['Kinshasa', 'Brazzaville', 'Lubumbashi', 'Kigali'], answer: 0 },
    { id: 'leopold', carte: 'leopold', type: 'mcq', prompt: 'Quel souverain possède personnellement le Congo de 1885 à 1908 ?', options: ['Léopold II', 'Guillaume II', 'Louis Ier', 'Oscar II'], answer: 0 },
    { id: 'caoutchouc', carte: 'caoutchouc', type: 'mcq', prompt: 'Quelle récolte les agents du roi imposent-ils par la force aux habitants du Congo ?', options: ['Le caoutchouc', 'Le quinquina', 'L’arachide', 'La vanille'], answer: 0 },
    { id: 'belgique', carte: 'caoutchouc', type: 'mcq', prompt: 'Quel pays reprend le Congo en 1908 ?', options: ['La Belgique', 'La France', 'Le Royaume-Uni', 'L’Allemagne'], answer: 0 },
    { id: 'raison-reprise', carte: 'caoutchouc', type: 'mcq', prompt: 'Pourquoi le Congo cesse-t-il en 1908 d’être la propriété d’un roi ?', options: ['À cause du scandale du travail forcé', 'À cause de la mort du roi sans héritier', 'À cause d’une guerre contre l’Allemagne', 'À cause d’un accord avec la France'], answer: 0, explanation: 'Les agents du roi pratiquaient aussi prises d’otages, mutilations et massacres.' },
    { id: 'independance', carte: 'crise', type: 'mcq', prompt: 'Quel jour la future RD Congo devient-elle indépendante ?', options: ['Le 30 juin 1960', 'Le 1er août 1960', 'Le 1er octobre 1960', 'Le 1er janvier 1960'], answer: 0 },
    { id: 'lumumba', carte: 'lumumba', type: 'mcq', prompt: 'Qui est le premier Premier ministre du Congo indépendant ?', options: ['Patrice Lumumba', 'Joseph Kasa-Vubu', 'Cyrille Adoula', 'Moïse Tshombe'], answer: 0 },
    { id: 'assassinat', carte: 'lumumba', type: 'tf', prompt: 'Le premier Premier ministre du Congo indépendant est assassiné en janvier 1961.', answer: true },
    { id: 'katanga', carte: 'crise', type: 'mcq', prompt: 'Quelle riche région minière fait sécession de 1960 à 1963 ?', options: ['Le Katanga', 'Le Bas-Congo', 'Le Maniema', 'Le Kivu'], answer: 0 },
    { id: 'mobutu', carte: 'mobutu', type: 'mcq', prompt: 'Quel dictateur gouverne le pays de 1965 à 1997 ?', options: ['Mobutu', 'Bokassa', 'Eyadéma', 'Idi Amin Dada'], answer: 0 },
    { id: 'zaire', carte: 'mobutu', type: 'mcq', prompt: 'Quel nom le pays prend-il en 1971 ?', options: ['Zaïre', 'Bénin', 'Zambie', 'Burkina Faso'], answer: 0 },
    { id: 'guerre-mondiale', carte: 'guerres', type: 'mcq', prompt: 'Quelle guerre, commencée en 1998, est surnommée la « guerre mondiale africaine » ?', options: ['La deuxième guerre du Congo', 'La première guerre du Congo', 'La guerre entre l’Éthiopie et l’Érythrée', 'La guerre civile rwandaise'], answer: 0 },
    { id: 'cobalt', carte: 'richesses', type: 'mcq', prompt: 'En 2020, de quel métal utilisé dans les batteries la RD Congo produit-elle la plus grande part mondiale ?', options: ['Le cobalt', 'Le nickel', 'Le plomb', 'L’aluminium'], answer: 0 },
    { id: 'francophone', carte: 'carte', type: 'tf', prompt: 'La capitale de la RD Congo est souvent présentée comme la plus grande ville francophone du monde.', answer: true },
    { id: 'ebola', carte: 'ebola', type: 'mcq', prompt: 'Quel virus est identifié en 1976, après une épidémie dans le nord du pays ?', options: ['Le virus Ebola', 'Le virus de Marburg', 'Le virus de Lassa', 'Le virus Zika'], answer: 0 },
    { id: 'mukwege', carte: 'mukwege', type: 'mcq', prompt: 'Quel médecin congolais reçoit le prix Nobel de la paix en 2018 ?', options: ['Denis Mukwege', 'Jean-Jacques Muyembe', 'Simon Kimbangu', 'Papa Wemba'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'lumumba', 'mobutu'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Création de l’État indépendant du Congo', 'Indépendance du pays', 'Assassinat du premier Premier ministre', 'Fin d’une dictature de trente-deux ans'] },
  ],

  recap: [
    '1885-1908 : le Congo, propriété de Léopold II ; travail forcé pour le caoutchouc',
    '1908-1960 : Congo belge ; 30 juin 1960 : indépendance',
    'Crise congolaise, assassinat de Lumumba (1961), dictature de Mobutu (1965-1997)',
    'Guerres de 1996-2003 et richesses minières convoitées',
  ],
}
