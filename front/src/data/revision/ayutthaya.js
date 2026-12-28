/** Chapitre rédigé : Royaume d’Ayutthaya (1351 – 1767). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Une capitale sur une île',
      body:
        "En 1351, le roi Ramathibodi Ier fonde Ayutthaya sur une île, au confluent de trois rivières, dans la vallée de la Chao Phraya. Le royaume siamois va dominer la région pendant quatre siècles.",
      highlight: { value: '1351', label: 'fondation' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le royaume d’Ayutthaya',
      years: [1400, 1700],
      caption: 'Compare : le royaume s’étend sur l’essentiel de la Thaïlande actuelle.',
    },
    {
      id: 'angkor',
      tier: 1,
      type: 'text',
      kicker: 'Guerres',
      title: 'La chute d’Angkor',
      body:
        "Vers 1431, selon les chroniques, les armées d'Ayutthaya prennent Angkor, capitale d'un Empire khmer déjà affaibli ; la cour khmère s'installe progressivement plus au sud. Ayutthaya absorbe aussi le royaume voisin de Sukhothai.",
    },
    {
      id: 'port',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Un grand port d’Asie',
      body:
        "Ayutthaya accueille des marchands chinois, japonais, perses, portugais, hollandais et français, chacun dans son quartier. Le royaume exporte du riz, des bois précieux et des peaux de cerf.",
    },
    {
      id: 'naresuan',
      tier: 1,
      type: 'person',
      nom: 'Naresuan',
      role: 'Roi d’Ayutthaya',
      dates: '1555 – 1605',
      description:
        "En 1569, la Birmanie prend Ayutthaya. Le prince Naresuan, otage en Birmanie dans son enfance, proclame l'indépendance en 1584. Devenu roi, il est honoré comme l'un des plus grands souverains thaïs.",
    },
    {
      id: 'versailles',
      tier: 1,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Des Siamois à Versailles',
      body:
        "Le roi Narai échange des ambassades avec Louis XIV. En 1686, les ambassadeurs siamois sont reçus à Versailles et fascinent la cour de France.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Ayutthaya en dates',
      items: [
        { year: 1351, label: 'Fondation' },
        { year: 1431, label: 'Prise d’Angkor, selon les chroniques' },
        { year: 1569, label: 'Prise d’Ayutthaya par les Birmans' },
        { year: 1686, label: 'Ambassade à Versailles' },
        { year: 1767, label: 'Destruction d’Ayutthaya' },
      ],
    },
    {
      id: 'chute',
      tier: 1,
      type: 'war',
      nom: 'Chute d’Ayutthaya (1767)',
      annee: 1767,
      adversaires: ['Birmanie (dynastie Konbaung)'],
      allies: ['Ayutthaya'],
      vainqueur: 'Birmanie',
      consequences:
        "Après un siège de plus d'un an, la capitale est prise, pillée et incendiée. Le général Taksin chasse ensuite les Birmans et refonde le royaume, dont la capitale deviendra Bangkok.",
    },
    {
      id: 'thailande',
      tier: 1,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le Siam, devenu Thaïlande',
      body:
        "Le Siam, appelé Thaïlande depuis 1939, est le seul pays d'Asie du Sud-Est à n'avoir jamais été colonisé par les Européens. Les ruines d'Ayutthaya sont inscrites au patrimoine mondial de l'UNESCO.",
    },

    // ── Niveau 2 ──
    {
      id: 'elephants',
      tier: 2,
      type: 'war',
      nom: 'Bataille de Nong Sarai',
      annee: 1593,
      adversaires: ['Royaume birman de Toungoo'],
      allies: ['Ayutthaya (Naresuan)'],
      vainqueur: 'Ayutthaya',
      consequences: "Selon les chroniques siamoises, Naresuan tue le prince héritier birman en duel, à dos d'éléphant. La Birmanie renonce pour longtemps à attaquer le Siam.",
    },
    {
      id: 'canaux',
      tier: 2,
      type: 'text',
      kicker: 'Ville',
      title: 'Une Venise d’Asie',
      body:
        "La capitale est sillonnée de canaux, si nombreux que des voyageurs européens la comparent à Venise. À la saison des pluies, beaucoup d'habitants vivent et commercent sur des bateaux.",
    },
    {
      id: 'sakdina',
      tier: 2,
      type: 'text',
      kicker: 'Société',
      title: 'Le sakdina',
      body:
        "Chaque personne a un rang mesuré en unités de terre, le sakdina, du roi jusqu'aux esclaves. Les hommes libres doivent chaque année plusieurs mois de travail ou de service militaire au roi.",
    },
    {
      id: 'phaulkon',
      tier: 2,
      type: 'text',
      kicker: 'Personnages',
      title: 'Un Grec ministre du Siam',
      body:
        "L'aventurier grec Constantin Phaulkon devient ministre du roi Narai et favorise l'alliance avec la France. En 1688, une révolution de palais le renverse et chasse les Français.",
    },
    {
      id: 'bouddha',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'La tête dans les racines',
      body:
        "Le bouddhisme theravada est la religion du royaume, qui compte des centaines de monastères. Dans les ruines du temple Wat Mahathat, une tête de Bouddha prise dans les racines d'un arbre est l'une des images les plus célèbres de Thaïlande.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'carte', type: 'mcq', prompt: 'Dans quel pays actuel se trouve Ayutthaya ?', options: ['La Thaïlande', 'Les Philippines', 'Le Cambodge', 'Le Vietnam'], answer: 0 },
    { id: 'ile', carte: 'fondation', type: 'tf', prompt: 'Ayutthaya est construite sur une île entre trois rivières.', answer: true },
    { id: 'angkor', carte: 'angkor', type: 'mcq', prompt: 'Selon les chroniques, quelle capitale les armées d’Ayutthaya prennent-elles vers 1431 ?', options: ['Angkor', 'Pagan', 'Hanoï', 'Huế'], answer: 0 },
    { id: 'marchands', carte: 'port', type: 'mcq', prompt: 'D’où viennent les marchands étrangers installés à Ayutthaya ?', options: ['D’Asie et d’Europe', 'D’Asie et d’Afrique', 'D’Europe et d’Amérique', 'D’Afrique et d’Amérique'], answer: 0 },
    { id: 'pourquoi-port', carte: 'port', type: 'mcq', prompt: 'Pourquoi des marchands étrangers viennent-ils à Ayutthaya ?', options: ['Pour y acheter du riz et du bois', 'Pour y acheter de la laine et du lin', 'Pour y acheter des chevaux', 'Pour y acheter du vin et de l’huile'], answer: 0 },
    { id: 'naresuan', carte: 'naresuan', type: 'mcq', prompt: 'Quel prince proclame l’indépendance d’Ayutthaya en 1584 ?', options: ['Naresuan', 'Ramathibodi', 'Narai', 'Taksin'], answer: 0 },
    { id: 'elephant', carte: 'elephants', type: 'mcq', prompt: 'Selon les chroniques, comment le roi d’Ayutthaya tue-t-il un prince ennemi en 1593 ?', options: ['En duel à dos d’éléphant', 'En duel à pied, au sabre', 'D’une flèche tirée d’un rempart', 'En coulant son navire'], answer: 0 },
    { id: 'versailles', carte: 'versailles', type: 'mcq', prompt: 'Quel roi de France reçoit une ambassade siamoise en 1686 ?', options: ['Louis XIV', 'Louis XIII', 'Louis XVI', 'Henri IV'], answer: 0 },
    { id: 'venise', carte: 'canaux', type: 'mcq', prompt: 'À quelle ville européenne compare-t-on Ayutthaya pour ses canaux ?', options: ['Venise', 'Florence', 'Londres', 'Rome'], answer: 0 },
    { id: 'sakdina', carte: 'sakdina', type: 'mcq', prompt: 'Qu’est-ce que le sakdina ?', options: ['Un rang dans la société', 'Une monnaie d’or et d’argent', 'Un temple sur la rivière', 'Une danse de la cour'], answer: 0, explanation: 'Il est mesuré en unités de terre, du roi jusqu’aux esclaves.' },
    { id: 'religion', carte: 'bouddha', type: 'mcq', prompt: 'Dans les ruines d’un temple d’Ayutthaya, que voit-on pris dans les racines d’un arbre ?', options: ['Une tête de Bouddha', 'Une cloche de bronze', 'Un masque de théâtre', 'Un grand lion de pierre'], answer: 0, explanation: 'Elle se trouve au temple Wat Mahathat. Le bouddhisme theravada est la religion principale du royaume.' },
    { id: 'birmanie', carte: 'chronologie', type: 'mcq', prompt: 'Quel royaume prend Ayutthaya en 1569 ?', options: ['La Birmanie', 'Le Đại Việt', 'L’Empire khmer', 'Le Champa'], answer: 0 },
    { id: 'chute', carte: 'chute', type: 'mcq', prompt: 'Qui détruit Ayutthaya en 1767 ?', options: ['L’armée birmane', 'L’armée française', 'L’armée chinoise', 'L’armée khmère'], answer: 0 },
    { id: 'bangkok', carte: 'chute', type: 'mcq', prompt: 'Après la destruction d’Ayutthaya, quelle ville finit par devenir la capitale du Siam ?', options: ['Bangkok', 'Chiang Mai', 'Phnom Penh', 'Vientiane'], answer: 0 },
    { id: 'ancien', carte: 'thailande', type: 'mcq', prompt: 'Comment s’appelle aujourd’hui le Siam ?', options: ['La Thaïlande', 'L’Indonésie', 'La Malaisie', 'Le Myanmar'], answer: 0 },
    { id: 'colonise', carte: 'thailande', type: 'tf', prompt: 'Le Siam a été une colonie européenne.', answer: false, explanation: 'C’est le seul pays d’Asie du Sud-Est à n’avoir jamais été colonisé par les Européens.' },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de la ville', 'Prise de la capitale khmère', 'Ambassade à Versailles', 'Destruction de la ville'] },
  ],

  recap: [
    '1351 : fondation d’Ayutthaya, capitale du Siam, sur une île',
    'Vers 1431, selon les chroniques : prise d’Angkor ; un grand port ouvert à l’Asie et à l’Europe',
    'Guerres contre la Birmanie ; Naresuan ; ambassade à Versailles (1686)',
    '1767 : destruction par les Birmans ; le royaume renaît autour de Bangkok',
  ],
}
