/** Chapitre rédigé : Civilisation Nok (≈ 1500 av. J.-C. – début de notre ère, Nigeria central). */
export default {
  readingTime: 3,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'decouverte',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Une civilisation sortie d’une mine',
      body:
        "Au XXe siècle, des mineurs qui exploitent l'étain dans le centre du Nigeria trouvent d'étranges têtes en terre cuite. En 1943, l'archéologue britannique Bernard Fagg comprend qu'elles appartiennent à une même culture très ancienne. Il la nomme Nok, d'après le village où l'une des premières pièces a été trouvée.",
      highlight: { value: '1943', label: 'Bernard Fagg identifie la culture Nok' },
    },
    {
      id: 'territoire',
      tier: 1,
      type: 'text',
      kicker: 'Territoire',
      title: 'Des villages du Nigeria central',
      body:
        "Les sites Nok se trouvent au centre du Nigeria, au sud-ouest du plateau de Jos. On ne connaît ni ville, ni palais, ni capitale : les Nok vivaient dans des villages d'agriculteurs. Ils cultivaient notamment le mil et le niébé (une sorte de haricot), dont les archéologues ont retrouvé des graines carbonisées.",
    },
    {
      id: 'duree',
      tier: 1,
      type: 'dates',
      kicker: 'Durée',
      title: 'Une longue histoire (dates approximatives)',
      items: [
        { year: -1500, label: 'Vers 1500 av. J.-C. : premiers villages Nok' },
        { year: -900, label: 'Vers 900 av. J.-C. : début des sculptures en terre cuite' },
        { year: -500, label: 'Vers le milieu du Ier millénaire av. J.-C. : le fer est travaillé' },
        { year: 1, label: 'Vers le début de notre ère : la culture Nok s’efface' },
      ],
    },
    {
      id: 'terres-cuites',
      tier: 1,
      type: 'text',
      kicker: 'Culture',
      title: 'Des sculptures en terre cuite',
      body:
        "Les Nok sont célèbres pour leurs statues en argile cuite, creuses à l'intérieur. Les visages ont de grands yeux en triangle ou en amande, aux pupilles percées, et des coiffures très travaillées. Certaines têtes sont presque grandeur nature. Ce sont parmi les plus anciennes sculptures connues d'Afrique au sud du Sahara.",
      highlight: { value: '≈ 900 av. J.-C.', label: 'début de la production des terres cuites' },
    },
    {
      id: 'fer',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'De la pierre au fer',
      body:
        "Les Nok font partie des premiers peuples d'Afrique de l'Ouest à fondre le fer, dans des fourneaux en argile. Ici, il n'y a pas eu d'âge du bronze : on passe directement des outils de pierre aux outils de fer. Les archéologues débattent encore pour savoir si cette technique a été inventée sur place ou apprise ailleurs.",
    },
    {
      id: 'croyances',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'À quoi servaient les statues ?',
      body:
        "Sans écriture, impossible de lire ce que pensaient les Nok. Les statues représentaient peut-être des ancêtres, des chefs ou des esprits, et servaient sans doute lors de rites. On les retrouve souvent cassées, dans des fosses : était-ce un rituel ? La question reste ouverte.",
    },
    {
      id: 'mysteres',
      tier: 1,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Ce que l’on ignore encore',
      body:
        "Le sol de la région est très acide : les os ne s'y conservent presque pas. On ne connaît donc ni les tombes ni le corps des Nok. On ignore aussi comment ils étaient gouvernés et pourquoi leur culture disparaît au tournant de notre ère.",
    },

    // ── Niveau 2 ──
    {
      id: 'datation',
      tier: 2,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Comment date-t-on les Nok ?',
      body:
        "Les archéologues utilisent le carbone 14, qui date les restes de bois et de graines brûlés, et la thermoluminescence, qui indique quand une poterie a été cuite pour la dernière fois. Depuis 2005, une équipe d'archéologues allemands et nigérians fouille de nombreux sites Nok.",
    },
    {
      id: 'pillage',
      tier: 2,
      type: 'text',
      kicker: 'Crise',
      title: 'Des sites pillés',
      body:
        "Les terres cuites Nok valent très cher sur le marché de l'art. Beaucoup de sites ont été pillés par des fouilleurs clandestins, et de nombreux faux circulent. Une statue arrachée à son site perd toute valeur scientifique : on ne sait plus d'où elle vient ni à quoi elle servait.",
    },
    {
      id: 'heritage',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Des héritiers ?',
      body:
        "Certains historiens voient un lien entre l'art Nok et les sculptures plus tardives d'Ife, au sud-ouest du Nigeria. Mais plus de mille ans séparent les deux, et aucune preuve directe ne relie ces cultures.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'territoire', type: 'mcq', prompt: 'Dans quel pays actuel se trouvent les sites de la culture Nok ?', options: ['Le Nigeria', "L'Éthiopie", 'Le Maroc', "L'Afrique du Sud"], answer: 0 },
    { id: 'nom', carte: 'decouverte', type: 'mcq', prompt: "D'où vient le nom « Nok » donné à cette culture ?", options: ["D'un village proche des découvertes", "D'un souverain cité dans les contes", "D'un grand fleuve d'Afrique centrale", "D'un dieu ancien des forgerons locaux"], answer: 0 },
    { id: 'fagg', carte: 'decouverte', type: 'mcq', prompt: 'Quel archéologue identifie la culture Nok en 1943 ?', options: ['Bernard Fagg', 'Howard Carter', 'Heinrich Schliemann', 'Louis Leakey'], answer: 0 },
    { id: 'mine', carte: 'decouverte', type: 'mcq', prompt: 'Qui découvre par hasard les premières têtes sculptées Nok au XXe siècle ?', options: ["Des mineurs d'étain", 'Des pêcheurs fluviaux', 'Des soldats coloniaux', 'Des marchands de sel'], answer: 0 },
    { id: 'materiau', carte: 'terres-cuites', type: 'mcq', prompt: 'En quel matériau sont faites les célèbres statues Nok ?', options: ['En terre cuite', 'En bronze coulé', 'En marbre blanc', 'En bois d’ébène'], answer: 0 },
    { id: 'yeux', carte: 'terres-cuites', type: 'mcq', prompt: 'Quelle est une caractéristique des visages Nok ?', options: ['De grands yeux en triangle ou en amande', 'Des yeux incrustés de pierres précieuses', 'Des paupières closes comme dans le sommeil', 'Des orbites garnies de coquillages blancs'], answer: 0 },
    { id: 'capitale', carte: 'territoire', type: 'tf', prompt: 'Les archéologues ont retrouvé le palais royal de la capitale Nok.', answer: false, explanation: "On ne connaît ni ville ni palais : les Nok vivaient dans des villages." },
    { id: 'metal', carte: 'fer', type: 'mcq', prompt: 'Quel métal les Nok savent-ils fondre dans leurs fourneaux ?', options: ['Le fer', 'Le plomb', "L'argent", 'Le mercure'], answer: 0 },
    { id: 'bronze', carte: 'fer', type: 'tf', prompt: 'Dans la culture Nok, la métallurgie apparaît sans passer par un âge du bronze.', answer: true },
    { id: 'cultures', carte: 'territoire', type: 'mcq', prompt: 'Quelle plante les Nok cultivaient-ils ?', options: ['Le mil', 'Le blé', "L'avoine", "L'olivier"], answer: 0 },
    { id: 'os', carte: 'mysteres', type: 'mcq', prompt: 'Pourquoi ne retrouve-t-on presque pas de squelettes Nok ?', options: ['Le sol très acide dissout les ossements', 'Les habitants incinéraient leurs défunts', 'Les villages anciens sont sous les eaux', 'Les corps étaient déposés dans le fleuve'], answer: 0 },
    { id: 'ecriture', carte: 'croyances', type: 'tf', prompt: 'Les Nok ont laissé des textes qui expliquent leurs croyances.', answer: false, explanation: "Les Nok n'avaient pas d'écriture : on ne les connaît que par l'archéologie." },
    { id: 'c14', carte: 'datation', type: 'mcq', prompt: 'Quelle méthode permet de dater des graines ou du bois brûlés ?', options: ['Le carbone 14', "L'épigraphie", 'La photographie aérienne', 'La prospection magnétique'], answer: 0 },
    { id: 'thermo', carte: 'datation', type: 'mcq', prompt: 'Quelle méthode indique quand une poterie a été cuite ?', options: ['La thermoluminescence', 'La dendrochronologie', 'La stratigraphie', 'La photographie aérienne'], answer: 0 },
    { id: 'pillage', carte: 'pillage', type: 'tf', prompt: 'Beaucoup de sites Nok ont été pillés pour le marché de l’art.', answer: true },
    { id: 'fosses', carte: 'croyances', type: 'mcq', prompt: 'Où retrouve-t-on souvent les statues Nok ?', options: ['Cassées, dans des fosses', 'Intactes, dans des grottes', 'Debout, dans des sanctuaires', 'Rangées, dans des tombeaux'], answer: 0 },
    { id: 'ordre', carte: ['decouverte', 'duree', 'mysteres'], type: 'order', prompt: "Remets dans l'ordre.", items: ['Premiers villages Nok', 'Début des grandes sculptures Nok', 'Disparition de la culture Nok', 'Identification scientifique de la culture Nok'] },
  ],

  recap: [
    'Une culture villageoise du Nigeria central, sans écriture',
    'Des statues en terre cuite parmi les plus anciennes d’Afrique subsaharienne',
    'Parmi les premiers forgerons du fer en Afrique de l’Ouest',
    "Connue seulement par l'archéologie : beaucoup de questions restent ouvertes",
  ],
}
