/** Chapitre rédigé : États pontificaux (754 – 1870). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'donation',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'La donation de Pépin',
      body:
        "En 754-756, le roi des Francs Pépin le Bref enlève aux Lombards des terres du centre de l'Italie et les donne au pape. Le pape devient le souverain d'un véritable État.",
      highlight: { value: '754', label: 'donation de Pépin le Bref' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Les États du pape',
      years: [800, 1500, 1815],
      caption: 'Compare : les États pontificaux occupent pendant plus de mille ans le centre de l’Italie, autour de Rome.',
    },
    {
      id: 'pape',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Un souverain élu',
      body:
        "Le pape, élu par les cardinaux à partir de 1059, est à la fois le chef de l'Église catholique et le souverain de son État. Il gouverne avec une administration de clercs.",
    },
    {
      id: 'empereurs',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Papes et empereurs',
      body:
        "En 800, le pape couronne Charlemagne empereur. Ensuite, papes et empereurs s'affrontent pour savoir qui nomme les évêques : en 1077, le roi de Germanie Henri IV (couronné empereur en 1084) doit s'humilier devant le pape à Canossa.",
    },
    {
      id: 'avignon',
      tier: 1,
      type: 'text',
      kicker: 'Histoire',
      title: 'Les papes à Avignon',
      body:
        "De 1309 à 1377, les papes s'installent à Avignon. Leur retour à Rome est suivi d'un grand schisme, où deux, puis trois papes rivaux se disputent l'Église jusqu'en 1417.",
    },
    {
      id: 'renaissance',
      tier: 1,
      type: 'person',
      nom: 'Jules II',
      role: 'Pape',
      dates: '1443 – 1513',
      description:
        "Le « pape guerrier » conduit lui-même ses armées. Il lance la construction de la basilique Saint-Pierre et commande à Michel-Ange le plafond de la chapelle Sixtine.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les États pontificaux en dates',
      items: [
        { year: 754, label: 'Donation de Pépin' },
        { year: 800, label: 'Couronnement de Charlemagne' },
        { year: 1309, label: 'Les papes à Avignon' },
        { year: 1527, label: 'Sac de Rome' },
        { year: 1870, label: 'Prise de Rome' },
      ],
    },
    {
      id: 'prise',
      tier: 1,
      type: 'war',
      nom: 'Prise de Rome (1870)',
      annee: 1870,
      adversaires: ['Royaume d’Italie'],
      allies: ['États pontificaux (Pie IX)'],
      vainqueur: 'Royaume d’Italie',
      consequences:
        "Le 20 septembre 1870, les troupes italiennes entrent dans Rome. La ville devient la capitale de l'Italie ; le pape se considère comme prisonnier au Vatican.",
    },
    {
      id: 'vatican',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le Vatican',
      body:
        "En 1929, l'Italie reconnaît l'État de la Cité du Vatican, le plus petit État du monde. C'est tout ce qui reste des États pontificaux.",
    },

    // ── Niveau 2 ──
    {
      id: 'sac',
      tier: 2,
      type: 'war',
      nom: 'Sac de Rome (1527)',
      annee: 1527,
      adversaires: ['Armée de l’empereur Charles Quint'],
      allies: ['États pontificaux (Clément VII)'],
      vainqueur: 'Troupes impériales',
      consequences: "Des soldats mal payés pillent Rome pendant des mois ; le pape se réfugie au château Saint-Ange.",
    },
    {
      id: 'calendrier',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Le calendrier grégorien',
      body:
        "En 1582, le pape Grégoire XIII fait adopter un nouveau calendrier, plus exact. Le calendrier grégorien est aujourd'hui utilisé dans presque tout le monde.",
    },
    {
      id: 'garde',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'La Garde suisse',
      body:
        "Depuis 1506, des soldats suisses aux uniformes colorés protègent le pape. La Garde suisse existe toujours au Vatican.",
    },
    {
      id: 'faux',
      tier: 2,
      type: 'text',
      kicker: 'Sources',
      title: 'Un faux célèbre',
      body:
        "La « donation de Constantin », un document qui prétendait que l'empereur Constantin avait donné l'Occident au pape, a été démontrée comme un faux par l'humaniste Lorenzo Valla en 1440.",
    },
    {
      id: 'trente',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Le concile de Trente',
      body:
        "Face à la Réforme protestante, les papes réunissent le concile de Trente (1545-1563), qui réforme l'Église catholique et fixe sa doctrine.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'carte', type: 'mcq', prompt: 'Quelle partie de l’Italie les États pontificaux occupent-ils ?', options: ['Le centre', 'Le sud', 'La Sicile', 'Le nord-ouest'], answer: 0 },
    { id: 'chef', carte: 'pape', type: 'mcq', prompt: 'Au Moyen Âge, quelles sont les deux fonctions du pape ?', options: ['Chef de l’Église et chef d’État', 'Chef de l’Église et empereur', 'Chef des moines et roi des Francs', 'Chef des armées et roi de Naples'], answer: 0 },
    { id: 'capitale', carte: 'prise', type: 'mcq', prompt: 'Quelle est la capitale des États pontificaux jusqu’en 1870 ?', options: ['Rome', 'Pise', 'Ravenne', 'Bologne'], answer: 0 },
    { id: 'pepin', carte: 'donation', type: 'mcq', prompt: 'Quel roi des Francs donne des terres au pape en 754-756 ?', options: ['Pépin le Bref', 'Clovis', 'Dagobert Ier', 'Louis le Pieux'], answer: 0 },
    { id: 'election', carte: 'pape', type: 'mcq', prompt: 'Par qui le pape est-il élu à partir de 1059 ?', options: ['Les cardinaux', 'Les moines', 'Les chevaliers', 'Les rois d’Europe'], answer: 0 },
    { id: 'charlemagne', carte: 'empereurs', type: 'mcq', prompt: 'Qui le pape couronne-t-il empereur en 800 ?', options: ['Charlemagne', 'Otton Ier', 'Hugues Capet', 'Louis le Pieux'], answer: 0 },
    { id: 'canossa', carte: 'empereurs', type: 'mcq', prompt: 'Quel roi de Germanie s’humilie devant le pape à Canossa en 1077 ?', options: ['Henri IV', 'Otton III', 'Conrad II', 'Frédéric Ier'], answer: 0, explanation: 'Il n’est pas encore empereur : il ne sera couronné qu’en 1084.' },
    { id: 'pourquoi-conflit', carte: 'empereurs', type: 'mcq', prompt: 'Pourquoi papes et empereurs s’affrontent-ils au XIe siècle ?', options: ['Pour nommer les évêques', 'Pour gouverner l’Espagne', 'Pour la langue de la messe', 'Pour fixer la date de Pâques'], answer: 0, explanation: 'Les évêques sont puissants : chacun veut les choisir.' },
    { id: 'avignon', carte: 'avignon', type: 'mcq', prompt: 'Dans quelle ville les papes s’installent-ils de 1309 à 1377 ?', options: ['Avignon', 'Toulouse', 'Florence', 'Marseille'], answer: 0 },
    { id: 'schisme', carte: 'avignon', type: 'tf', prompt: 'Pendant le grand schisme, plusieurs papes rivaux se disputent l’Église.', answer: true },
    { id: 'jules', carte: 'renaissance', type: 'mcq', prompt: 'Quel pape commande le plafond de la chapelle Sixtine ?', options: ['Jules II', 'Pie II', 'Léon X', 'Paul II'], answer: 0 },
    { id: 'michelange', carte: 'renaissance', type: 'mcq', prompt: 'Quel artiste peint le célèbre plafond de la chapelle Sixtine ?', options: ['Michel-Ange', 'Titien', 'Raphaël', 'Léonard de Vinci'], answer: 0 },
    { id: 'calendrier', carte: 'calendrier', type: 'mcq', prompt: 'Quel pape fait adopter en 1582 le calendrier que nous utilisons encore ?', options: ['Grégoire XIII', 'Sixte Quint', 'Urbain VIII', 'Boniface VIII'], answer: 0 },
    { id: 'garde', carte: 'garde', type: 'mcq', prompt: 'De quel pays viennent les soldats qui protègent le pape depuis 1506 ?', options: ['De Suisse', 'De France', 'D’Espagne', 'D’Autriche'], answer: 0 },
    { id: '1870', carte: 'prise', type: 'mcq', prompt: 'Qui met fin aux États pontificaux en 1870 ?', options: ['Le royaume d’Italie', 'L’Empire russe', 'L’Autriche-Hongrie', 'Le royaume d’Espagne'], answer: 0 },
    { id: 'vatican', carte: 'vatican', type: 'mcq', prompt: 'Quel petit État l’Italie reconnaît-elle en 1929 ?', options: ['La Cité du Vatican', 'L’île de Malte', 'L’État de Saint-Marin', 'La principauté de Monaco'], answer: 0 },
    { id: 'ordre', carte: ['donation', 'empereurs', 'avignon', 'prise'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire des papes.', items: ['Don de terres par un roi franc', 'Couronnement d’un roi franc comme empereur', 'Pénitence de Canossa', 'Fin du grand schisme d’Occident', 'Fin des États pontificaux'] },
  ],

  recap: [
    '754-756 : la donation de Pépin le Bref crée les États pontificaux',
    'Le pape, souverain élu, affronte les empereurs (Canossa, 1077)',
    'Avignon et le grand schisme ; la Renaissance romaine (Jules II, Michel-Ange)',
    '1870 : prise de Rome par l’Italie ; 1929 : création du Vatican',
  ],
}
