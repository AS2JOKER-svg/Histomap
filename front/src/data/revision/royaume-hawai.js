/** Chapitre rédigé : Royaume d’Hawaï (1795 – 1893). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'polynesiens',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des îles polynésiennes',
      body:
        "Des navigateurs polynésiens peuplent l'archipel d'Hawaï vers l'an 1000. Pendant des siècles, les îles sont partagées entre des chefs rivaux, jusqu'à l'arrivée de James Cook en 1778.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le royaume d’Hawaï',
      years: [1815, 1880],
      caption: 'L’archipel d’Hawaï, au milieu du Pacifique nord, unifié par Kamehameha Ier.',
    },
    {
      id: 'kamehameha',
      tier: 1,
      type: 'person',
      nom: 'Kamehameha Ier',
      role: 'Roi d’Hawaï',
      dates: 'vers 1758 – 1819',
      description:
        "Chef de l'île d'Hawaï, il conquiert les autres îles avec l'aide d'armes à feu et de conseillers européens. En 1795, il fonde le royaume ; Kauaʻi le reconnaît en 1810.",
    },
    {
      id: 'nuuanu',
      tier: 1,
      type: 'war',
      nom: 'Bataille de Nuʻuanu',
      annee: 1795,
      adversaires: ['Royaume d’Oʻahu'],
      allies: ['Kamehameha Ier'],
      vainqueur: 'Kamehameha Ier',
      consequences:
        "Les guerriers de Kamehameha repoussent l'armée d'Oʻahu jusqu'aux falaises du Pali. Kamehameha domine désormais presque tout l'archipel.",
    },
    {
      id: 'kapu',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'La fin du kapu',
      body:
        "L'ancienne religion impose des interdits stricts, le kapu : par exemple, les femmes ne peuvent pas manger avec les hommes. En 1819, le roi et la reine Kaʻahumanu l'abolissent ; des missionnaires protestants arrivent l'année suivante.",
    },
    {
      id: 'modernisation',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un royaume moderne',
      body:
        "Kamehameha III donne au royaume une constitution (1840) et autorise la propriété privée de la terre (1848). Le royaume est reconnu par les grandes puissances, et son palais est éclairé à l'électricité dès 1886.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le royaume d’Hawaï en dates',
      items: [
        { year: 1795, label: 'Bataille de Nuʻuanu' },
        { year: 1819, label: 'Abolition du kapu' },
        { year: 1840, label: 'Première constitution' },
        { year: 1887, label: 'Constitution « de la baïonnette »' },
        { year: 1893, label: 'Renversement de la reine' },
      ],
    },
    {
      id: 'sucre',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le roi sucre',
      body:
        "Les plantations de canne à sucre, souvent tenues par des Américains, attirent des milliers de travailleurs venus de Chine, du Japon et du Portugal. Pendant ce temps, les épidémies font chuter la population hawaïenne.",
    },
    {
      id: 'renversement',
      tier: 1,
      type: 'war',
      nom: 'Renversement du royaume d’Hawaï',
      annee: 1893,
      adversaires: ['Hommes d’affaires américains et européens, soutenus par des Marines américains'],
      allies: ['Reine Liliʻuokalani'],
      vainqueur: 'Comité de sécurité',
      consequences:
        "En janvier 1893, la reine cède pour éviter un bain de sang. Une république est proclamée, puis les États-Unis annexent Hawaï en 1898 ; Hawaï devient un État américain en 1959.",
    },

    // ── Niveau 2 ──
    {
      id: 'liliuokalani',
      tier: 2,
      type: 'person',
      nom: 'Liliʻuokalani',
      role: 'Reine d’Hawaï',
      dates: '1838 – 1917',
      description: "Dernière souveraine d'Hawaï, elle voulait rendre le pouvoir aux Hawaïens. Après son renversement, elle lutte pacifiquement pour son royaume. Elle compose plus de 150 chansons, dont « Aloha ʻOe ».",
    },
    {
      id: 'cook',
      tier: 2,
      type: 'text',
      kicker: 'Contacts',
      title: 'La mort de James Cook',
      body:
        "James Cook arrive à Hawaï en 1778. L'année suivante, lors d'un nouveau séjour, un conflit éclate avec les Hawaïens à propos d'une chaloupe volée : Cook est tué dans la baie de Kealakekua.",
    },
    {
      id: 'kalakaua',
      tier: 2,
      type: 'text',
      kicker: 'Personnages',
      title: 'Le « joyeux monarque »',
      body:
        "Le roi Kalākaua fait revivre le hula, la danse traditionnelle, et devient en 1881 le premier souverain à faire le tour du monde.",
    },
    {
      id: 'surf',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Le surf',
      body:
        "Le surf est un loisir très ancien à Hawaï : rois et gens du peuple glissent sur les vagues avec de longues planches de bois.",
    },
    {
      id: 'excuses',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Des excuses cent ans après',
      body:
        "En 1993, cent ans après le renversement de la reine, le Congrès des États-Unis présente des excuses officielles aux Hawaïens.",
    },
  ],

  quiz: [
    { id: 'ocean', carte: 'carte', type: 'mcq', prompt: 'Dans quel océan se trouve Hawaï ?', options: ['Le Pacifique', 'L’Atlantique', 'L’océan Indien', 'L’océan Arctique'], answer: 0 },
    { id: 'peuple', carte: 'polynesiens', type: 'mcq', prompt: 'Quels navigateurs peuplent l’archipel d’Hawaï vers l’an 1000 ?', options: ['Des Polynésiens', 'Des Micronésiens', 'Des Japonais', 'Des Chinois'], answer: 0 },
    { id: 'fondateur', carte: 'kamehameha', type: 'mcq', prompt: 'Quel chef conquiert les autres îles et fonde le royaume d’Hawaï ?', options: ['Kamehameha Ier', 'Kalākaua', 'George Tupou Ier', 'Pōmare Ier'], answer: 0 },
    { id: 'annee', carte: 'kamehameha', type: 'mcq', prompt: 'En quelle année le royaume d’Hawaï est-il fondé ?', options: ['1795', '1778', '1840', '1898'], answer: 0 },
    { id: 'cook', carte: 'polynesiens', type: 'mcq', prompt: 'Quel navigateur arrive à Hawaï en 1778 ?', options: ['James Cook', 'Abel Tasman', 'Fernand de Magellan', 'Vasco de Gama'], answer: 0 },
    { id: 'kapu', carte: 'kapu', type: 'mcq', prompt: 'Comment s’appelle l’ancien système d’interdits religieux d’Hawaï ?', options: ['Le kapu', 'Le mana', 'Le hula', 'Le luau'], answer: 0 },
    { id: 'abolition', carte: 'kapu', type: 'tf', prompt: 'En 1819, ce sont des missionnaires protestants qui abolissent les interdits religieux d’Hawaï.', answer: false, explanation: 'Ce sont le roi et la reine Kaʻahumanu ; les missionnaires arrivent l’année suivante.' },
    { id: 'constitution', carte: 'modernisation', type: 'mcq', prompt: 'Quel roi donne à Hawaï sa première constitution en 1840 ?', options: ['Kamehameha III', 'Kamehameha II', 'Kalākaua', 'Lunalilo'], answer: 0 },
    { id: 'sucre', carte: 'sucre', type: 'mcq', prompt: 'Quelle plante domine les grandes plantations d’Hawaï au XIXe siècle ?', options: ['La canne à sucre', 'La pomme de terre', 'Le caoutchouc', 'Le cacao'], answer: 0 },
    { id: 'travailleurs', carte: 'sucre', type: 'mcq', prompt: 'D’où viennent beaucoup de travailleurs des plantations d’Hawaï au XIXe siècle ?', options: ['De Chine, du Japon et du Portugal', 'D’Inde, d’Égypte et de Turquie', 'De Russie, de Pologne et de Finlande', 'Du Chili, du Pérou et de Bolivie'], answer: 0 },
    { id: 'reine', carte: 'liliuokalani', type: 'mcq', prompt: 'Qui est la dernière souveraine d’Hawaï ?', options: ['Liliʻuokalani', 'Kaʻahumanu', 'Ranavalona III', 'Pōmare IV'], answer: 0 },
    { id: 'aloha', carte: 'liliuokalani', type: 'mcq', prompt: 'Quelle chanson célèbre la dernière reine d’Hawaï a-t-elle composée ?', options: ['Aloha ʻOe', 'La Paloma', 'Blue Hawaii', 'Waltzing Matilda'], answer: 0 },
    { id: 'renversement', carte: 'renversement', type: 'mcq', prompt: 'Qui renverse la reine d’Hawaï en 1893 ?', options: ['Des hommes d’affaires occidentaux', 'Des marins de la flotte britannique', 'Des officiers japonais', 'Des chefs de l’île de Kauaʻi'], answer: 0, explanation: 'Américains et européens, ils sont soutenus par des Marines américains.' },
    { id: 'raison-reine', carte: 'renversement', type: 'mcq', prompt: 'Pourquoi la reine d’Hawaï cède-t-elle en janvier 1893 ?', options: ['Pour éviter un bain de sang', 'Pour aller vivre en Europe', 'Pour mettre fin à une épidémie', 'Pour laisser le trône à son fils'], answer: 0, explanation: 'Elle cède sous la contrainte, en protestant.' },
    { id: 'annexion', carte: 'renversement', type: 'mcq', prompt: 'Quel pays annexe Hawaï en 1898 ?', options: ['Les États-Unis', 'Le Royaume-Uni', 'Le Japon', 'L’Empire allemand'], answer: 0 },
    { id: 'excuses', carte: 'excuses', type: 'tf', prompt: 'En 1993, le Congrès américain présente des excuses officielles pour le renversement de la reine.', answer: true },
    { id: 'ordre', carte: ['chronologie', 'kapu'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Bataille de Nuʻuanu', 'Abolition des anciens interdits religieux', 'Première constitution', 'Renversement de la reine'] },
  ],

  recap: [
    '1795 : Kamehameha Ier unifie l’archipel polynésien d’Hawaï',
    '1819 : fin du kapu ; missionnaires, constitution (1840), partage des terres (1848)',
    'Plantations de sucre, immigration asiatique, épidémies',
    '1893 : renversement de la reine Liliʻuokalani ; annexion par les États-Unis (1898)',
  ],
}
