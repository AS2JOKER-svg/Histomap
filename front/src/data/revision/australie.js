/** Chapitre rédigé : Australie (1788 – 2025). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'premiere-flotte',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'La Première Flotte',
      body:
        "En 1788, onze navires britanniques débarquent à Sydney avec des centaines de forçats : c'est le début d'une colonie pénitentiaire, sur une terre habitée depuis au moins 50 000 ans par les Aborigènes.",
      highlight: { value: '1788', label: 'arrivée de la Première Flotte' },
    },
    {
      id: 'frontiere',
      tier: 1,
      type: 'war',
      nom: 'Guerres de la frontière australienne',
      annee: 1788,
      fin: 1934,
      adversaires: ['Peuples aborigènes'],
      allies: ['Colons britanniques', 'Police coloniale'],
      vainqueur: 'Colons britanniques',
      consequences:
        "Raids, massacres et représailles accompagnent l'avancée des colons pendant plus d'un siècle. Avec les épidémies, ils font chuter fortement la population aborigène, qui perd la plupart de ses terres.",
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Des colonies à la fédération',
      years: [1880, 1960],
      caption: 'Compare : en 1880, plusieurs colonies britanniques ; à partir de 1901, une seule fédération, le Commonwealth d’Australie.',
    },
    {
      id: 'or',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'La ruée vers l’or',
      body:
        "En 1851, de l'or est découvert dans le sud-est. Des centaines de milliers d'immigrants arrivent ; la laine des moutons et l'or enrichissent les colonies.",
    },
    {
      id: 'federation',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'La fédération de 1901',
      body:
        "En 1901, les six colonies s'unissent dans le Commonwealth d'Australie, qui se dote plus tard d'une capitale nouvelle, Canberra. Le nouveau pays adopte la politique de l'« Australie blanche », qui limite l'immigration non européenne jusqu'en 1973.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'L’Australie en dates',
      items: [
        { year: 1788, label: 'Première Flotte' },
        { year: 1851, label: 'Ruée vers l’or' },
        { year: 1901, label: 'Fédération' },
        { year: 1915, label: 'Gallipoli' },
        { year: 1967, label: 'Référendum sur les Aborigènes' },
        { year: 2008, label: 'Excuses aux générations volées' },
      ],
    },
    {
      id: 'gallipoli',
      tier: 1,
      type: 'war',
      nom: 'Bataille des Dardanelles',
      annee: 1915,
      adversaires: ['Empire ottoman'],
      allies: ['Australie et Nouvelle-Zélande (ANZAC)', 'Royaume-Uni', 'France'],
      vainqueur: 'Empire ottoman',
      consequences:
        "Le débarquement du 25 avril 1915 à Gallipoli échoue. Ce jour, l'ANZAC Day, est devenu une grande journée de mémoire nationale.",
    },
    {
      id: 'generations-volees',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Les générations volées',
      body:
        "Pendant des décennies, des dizaines de milliers d'enfants aborigènes sont retirés à leurs familles pour être assimilés. En 2008, le Premier ministre présente des excuses officielles.",
    },
    {
      id: 'droits',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Les droits des Aborigènes',
      body:
        "En 1967, un référendum permet de compter les Aborigènes dans la population nationale. En 1992, la justice reconnaît qu'ils avaient des droits sur leurs terres avant 1788 (arrêt Mabo).",
    },
    {
      id: 'voix',
      tier: 1,
      type: 'text',
      kicker: 'Droits',
      title: 'Le référendum sur la « Voix »',
      body:
        "En 2023, les Australiens votent sur la « Voix » : un conseil inscrit dans la Constitution, qui aurait donné l'avis des Aborigènes et des insulaires du détroit de Torres au Parlement et au gouvernement. Environ 60 % des votants disent non : le projet est rejeté.",
    },

    // ── Niveau 2 ──
    {
      id: 'forcats',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Les forçats',
      body:
        "Entre 1788 et 1868, environ 160 000 condamnés sont déportés de Grande-Bretagne et d'Irlande vers l'Australie, souvent pour de petits vols.",
    },
    {
      id: 'pacifique',
      tier: 2,
      type: 'text',
      kicker: 'Guerre',
      title: 'Face au Japon',
      body:
        "En 1942, l'aviation japonaise bombarde Darwin. Les soldats australiens arrêtent l'avancée japonaise en Nouvelle-Guinée, sur la piste de Kokoda.",
    },
    {
      id: 'vote',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Des pionniers du vote',
      body:
        "L'Australie adopte le vote à bulletin secret dans les années 1850 et accorde le droit de vote aux femmes dès 1902. Mais la plupart des Aborigènes ne peuvent voter aux élections fédérales qu'à partir de 1962.",
    },
    {
      id: 'opera',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'L’opéra de Sydney',
      body:
        "Inauguré en 1973, avec ses toits en forme de voiles, l'opéra de Sydney est devenu le symbole du pays.",
    },
    {
      id: 'uluru',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Uluru',
      body:
        "Le grand rocher sacré d'Uluru a été rendu à ses propriétaires aborigènes, les Anangu, en 1985. Depuis 2019, il est interdit de l'escalader.",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'federation', type: 'mcq', prompt: 'Quelle ville nouvelle devient la capitale de l’Australie ?', options: ['Canberra', 'Sydney', 'Melbourne', 'Perth'], answer: 0 },
    { id: 'colonisateur', carte: 'premiere-flotte', type: 'mcq', prompt: 'Quel pays colonise l’Australie à partir de 1788 ?', options: ['La Grande-Bretagne', 'Les Provinces-Unies', 'La France', 'Les États-Unis'], answer: 0 },
    { id: 'forcats', carte: 'premiere-flotte', type: 'mcq', prompt: 'Qui débarque en 1788 avec la Première Flotte ?', options: ['Des centaines de forçats', 'Des éleveurs de moutons', 'Des marchands chinois', 'Des missionnaires'], answer: 0 },
    { id: 'sydney', carte: 'premiere-flotte', type: 'mcq', prompt: 'Où débarque la Première Flotte ?', options: ['À Sydney', 'À Melbourne', 'À Perth', 'À Darwin'], answer: 0 },
    { id: 'aborigenes', carte: 'premiere-flotte', type: 'mcq', prompt: 'En 1788, depuis combien de temps les Aborigènes habitent-ils l’Australie ?', options: ['Depuis au moins 50 000 ans', 'Depuis environ 10 000 ans', 'Depuis environ 5 000 ans', 'Depuis environ 2 000 ans'], answer: 0 },
    { id: 'or', carte: 'or', type: 'mcq', prompt: 'Quelle découverte de 1851 attire des centaines de milliers d’immigrants ?', options: ['Un gisement d’or', 'Un gisement de fer', 'Un gisement de cuivre', 'Un gisement de charbon'], answer: 0 },
    { id: 'federation', carte: 'carte', type: 'mcq', prompt: 'En quelle année les colonies forment-elles le Commonwealth d’Australie ?', options: ['1901', '1851', '1867', '1931'], answer: 0 },
    { id: 'australie-blanche', carte: 'federation', type: 'tf', prompt: 'La politique de l’« Australie blanche » limitait l’immigration non européenne.', answer: true },
    { id: 'gallipoli', carte: 'gallipoli', type: 'mcq', prompt: 'Où les soldats de l’ANZAC combattent-ils l’armée ottomane en 1915 ?', options: ['À Gallipoli', 'À Constantinople', 'À Beyrouth', 'À Jérusalem'], answer: 0 },
    { id: 'raison-anzac', carte: 'gallipoli', type: 'mcq', prompt: 'Pourquoi le 25 avril est-il une grande journée de mémoire en Australie ?', options: ['On y rappelle un débarquement de 1915', 'On y rappelle la fin de la guerre du Pacifique', 'On y rappelle l’arrivée des colons', 'On y rappelle la naissance de la fédération'], answer: 0 },
    { id: 'japon', carte: 'pacifique', type: 'mcq', prompt: 'Quel pays bombarde Darwin en 1942 ?', options: ['Le Japon', 'L’Allemagne', 'La Chine', 'L’Italie'], answer: 0 },
    { id: 'generations', carte: 'generations-volees', type: 'mcq', prompt: 'Comment appelle-t-on les enfants aborigènes retirés à leurs familles pour être assimilés ?', options: ['Les générations volées', 'Les pupilles de la nation', 'Les générations perdues', 'Les enfants migrants'], answer: 0 },
    { id: 'excuses', carte: 'generations-volees', type: 'mcq', prompt: 'En quelle année le Premier ministre présente-t-il des excuses officielles pour les enfants aborigènes retirés à leurs familles ?', options: ['2008', '1967', '1973', '1985'], answer: 0 },
    { id: 'mabo', carte: 'droits', type: 'mcq', prompt: 'Que reconnaît l’arrêt Mabo aux Aborigènes, en 1992 ?', options: ['Des droits sur leurs terres', 'Le droit de vote aux élections', 'Des sièges réservés au Parlement', 'Une langue officielle'], answer: 0 },
    { id: 'opera', carte: 'opera', type: 'mcq', prompt: 'Quel bâtiment de Sydney, inauguré en 1973, a des toits en forme de voiles ?', options: ['L’opéra', 'Le musée', 'Le stade', 'La cathédrale'], answer: 0 },
    { id: 'uluru', carte: 'uluru', type: 'mcq', prompt: 'Qu’est-ce qu’Uluru ?', options: ['Un rocher sacré', 'Un lac salé', 'Une île corallienne', 'Une ville minière'], answer: 0, explanation: 'Il a été rendu en 1985 à ses propriétaires aborigènes, les Anangu.' },
    { id: 'voix', carte: 'voix', type: 'mcq', prompt: 'Que décident les Australiens lors du référendum de 2023 ?', options: ['Ils rejettent la « Voix » aborigène', 'Ils remplacent le roi par un président', 'Ils quittent le Commonwealth britannique', 'Ils adoptent un nouveau drapeau'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'gallipoli'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Arrivée de la Première Flotte', 'Union des colonies en une fédération', 'Bataille des Dardanelles', 'Référendum sur les Aborigènes'] },
  ],

  recap: [
    '1788 : colonie pénitentiaire britannique à Sydney, sur la terre des Aborigènes',
    'Dépossession et violences contre les Aborigènes ; ruée vers l’or (1851)',
    '1901 : fédération et « Australie blanche » ; Gallipoli (1915), guerre contre le Japon',
    'Pays d’immigration multiculturel ; droits aborigènes (1967, 1992) et excuses de 2008',
  ],
}
