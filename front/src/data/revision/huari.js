/** Chapitre rédigé : Empire huari ou wari (≈ 600 – 1000 apr. J.-C.). */
export default {
  readingTime: 3,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'premier-empire',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Le premier empire des Andes ?',
      body:
        "Vers 600, depuis la ville de Huari (ou Wari), près de l'actuelle Ayacucho dans les Andes du Pérou, un État étend son pouvoir sur une grande partie du pays. Beaucoup de chercheurs y voient le premier empire des Andes, huit siècles avant les Incas.",
      highlight: { value: '≈ 600', label: "début de l'expansion huari" },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: "L'espace huari",
      years: [700, 900],
      caption: "Des hautes terres du centre du Pérou vers le nord, la côte et la région de Cuzco ; au sud-est, le domaine de Tiwanaku.",
    },
    {
      id: 'capitale',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Huari, une grande capitale',
      body:
        "La capitale couvre plusieurs kilomètres carrés. Elle est formée d'enclos aux hauts murs de pierre, de cours, de temples et de tombes souterraines pour l'élite. Sa population est mal connue : selon les estimations, de 10 000 à plusieurs dizaines de milliers d'habitants.",
    },
    {
      id: 'pikillacta',
      tier: 1,
      type: 'keyfigure',
      kicker: 'Expansion',
      value: '700',
      label: 'bâtiments environ à Pikillacta, près de Cuzco',
      caption: "Pour contrôler les régions soumises, Huari bâtit des centres administratifs au plan quadrillé très régulier, avec des entrepôts, des logements et des cours. Pikillacta en est le plus célèbre.",
    },
    {
      id: 'routes',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Routes et terrasses',
      body:
        "Des routes relient la capitale à ses centres de province. Les Incas réutiliseront plus tard certains de ces chemins. Les Huaris développent aussi les terrasses agricoles à flanc de montagne et l'irrigation, pour cultiver notamment le maïs.",
    },
    {
      id: 'quipus',
      tier: 1,
      type: 'text',
      kicker: 'Connaissance',
      title: 'Des quipus avant les Incas',
      body:
        "Les Huaris utilisent déjà des quipus, des cordelettes à nœuds de couleurs, sans doute pour tenir des comptes. Les plus anciens quipus bien datés leur appartiennent. Les Incas perfectionneront cet outil des siècles plus tard.",
    },
    {
      id: 'textiles',
      tier: 1,
      type: 'text',
      kicker: 'Culture',
      title: 'Des tissus extraordinaires',
      body:
        "Les tisserands huaris fabriquent des tuniques en tapisserie d'une finesse exceptionnelle, aux fils si serrés qu'elles comptent parmi les plus fins tissages du monde ancien. Leurs motifs géométriques, étirés et répétés, ressemblent parfois à de l'art abstrait moderne.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Un empire qui se défait',
      body:
        "Vers 1000, l'empire se désagrège : la capitale et les centres de province sont abandonnés. Les causes restent discutées : sécheresses, révoltes, rivalités au sein de l'élite. Les Andes se divisent alors en royaumes régionaux, jusqu'à l'essor des Incas.",
      highlight: { value: '≈ 1000', label: "fin de l'Empire huari" },
    },

    // ── Niveau 2 ──
    {
      id: 'tiwanaku',
      tier: 2,
      type: 'text',
      kicker: 'Monde',
      title: 'Huari et Tiwanaku',
      body:
        "Au sud-est, autour du lac Titicaca, se trouve l'autre grande puissance de l'époque : Tiwanaku. Les deux partagent des images religieuses, comme le dieu aux bâtons. On ne connaît pas de grande guerre entre elles ; à Moquegua, au sud du Pérou, leurs colonies se côtoient.",
    },
    {
      id: 'cerro-baul',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Cerro Baúl et ses banquets',
      body:
        "Sur le plateau de Cerro Baúl, avant-poste huari face au territoire de Tiwanaku, les archéologues ont découvert une brasserie de chicha, une bière locale. Les banquets offerts par les chefs servaient à gagner la fidélité des populations. Le site est incendié lors de son abandon.",
    },
    {
      id: 'huarmey',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'La tombe des nobles dames',
      body:
        "En 2012, à El Castillo de Huarmey, sur la côte nord du Pérou, des archéologues polonais et péruviens mettent au jour une tombe huari intacte, annoncée au public en 2013. Jamais pillée, elle abrite près d'une soixantaine de femmes de l'élite, avec des bijoux en or et en argent.",
    },
    {
      id: 'chronologie',
      tier: 2,
      type: 'dates',
      kicker: 'Durée',
      title: "De Huari à l'Inca",
      items: [
        { year: 600, label: "Début de l'expansion huari" },
        { year: 650, label: 'La région de Nazca passe sous influence huari' },
        { year: 1000, label: "Désagrégation de l'empire" },
        { year: 1438, label: "Début de l'expansion inca avec Pachacútec" },
      ],
    },
  ],

  quiz: [
    { id: 'pays', carte: 'premier-empire', type: 'mcq', prompt: 'Dans quel pays actuel se trouve la capitale huari ?', options: ['Le Pérou', 'Le Chili', 'La Bolivie', 'L’Équateur'], answer: 0 },
    { id: 'ville', carte: 'premier-empire', type: 'mcq', prompt: 'Près de quelle ville actuelle se trouve la capitale huari ?', options: ['Ayacucho', 'La Paz', 'Santiago', 'Guayaquil'], answer: 0 },
    { id: 'periode', carte: ['premier-empire', 'fin'], type: 'mcq', prompt: 'À quelle période l’Empire huari existe-t-il ?', options: ['Vers 600 – 1000', 'Vers 1400 – 1550', 'Vers 100 – 400', 'Vers 900 – 200 av. J.-C.'], answer: 0 },
    { id: 'premier', carte: 'premier-empire', type: 'tf', prompt: 'Beaucoup de chercheurs considèrent Huari comme le premier empire des Andes.', answer: true },
    { id: 'pikillacta', carte: 'pikillacta', type: 'mcq', prompt: 'Quel centre bâti par les Huaris se trouve près de Cuzco ?', options: ['Pikillacta', 'Machu Picchu', 'Cahuachi', 'Caral'], answer: 0 },
    { id: 'plan', carte: 'pikillacta', type: 'mcq', prompt: 'Quel plan suivent les centres bâtis par les Huaris ?', options: ['Un quadrillage régulier', 'Un cercle autour d’un lac', 'Une spirale autour d’un temple', 'Une seule rue très longue'], answer: 0 },
    { id: 'routes', carte: 'routes', type: 'tf', prompt: 'Les Incas ont réutilisé certaines routes construites par les Huaris.', answer: true },
    { id: 'quipus', carte: 'quipus', type: 'mcq', prompt: 'À quoi ressemble un quipu ?', options: ['À des cordelettes à nœuds', 'À une tablette d’argile', 'À un rouleau d’écorce', 'À un bâton gravé'], answer: 0 },
    { id: 'quipus-incas', carte: 'quipus', type: 'tf', prompt: 'Les quipus ont été inventés par les Incas.', answer: false, explanation: 'Les Huaris en utilisaient déjà des siècles avant les Incas.' },
    { id: 'textiles', carte: 'textiles', type: 'mcq', prompt: 'Dans quel art les Huaris excellent-ils ?', options: ['Le tissage de tuniques', 'La taille de l’ivoire', 'Le travail du verre', 'La peinture sur porcelaine'], answer: 0 },
    { id: 'terrasses', carte: 'routes', type: 'mcq', prompt: 'Quels aménagements agricoles les Huaris développent-ils ?', options: ['Des terrasses sur les pentes', 'Des jardins flottants sur un lac', 'Des polders gagnés sur la mer', 'Des rizières inondées'], answer: 0 },
    { id: 'voisin', carte: 'tiwanaku', type: 'mcq', prompt: 'Quelle autre grande puissance des Andes existe en même temps que l’Empire huari ?', options: ['Tiwanaku', 'Teotihuacan', 'Chavín', 'Caral'], answer: 0 },
    { id: 'dieu', carte: 'tiwanaku', type: 'mcq', prompt: 'Quelle image religieuse les Huaris partagent-ils avec la grande cité du lac Titicaca ?', options: ['Le dieu aux bâtons', 'Le serpent à plumes', 'L’aigle sur le cactus', 'Le Lanzón'], answer: 0 },
    { id: 'chicha', carte: 'cerro-baul', type: 'mcq', prompt: 'Que découvrent les archéologues à Cerro Baúl, un avant-poste huari ?', options: ['Une brasserie de chicha', 'Un atelier de monnaie', 'Une mine d’émeraudes', 'Un stade pour le jeu de balle'], answer: 0 },
    { id: 'huarmey', carte: 'huarmey', type: 'mcq', prompt: 'Que découvre-t-on en 2012 à El Castillo de Huarmey ?', options: ['Une tombe de femmes nobles', 'Un palais d’empereur inca', 'Une ville engloutie par la mer', 'Un navire espagnol'], answer: 0 },
    { id: 'fin', carte: 'fin', type: 'mcq', prompt: 'Quelle est la conséquence de la chute de l’Empire huari dans les Andes ?', options: ['Une division en royaumes', 'Une conquête espagnole', 'Une invasion des Mayas', 'Une alliance avec les Aztèques'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Début de l’expansion huari', 'La région de Nazca passe sous influence huari', 'Désagrégation de l’Empire huari', 'Début de l’expansion inca'] },
    { id: 'enclos', carte: 'capitale', type: 'mcq', prompt: 'De quoi la capitale huari est-elle formée ?', options: ['D’enclos aux hauts murs de pierre', 'De pyramides de briques crues', 'De maisons de bois bâties sur pilotis', 'De tentes de nomades'], answer: 0 },
    { id: 'population-mal-connue', carte: 'capitale', type: 'tf', prompt: 'Le nombre d’habitants de la capitale huari est connu avec précision.', answer: false, explanation: 'Il est mal connu : de 10 000 à plusieurs dizaines de milliers d’habitants selon les estimations.' },
    { id: 'pourquoi-centres', carte: 'pikillacta', type: 'mcq', prompt: 'Pourquoi les Huaris ont-ils sans doute bâti des centres loin de leur capitale ?', options: ['Pour contrôler les régions soumises', 'Pour commercer avec les Aztèques', 'Pour observer les étoiles', 'Pour exploiter des mines d’or'], answer: 0 },
  ],

  recap: [
    'Vers 600 – 1000 : Huari, sans doute le premier empire des Andes (Pérou)',
    'Centres administratifs quadrillés (Pikillacta), routes et terrasses',
    'Quipus et tapisseries très fines, bien avant les Incas',
    'Désagrégation vers 1000 ; voisin de Tiwanaku, sans grande guerre connue',
  ],
}
