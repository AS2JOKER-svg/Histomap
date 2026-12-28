/** Chapitre rédigé : Ukraine (1917 – 2020). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'republique',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Une première indépendance',
      body:
        "Après les révolutions russes de 1917, un conseil ukrainien, la Rada centrale, proclame à Kyiv, l'actuelle capitale, la République populaire ukrainienne. Elle se déclare indépendante en janvier 1918.",
      highlight: { value: '1918', label: 'indépendance proclamée' },
    },
    {
      id: 'guerre',
      tier: 1,
      type: 'war',
      nom: 'Guerre soviéto-ukrainienne',
      annee: 1917,
      adversaires: ['Russie soviétique (bolcheviks)'],
      allies: ['République populaire ukrainienne', 'Pologne (1920)'],
      vainqueur: 'Russie soviétique',
      consequences:
        "Plusieurs armées se disputent l'Ukraine. Des pogroms commis par plusieurs d'entre elles font des dizaines de milliers de victimes juives. L'Ukraine devient une république soviétique, fondatrice de l'URSS en 1922.",
    },
    {
      id: 'holodomor',
      tier: 1,
      type: 'text',
      kicker: 'Famine',
      title: 'L’Holodomor',
      body:
        "En 1932-1933, la collectivisation forcée des terres et les réquisitions de céréales ordonnées sous Staline provoquent une famine qui fait environ 4 millions de morts en Ukraine. De nombreux pays la reconnaissent comme un génocide, une qualification discutée par une partie des historiens.",
    },
    {
      id: 'guerre-mondiale',
      tier: 1,
      type: 'text',
      kicker: 'Guerre',
      title: 'La Seconde Guerre mondiale',
      body:
        "Occupée par l'Allemagne de 1941 à 1944, l'Ukraine perd plusieurs millions d'habitants. À Babi Yar, près de Kyiv, plus de 33 000 Juifs sont assassinés en deux jours en septembre 1941.",
    },
    {
      id: 'tchernobyl',
      tier: 1,
      type: 'text',
      kicker: 'Catastrophe',
      title: 'Tchernobyl',
      body:
        "Le 26 avril 1986, un réacteur de la centrale nucléaire de Tchernobyl explose. Plus de 100 000 personnes sont évacuées ; une zone d'environ 30 km reste interdite à l'habitation.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'L’Ukraine en dates',
      items: [
        { year: 1918, label: 'Indépendance proclamée' },
        { year: 1922, label: 'Entrée dans l’URSS' },
        { year: 1932, label: 'Holodomor' },
        { year: 1986, label: 'Tchernobyl' },
        { year: 1991, label: 'Indépendance' },
        { year: 2014, label: 'Annexion de la Crimée par la Russie' },
      ],
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’Ukraine',
      years: [1920, 2010],
      caption: 'Compare : en 1920, l’Ukraine soviétique naissante ; en 2010, l’Ukraine indépendante, avec ses frontières de 1991.',
    },
    {
      id: 'independance',
      tier: 1,
      type: 'text',
      kicker: 'Indépendance',
      title: 'L’indépendance de 1991',
      body:
        "Lors de la disparition de l'URSS, l'Ukraine proclame son indépendance le 24 août 1991. Le 1er décembre, plus de 90 % des votants l'approuvent par référendum.",
    },
    {
      id: 'donbass',
      tier: 1,
      type: 'war',
      nom: 'Guerre du Donbass',
      annee: 2014,
      adversaires: ['Séparatistes de Donetsk et de Louhansk, soutenus par la Russie'],
      allies: ['Ukraine'],
      vainqueur: 'Conflit non résolu en 2020',
      consequences:
        "Après le mouvement de Maïdan, la Russie annexe la Crimée en mars 2014, une annexion non reconnue par la plupart des pays. Dans l'est, la guerre fait environ 13 000 morts jusqu'en 2020. En 2022, la Russie lance une invasion à grande échelle.",
    },

    // ── Niveau 2 ──
    {
      id: 'chevtchenko',
      tier: 2,
      type: 'person',
      nom: 'Taras Chevtchenko',
      role: 'Poète',
      dates: '1814 – 1861',
      description: "Né serf, il devient le grand poète national ukrainien. Ses poèmes ont beaucoup compté pour la langue et l'identité ukrainiennes.",
    },
    {
      id: 'tatars',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'La déportation des Tatars de Crimée',
      body:
        "En 1944, le pouvoir soviétique déporte en masse les Tatars de Crimée vers l'Asie centrale. Beaucoup meurent pendant le voyage ou dans les premières années.",
    },
    {
      id: 'budapest',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Le mémorandum de Budapest',
      body:
        "En 1994, l'Ukraine renonce aux armes nucléaires héritées de l'URSS en échange de garanties de sécurité données par la Russie, les États-Unis et le Royaume-Uni.",
    },
    {
      id: 'orange',
      tier: 2,
      type: 'text',
      kicker: 'Démocratie',
      title: 'La révolution orange',
      body:
        "En 2004, après une élection présidentielle contestée, des manifestations pacifiques obtiennent l'organisation d'un nouveau vote.",
    },
    {
      id: 'grenier',
      tier: 2,
      type: 'text',
      kicker: 'Économie',
      title: 'Le grenier à blé',
      body:
        "Grâce à ses terres noires très fertiles, l'Ukraine est un grand producteur de céréales et de tournesol : on la surnomme le « grenier à blé de l'Europe ».",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'republique', type: 'mcq', prompt: 'Quelle est la capitale de l’Ukraine ?', options: ['Kyiv', 'Lviv', 'Odessa', 'Kharkiv'], answer: 0, explanation: 'Son nom s’écrit aussi « Kiev », d’après le russe.' },
    { id: 'rada', carte: 'republique', type: 'mcq', prompt: 'Quel conseil proclame la République populaire ukrainienne en 1917 ?', options: ['La Rada centrale', 'La Douma', 'Le Soviet de Petrograd', 'Le Sejm'], answer: 0 },
    { id: 'urss', carte: 'guerre', type: 'mcq', prompt: 'En quelle année l’Ukraine soviétique participe-t-elle à la fondation de l’URSS ?', options: ['1922', '1918', '1932', '1945'], answer: 0 },
    { id: 'holodomor', carte: 'holodomor', type: 'mcq', prompt: 'Comment appelle-t-on la grande famine de 1932-1933 en Ukraine ?', options: ['L’Holodomor', 'La Grande Purge', 'Le Goulag', 'La NEP'], answer: 0 },
    { id: 'cause', carte: 'holodomor', type: 'mcq', prompt: 'Quelle politique de Staline provoque la famine de 1932-1933 ?', options: ['La collectivisation forcée des terres', 'L’arrestation de chefs bolcheviks', 'La fermeture des églises d’Ukraine', 'La déportation des Tatars de Crimée'], answer: 0 },
    { id: 'babi-yar', carte: 'guerre-mondiale', type: 'mcq', prompt: 'Où plus de 33 000 Juifs sont-ils assassinés en septembre 1941 ?', options: ['À Babi Yar, près de Kyiv', 'À Katyn, près de Smolensk', 'À Dachau, près de Munich', 'À Treblinka, près de Varsovie'], answer: 0 },
    { id: 'tchernobyl', carte: 'tchernobyl', type: 'mcq', prompt: 'Que se passe-t-il à Tchernobyl en 1986 ?', options: ['Un réacteur nucléaire explose', 'Une mine de charbon s’effondre', 'Une usine chimique prend feu', 'Un barrage géant se rompt'], answer: 0 },
    { id: 'effet-tchernobyl', carte: 'tchernobyl', type: 'mcq', prompt: 'Quelle est la conséquence de la catastrophe de Tchernobyl pour les environs ?', options: ['Plus de 100 000 personnes sont évacuées', 'Les habitants rentrent chez eux en un mois', 'Un lac recouvre les villages voisins', 'La capitale est transférée à Kharkiv'], answer: 0 },
    { id: 'independance', carte: 'chronologie', type: 'mcq', prompt: 'En quelle année l’Ukraine devient-elle indépendante de l’URSS ?', options: ['1991', '1945', '1986', '2004'], answer: 0 },
    { id: 'referendum', carte: 'independance', type: 'tf', prompt: 'Lors d’un référendum, plus de 90 % des votants approuvent l’indépendance de l’Ukraine.', answer: true },
    { id: 'nucleaire', carte: 'budapest', type: 'mcq', prompt: 'À quoi l’Ukraine renonce-t-elle en 1994 ?', options: ['À ses armes nucléaires', 'À ses centrales nucléaires', 'À sa flotte de guerre', 'À son siège à l’ONU'], answer: 0, explanation: 'Ces armes étaient héritées de l’URSS. En échange, l’Ukraine reçoit des garanties de sécurité.' },
    { id: 'orange', carte: 'orange', type: 'mcq', prompt: 'Comment appelle-t-on les manifestations de 2004 en Ukraine ?', options: ['La révolution orange', 'La révolution de Velours', 'La révolution des Roses', 'Le Printemps de Prague'], answer: 0 },
    { id: 'crimee', carte: 'donbass', type: 'mcq', prompt: 'Quelle région la Russie annexe-t-elle en 2014 ?', options: ['La Crimée', 'Le Donbass', 'La Galicie', 'La Volhynie'], answer: 0 },
    { id: 'reconnue', carte: 'donbass', type: 'tf', prompt: 'En 2014, la Russie annexe une région d’Ukraine ; la plupart des pays ne reconnaissent pas cette annexion.', answer: true },
    { id: 'chevtchenko', carte: 'chevtchenko', type: 'mcq', prompt: 'Qui est le grand poète national ukrainien ?', options: ['Taras Chevtchenko', 'Alexandre Pouchkine', 'Adam Mickiewicz', 'Léon Tolstoï'], answer: 0 },
    { id: 'grenier', carte: 'grenier', type: 'mcq', prompt: 'Quel surnom l’Ukraine doit-elle à ses terres noires très fertiles ?', options: ['Le grenier à blé de l’Europe', 'Le château d’eau de l’Europe', 'Le gendarme de l’Europe', 'Le jardin de l’Angleterre'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Première proclamation d’indépendance', 'Entrée dans l’URSS', 'Catastrophe de Tchernobyl', 'Indépendance à la disparition de l’URSS'] },
  ],

  recap: [
    '1917-1921 : une République populaire ukrainienne, puis une république soviétique',
    '1932-1933 : l’Holodomor ; 1941-1944 : occupation allemande et Shoah',
    '1986 : catastrophe de Tchernobyl ; 1991 : indépendance',
    'Révolution orange (2004), Maïdan, annexion de la Crimée et guerre du Donbass (2014)',
  ],
}
