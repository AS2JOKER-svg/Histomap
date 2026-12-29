/** Chapitre rédigé : Canada (1867 – 2020). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'confederation',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'La Confédération',
      body:
        "Après la conquête britannique de la Nouvelle-France (1763), des colonies britanniques se forment en Amérique du Nord. Le 1er juillet 1867, trois d'entre elles s'unissent dans une fédération de quatre provinces : le Canada, avec Ottawa pour capitale.",
      highlight: { value: '1867', label: 'naissance du Canada' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'D’un océan à l’autre',
      years: [1880, 1960],
      caption: 'Compare : le Canada s’étend de l’Atlantique au Pacifique ; Terre-Neuve le rejoint en 1949.',
    },
    {
      id: 'ouest',
      tier: 1,
      type: 'text',
      kicker: 'Territoire',
      title: 'La conquête de l’Ouest',
      body:
        "Le chemin de fer transcontinental, achevé en 1885, relie l'Atlantique au Pacifique. Des colons s'installent dans les Prairies ; les peuples autochtones perdent la plus grande partie de leurs terres.",
    },
    {
      id: 'riel',
      tier: 1,
      type: 'person',
      nom: 'Louis Riel',
      role: 'Chef métis',
      dates: '1844 – 1885',
      description:
        "Il défend les Métis francophones de l'Ouest et obtient la création du Manitoba (1870). Après une nouvelle rébellion en 1885, il est pendu, ce qui divise francophones et anglophones.",
    },
    {
      id: 'pensionnats',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Les pensionnats autochtones',
      body:
        "Jusqu'en 1997, environ 150 000 enfants autochtones sont placés dans des pensionnats pour être assimilés ; beaucoup y subissent des mauvais traitements. En 2015, une commission officielle parle de « génocide culturel ».",
    },
    {
      id: 'guerres',
      tier: 1,
      type: 'war',
      nom: 'Première Guerre mondiale',
      annee: 1914,
      adversaires: ['Empire allemand', 'Autriche-Hongrie', 'Empire ottoman'],
      allies: ['Canada', 'Royaume-Uni', 'France'],
      vainqueur: 'Alliés',
      consequences:
        "Environ 60 000 soldats canadiens meurent. La prise de la crête de Vimy (1917) renforce le sentiment national ; le Canada obtient sa pleine souveraineté en 1931.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le Canada en dates',
      items: [
        { year: 1867, label: 'Confédération' },
        { year: 1885, label: 'Chemin de fer transcontinental' },
        { year: 1917, label: 'Vimy' },
        { year: 1931, label: 'Statut de Westminster' },
        { year: 1982, label: 'Rapatriement de la Constitution' },
        { year: 1995, label: 'Référendum au Québec' },
      ],
    },
    {
      id: 'quebec',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Le Québec',
      body:
        "Dans les années 1960, la « Révolution tranquille » modernise la société québécoise francophone. Les Québécois rejettent l'indépendance de leur province par référendum en 1980, puis de justesse en 1995.",
    },
    {
      id: 'bilinguisme',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Bilingue et multiculturel',
      body:
        "Depuis 1969, l'anglais et le français sont les deux langues officielles du pays. Pays d'immigration, le Canada adopte en 1971 une politique de multiculturalisme. Une loi de 1994 fait du hockey sur glace son sport national d'hiver.",
    },

    // ── Niveau 2 ──
    {
      id: 'juno',
      tier: 2,
      type: 'text',
      kicker: 'Guerre',
      title: 'Juno Beach',
      body:
        "Le 6 juin 1944, les soldats canadiens débarquent en Normandie sur la plage de Juno. Ils participent ensuite à la libération des Pays-Bas.",
    },
    {
      id: 'insuline',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'L’insuline',
      body:
        "En 1921-1922, à Toronto, Frederick Banting et Charles Best isolent l'insuline, qui permet de soigner le diabète et sauve des millions de vies.",
    },
    {
      id: 'pearson',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Les casques bleus',
      body:
        "En 1956, le diplomate canadien Lester B. Pearson propose d'envoyer une force de l'ONU pour séparer les armées pendant la crise de Suez. Il reçoit le prix Nobel de la paix.",
    },
    {
      id: 'nunavut',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Le Nunavut',
      body:
        "En 1999, un nouveau territoire est créé dans le Grand Nord : le Nunavut, peuplé et gouverné en majorité par des Inuits.",
    },
    {
      id: 'kanata',
      tier: 2,
      type: 'text',
      kicker: 'Mots',
      title: 'Kanata',
      body:
        "Le nom « Canada » viendrait du mot iroquoien « kanata », qui signifie « village ».",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'confederation', type: 'mcq', prompt: 'Quelle est la capitale de la fédération canadienne ?', options: ['Ottawa', 'Toronto', 'Montréal', 'Québec'], answer: 0 },
    { id: 'naissance', carte: 'confederation', type: 'mcq', prompt: 'En quelle année naît la Confédération canadienne ?', options: ['1867', '1763', '1931', '1982'], answer: 0 },
    { id: 'avant', carte: 'confederation', type: 'mcq', prompt: 'Quelle colonie les Britanniques conquièrent-ils en Amérique du Nord, au milieu du XVIIIe siècle ?', options: ['La Nouvelle-France', 'La Nouvelle-Angleterre', 'La Nouvelle-Espagne', 'La Nouvelle-Hollande'], answer: 0 },
    { id: 'langues', carte: 'bilinguisme', type: 'mcq', prompt: 'Quelles sont les deux langues officielles du Canada depuis 1969 ?', options: ['L’anglais et le français', 'Le français et l’espagnol', 'Le français et l’inuktitut', 'L’anglais et l’inuktitut'], answer: 0 },
    { id: 'train', carte: 'ouest', type: 'mcq', prompt: 'Que relie le grand chemin de fer canadien achevé en 1885 ?', options: ['L’Atlantique et le Pacifique', 'Le Québec et l’Alaska', 'La baie d’Hudson et la Floride', 'Le Manitoba et le Mexique'], answer: 0 },
    { id: 'riel', carte: 'riel', type: 'mcq', prompt: 'Quel chef métis est pendu en 1885 ?', options: ['Louis Riel', 'Gabriel Dumont', 'Cuthbert Grant', 'Poundmaker'], answer: 0 },
    { id: 'pensionnats', carte: 'pensionnats', type: 'tf', prompt: 'Au Canada, des enfants autochtones ont été placés dans des pensionnats pour être assimilés.', answer: true, explanation: 'Beaucoup y ont subi des mauvais traitements. En 2015, une commission officielle parle de « génocide culturel ».' },
    { id: 'vimy', carte: 'guerres', type: 'mcq', prompt: 'Quelle crête les soldats canadiens prennent-ils en 1917 ?', options: ['Vimy', 'Reims', 'Verdun', 'Gallipoli'], answer: 0 },
    { id: 'effet-guerre', carte: 'guerres', type: 'mcq', prompt: 'Des soldats canadiens prennent une crête aux Allemands en 1917. Quelle est la conséquence pour le Canada ?', options: ['Le sentiment national se renforce', 'L’Alaska devient canadien', 'La monarchie est abolie', 'Le pays rejoint les États-Unis'], answer: 0 },
    { id: 'juno', carte: 'juno', type: 'mcq', prompt: 'Sur quelle plage de Normandie les Canadiens débarquent-ils en 1944 ?', options: ['Juno', 'Omaha', 'Utah', 'Gold'], answer: 0 },
    { id: 'quebec', carte: 'quebec', type: 'mcq', prompt: 'Quelle province rejette l’indépendance par référendum en 1980, puis en 1995 ?', options: ['Le Québec', 'L’Ontario', 'La Colombie-Britannique', 'Le Manitoba'], answer: 0 },
    { id: 'tranquille', carte: 'quebec', type: 'mcq', prompt: 'Comment appelle-t-on la modernisation de la société québécoise dans les années 1960 ?', options: ['La Révolution tranquille', 'La Révolution industrielle', 'La Grande Noirceur', 'La Confédération'], answer: 0 },
    { id: 'insuline', carte: 'insuline', type: 'mcq', prompt: 'Quelle substance, qui sauve des millions de vies, est isolée à Toronto en 1921-1922 ?', options: ['L’insuline', 'La pénicilline', 'La quinine', 'La morphine'], answer: 0 },
    { id: 'pearson', carte: 'pearson', type: 'mcq', prompt: 'Quel Canadien propose en 1956 d’envoyer une force de l’ONU pendant la crise de Suez ?', options: ['Lester B. Pearson', 'Pierre Elliott Trudeau', 'Wilfrid Laurier', 'René Lévesque'], answer: 0 },
    { id: 'nunavut', carte: 'nunavut', type: 'mcq', prompt: 'Quel peuple est majoritaire au Nunavut, le territoire du Grand Nord créé en 1999 ?', options: ['Les Inuits', 'Les Métis', 'Les Cris', 'Les Iroquois'], answer: 0 },
    { id: 'hockey', carte: 'bilinguisme', type: 'mcq', prompt: 'Quel sport d’hiver une loi de 1994 désigne-t-elle comme sport national du Canada ?', options: ['Le hockey sur glace', 'Le ski de fond', 'Le curling', 'Le patinage artistique'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'riel'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Confédération canadienne', 'Création du Manitoba', 'Statut de Westminster', 'Rapatriement de la Constitution'] },
  ],

  recap: [
    '1867 : trois colonies britanniques s’unissent et forment le Canada',
    'Expansion vers l’ouest : chemin de fer, Louis Riel, dépossession des autochtones',
    'Deux guerres mondiales (Vimy, Juno) ; souveraineté en 1931, Constitution en 1982',
    'Bilinguisme, multiculturalisme et question du Québec (référendums de 1980 et 1995)',
  ],
}
