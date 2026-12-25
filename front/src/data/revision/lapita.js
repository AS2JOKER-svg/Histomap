/** Chapitre rédigé : Lapita et premiers Polynésiens (vers −1350 – 1000). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'origines',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des marins venus d’Asie',
      body:
        "Les Lapita descendent de peuples parlant des langues austronésiennes, partis de Taïwan des milliers d'années plus tôt. Vers −1350, ils apparaissent au nord-est de la Nouvelle-Guinée, dans l'archipel Bismarck.",
      highlight: { value: 'vers −1350', label: 'premières poteries lapita' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le Pacifique vers l’an 1000',
      years: [1000],
      caption: 'Vers l’an 1000, les descendants des Lapita, les Polynésiens, s’apprêtent à peupler les îles les plus lointaines.',
    },
    {
      id: 'poterie',
      tier: 1,
      type: 'text',
      kicker: 'Archéologie',
      title: 'Des poteries comme indices',
      body:
        "Les Lapita décorent leurs poteries de motifs imprimés avec un petit peigne dentelé. Partout où les archéologues en trouvent, ils savent que des Lapita sont passés. Le nom vient d'un site de Nouvelle-Calédonie.",
    },
    {
      id: 'expansion',
      tier: 1,
      type: 'text',
      kicker: 'Voyages',
      title: '4 000 km en trois siècles',
      body:
        "En deux ou trois siècles, ils traversent plus de 4 000 km d'océan jusqu'à Fidji, Tonga et Samoa, des îles où personne n'avait jamais vécu. Ils emportent porcs, chiens, poulets et plantes à cultiver.",
      highlight: { value: '4 000 km', label: 'parcourus en quelques siècles' },
    },
    {
      id: 'navigation',
      tier: 1,
      type: 'text',
      kicker: 'Sciences',
      title: 'Naviguer sans instrument',
      body:
        "Sur leurs pirogues à balancier, ils se repèrent au lever des étoiles, à la direction de la houle, aux nuages qui se forment au-dessus des îles et au vol des oiseaux qui rentrent à terre le soir.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Lapita en dates',
      items: [
        { year: -1350, label: 'Archipel Bismarck' },
        { year: -1000, label: 'Cimetière de Teouma (Vanuatu)' },
        { year: -850, label: 'Arrivée à Tonga' },
        { year: -800, label: 'Arrivée à Samoa' },
        { year: 1000, label: 'Départ vers la Polynésie orientale' },
      ],
    },
    {
      id: 'pause',
      tier: 1,
      type: 'text',
      kicker: 'Histoire',
      title: 'La longue pause',
      body:
        "Après Samoa, les voyages vers l'est s'arrêtent pendant près de deux mille ans. À Tonga et à Samoa, les descendants des Lapita développent la culture polynésienne.",
    },
    {
      id: 'triangle',
      tier: 1,
      type: 'text',
      kicker: 'Voyages',
      title: 'Le triangle polynésien',
      body:
        "Vers l'an 1000, les Polynésiens repartent vers l'est. En quelques siècles, ils peuplent Tahiti, les Marquises, Hawaï, l'île de Pâques et la Nouvelle-Zélande : un triangle d'environ 7 000 km de côté.",
    },
    {
      id: 'langues',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Des langues cousines',
      body:
        "Du maori de Nouvelle-Zélande au hawaïen, les langues polynésiennes descendent de celles des Lapita et se ressemblent encore beaucoup.",
    },

    // ── Niveau 2 ──
    {
      id: 'teouma',
      tier: 2,
      type: 'text',
      kicker: 'Archéologie',
      title: 'Le cimetière de Teouma',
      body:
        "Au Vanuatu, ce cimetière vieux d'environ 3 000 ans montre que les morts recevaient des soins particuliers : certains crânes étaient retirés et déposés à part, et des os étaient placés dans des poteries décorées.",
    },
    {
      id: 'obsidienne',
      tier: 2,
      type: 'text',
      kicker: 'Échanges',
      title: 'L’obsidienne voyageuse',
      body:
        "On retrouve sur des îles très éloignées de l'obsidienne, une pierre volcanique tranchante venue de Nouvelle-Bretagne : les communautés lapita restent reliées par des voyages.",
    },
    {
      id: 'tatouage',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Des motifs aux tatouages',
      body:
        "Les motifs des poteries lapita ressemblent à ceux des tatouages polynésiens. Certains chercheurs pensent qu'ils en sont l'origine.",
    },
    {
      id: 'tupaia',
      tier: 2,
      type: 'text',
      kicker: 'Personnages',
      title: 'La carte de Tupaia',
      body:
        "En 1769, le navigateur tahitien Tupaia dessine pour James Cook une carte de dizaines d'îles du Pacifique : la preuve des immenses connaissances des navigateurs polynésiens.",
    },
    {
      id: 'hokulea',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le voyage de Hōkūleʻa',
      body:
        "En 1976, une pirogue double, Hōkūleʻa, relie Hawaï à Tahiti sans instrument, guidée par le navigateur Mau Piailug. Elle prouve que les voyages anciens étaient possibles.",
    },
  ],

  quiz: [
    { id: 'ocean', carte: 'carte', type: 'mcq', prompt: 'Quel océan les Lapita explorent-ils ?', options: ['Le Pacifique', 'L’Atlantique', 'L’océan Indien', 'L’Arctique'], answer: 0 },
    { id: 'origine', carte: 'origines', type: 'mcq', prompt: 'De quelle île sont partis, des milliers d’années plus tôt, les ancêtres des Lapita ?', options: ['Taïwan', 'Ceylan', 'Hokkaidō', 'Sakhaline'], answer: 0 },
    { id: 'langues', carte: 'origines', type: 'mcq', prompt: 'À quelle famille appartiennent les langues des Lapita ?', options: ['Austronésienne', 'Sino-tibétaine', 'Indo-européenne', 'Dravidienne'], answer: 0 },
    { id: 'poterie', carte: 'poterie', type: 'mcq', prompt: 'À quoi servent aux archéologues les poteries décorées avec un petit peigne dentelé ?', options: ['À repérer le passage des Lapita', 'À traduire la langue des Lapita', 'À retrouver le nom de leurs chefs', 'À tracer la carte des volcans'], answer: 0 },
    { id: 'nom', carte: 'poterie', type: 'mcq', prompt: 'D’où vient le nom « Lapita » ?', options: ['D’un lieu de fouilles', 'D’un roi légendaire', 'D’un dieu de la mer', 'D’un navire célèbre'], answer: 0 },
    { id: 'iles', carte: 'chronologie', type: 'mcq', prompt: 'Jusqu’à quelles îles les Lapita parviennent-ils vers −800 ?', options: ['Tonga et Samoa', 'Hawaï et Tahiti', 'Java et Sumatra', 'Cuba et Haïti'], answer: 0 },
    { id: 'vierges', carte: 'expansion', type: 'tf', prompt: 'Les îles les plus lointaines atteintes par les Lapita étaient déjà habitées avant eux.', answer: false, explanation: 'Personne n’y avait jamais vécu avant leur arrivée.' },
    { id: 'reperes', carte: 'navigation', type: 'mcq', prompt: 'À quoi les navigateurs lapita se repèrent-ils en mer ?', options: ['Aux étoiles et aux oiseaux', 'Aux phares et aux drapeaux', 'À la boussole et au sextant', 'Aux feux et aux tambours'], answer: 0 },
    { id: 'pirogue', carte: 'navigation', type: 'mcq', prompt: 'Sur quel type de bateau les Lapita voyagent-ils ?', options: ['Des pirogues à balancier', 'Des jonques à deux mâts', 'Des barques de roseaux', 'Des radeaux à voile'], answer: 0 },
    { id: 'animaux', carte: 'expansion', type: 'mcq', prompt: 'Quels animaux les Lapita emportent-ils dans leurs voyages ?', options: ['Porcs, chiens et poulets', 'Chèvres, moutons et oies', 'Vaches, chevaux et ânes', 'Buffles, chèvres et chats'], answer: 0 },
    { id: 'pause', carte: 'pause', type: 'mcq', prompt: 'Combien de temps environ dure la « longue pause » avant les voyages vers l’est ?', options: ['Près de deux mille ans', 'Près de deux cents ans', 'Près de quatre cents ans', 'Près de dix mille ans'], answer: 0 },
    { id: 'triangle', carte: 'triangle', type: 'mcq', prompt: 'Quelle île fait partie du triangle polynésien ?', options: ['L’île de Pâques', 'L’île de Java', 'Madagascar', 'La Nouvelle-Guinée'], answer: 0 },
    { id: 'teouma', carte: 'chronologie', type: 'mcq', prompt: 'Dans quel pays se trouve le cimetière lapita de Teouma ?', options: ['Le Vanuatu', 'Les Palaos', 'Les Fidji', 'L’Indonésie'], answer: 0 },
    { id: 'obsidienne', carte: 'obsidienne', type: 'mcq', prompt: 'Qu’est-ce que l’obsidienne ?', options: ['Une pierre volcanique', 'Une plante médicinale', 'Une perle de nacre noire', 'Une résine parfumée'], answer: 0 },
    { id: 'hokulea', carte: 'hokulea', type: 'tf', prompt: 'En 1976, l’équipage de Hōkūleʻa échoue à rejoindre Tahiti depuis Hawaï.', answer: false, explanation: 'Il réussit le voyage, guidé par le navigateur Mau Piailug.' },
    { id: 'ordre', carte: ['chronologie', 'pause'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Les Lapita apparaissent dans l’archipel Bismarck', 'Des morts sont enterrés à Teouma', 'Début de la longue pause dans les voyages', 'Départ vers la Polynésie orientale'] },
    { id: 'polynesiennes', carte: 'langues', type: 'mcq', prompt: 'Quelle langue actuelle descend de celles des Lapita ?', options: ['Le maori', 'Le coréen', 'Le tamoul', 'Le japonais'], answer: 0 },
  ],

  recap: [
    'Vers −1350, les Lapita, marins austronésiens, apparaissent près de la Nouvelle-Guinée',
    'En trois siècles, ils peuplent les îles jusqu’à Tonga et Samoa',
    'Poteries décorées et navigation aux étoiles, à la houle et aux oiseaux',
    'Leurs descendants, les Polynésiens, peuplent ensuite tout le triangle polynésien',
  ],
}
