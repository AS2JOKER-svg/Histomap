/** Chapitre rédigé : Sultanat de Delhi (1206 – 1526). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'fondation',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Un esclave devenu souverain',
      body:
        "À la fin du XIIe siècle, Muhammad de Ghor, venu de l'Afghanistan actuel, conquiert le nord de l'Inde. À sa mort, en 1206, son général Qutb ud-Din Aibak, ancien esclave militaire, prend le pouvoir : considéré comme le fondateur du sultanat de Delhi, il gouverne surtout depuis Lahore et son titre exact de sultan reste discuté.",
      highlight: { value: '1206', label: 'débuts du sultanat avec Aibak' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le sultanat de Delhi',
      years: [1300, 1400],
      caption: 'Compare : vers 1300, le sultanat domine le nord de l’Inde ; un siècle plus tard, il s’est beaucoup réduit.',
    },
    {
      id: 'dynasties',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Cinq dynasties',
      body:
        "En un peu plus de trois siècles, cinq dynasties d'origine turque ou afghane se succèdent : les Mamelouks, les Khalji, les Tughluq, les Sayyid et les Lodi. Elles gouvernent en persan un pays majoritairement hindou.",
    },
    {
      id: 'razia',
      tier: 1,
      type: 'person',
      nom: 'Razia',
      role: 'Sultane de Delhi',
      dates: 'règne 1236 – 1240',
      description:
        "Choisie par son père Iltutmish de préférence à ses fils, elle est la seule femme à avoir régné sur Delhi. Elle commande elle-même l'armée, mais une partie des nobles la renverse au bout de quatre ans.",
    },
    {
      id: 'mongols',
      tier: 1,
      type: 'war',
      nom: 'Invasions mongoles de l’Inde',
      annee: 1299,
      adversaires: ['Mongols du khanat de Djaghataï'],
      allies: ['Sultanat de Delhi (Alauddin Khalji)'],
      vainqueur: 'Sultanat de Delhi',
      consequences:
        "Entre 1297 et 1306, Alauddin Khalji repousse plusieurs grandes invasions mongoles, dont un siège de Delhi. Le nord de l'Inde échappe à la domination mongole.",
    },
    {
      id: 'tughluq',
      tier: 1,
      type: 'person',
      nom: 'Muhammad ibn Tughluq',
      role: 'Sultan',
      dates: 'règne 1325 – 1351',
      description:
        "Savant et ambitieux, il règne sur le plus grand territoire du sultanat. Mais plusieurs de ses projets échouent : il déplace la capitale dans le Dekkan, puis revient, et sa monnaie de cuivre est massivement contrefaite.",
    },
    {
      id: 'qutb',
      tier: 1,
      type: 'text',
      kicker: 'Architecture',
      title: 'Le Qutb Minar',
      body:
        "Commencé vers 1200, ce minaret de grès d'environ 73 mètres marque l'arrivée de l'architecture islamique en Inde, avec ses arcs et ses coupoles. La mosquée voisine est construite avec des pierres de temples détruits.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le sultanat de Delhi en dates',
      items: [
        { year: 1206, label: 'Débuts du sultanat' },
        { year: 1236, label: 'Razia sultane' },
        { year: 1296, label: 'Alauddin Khalji' },
        { year: 1398, label: 'Tamerlan pille Delhi' },
        { year: 1526, label: 'Bataille de Panipat' },
      ],
    },
    {
      id: 'panipat',
      tier: 1,
      type: 'war',
      nom: 'Première bataille de Panipat',
      annee: 1526,
      adversaires: ['Babur'],
      allies: ['Sultanat de Delhi (Ibrahim Lodi)'],
      vainqueur: 'Babur',
      consequences:
        "Avec une petite armée équipée de canons, Babur bat le dernier sultan, Ibrahim Lodi, qui est tué. Le sultanat disparaît et l'empire moghol commence.",
    },

    // ── Niveau 2 ──
    {
      id: 'battuta',
      tier: 2,
      type: 'text',
      kicker: 'Sources',
      title: 'Ibn Battuta, juge à Delhi',
      body:
        "En 1334, le voyageur marocain Ibn Battuta arrive à Delhi. Muhammad ibn Tughluq le nomme juge, puis l'envoie comme ambassadeur en Chine. Son récit décrit une cour fastueuse et un sultan imprévisible.",
    },
    {
      id: 'tamerlan',
      tier: 2,
      type: 'war',
      nom: 'Campagne de Tamerlan en Inde',
      annee: 1398,
      adversaires: ['Tamerlan'],
      allies: ['Sultanat de Delhi'],
      vainqueur: 'Tamerlan',
      consequences: "Le conquérant turco-mongol pille Delhi et massacre une partie de ses habitants. Le sultanat ne s'en relève pas.",
    },
    {
      id: 'jizya',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Musulmans et hindous',
      body:
        "Les non-musulmans paient en général un impôt particulier, la jizya, en échange de la protection du souverain. Des temples sont détruits lors des conquêtes, mais des saints soufis attirent des fidèles de toutes origines.",
    },
    {
      id: 'khusrau',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Amir Khusrau',
      body:
        "Poète à la cour de plusieurs sultans, il écrit en persan et en hindavi, une langue du nord de l'Inde. La tradition lui attribue des innovations musicales encore célébrées aujourd'hui.",
    },
    {
      id: 'hindoustani',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Une langue nouvelle',
      body:
        "Les échanges entre le persan et les langues locales donnent naissance à l'hindoustani, l'ancêtre de l'hindi et de l'ourdou, parlés aujourd'hui par des centaines de millions de personnes.",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'fondation', type: 'mcq', prompt: 'Dans quel pays actuel règne Muhammad de Ghor, qui conquiert le nord de l’Inde à la fin du XIIe siècle ?', options: ['L’Afghanistan', 'La Mongolie', 'La Turquie', 'L’Égypte'], answer: 0 },
    { id: 'premier', carte: 'fondation', type: 'mcq', prompt: 'Quel général prend le pouvoir en 1206 et est considéré comme le fondateur du sultanat de Delhi ?', options: ['Aibak', 'Akbar', 'Babur', 'Alauddin'], answer: 0 },
    { id: 'esclave', carte: 'fondation', type: 'tf', prompt: 'Le fondateur du sultanat de Delhi en 1206 est un ancien esclave militaire.', answer: true },
    { id: 'dynasties', carte: 'dynasties', type: 'mcq', prompt: 'Combien de dynasties se succèdent à la tête du sultanat de Delhi ?', options: ['Cinq', 'Trois', 'Douze', 'Quatre'], answer: 0 },
    { id: 'razia', carte: 'razia', type: 'mcq', prompt: 'Quelle femme règne sur Delhi de 1236 à 1240 ?', options: ['Razia', 'Padmini', 'Mirabai', 'Nur Jahan'], answer: 0 },
    { id: 'langue', carte: 'khusrau', type: 'mcq', prompt: 'À la cour de Delhi, le poète Amir Khusrau écrit en hindavi et dans une autre langue : laquelle ?', options: ['Le persan', 'Le marathi', 'Le bengali', 'Le tibétain'], answer: 0 },
    { id: 'mongols', carte: 'mongols', type: 'mcq', prompt: 'Quels envahisseurs le sultan Alauddin Khalji repousse-t-il vers 1300 ?', options: ['Les Mongols', 'Les Arabes', 'Les Birmans', 'Les Tibétains'], answer: 0 },
    { id: 'monnaie', carte: 'tughluq', type: 'mcq', prompt: 'Pourquoi la monnaie de cuivre de Muhammad ibn Tughluq échoue-t-elle ?', options: ['Les faux se multiplient', 'Des voleurs vident le trésor', 'Un feu détruit l’atelier', 'Elle est trop lourde'], answer: 0 },
    { id: 'daulatabad', carte: 'tughluq', type: 'tf', prompt: 'Muhammad ibn Tughluq déplace définitivement la capitale dans le Dekkan.', answer: false, explanation: 'Il la déplace, mais il revient ensuite.' },
    { id: 'qutb', carte: 'qutb', type: 'mcq', prompt: 'Quel monument de Delhi est commencé vers 1200 ?', options: ['Le Qutb Minar', 'Le Fort Rouge', 'La Jama Masjid', 'Le tombeau de Humayun'], answer: 0 },
    { id: 'battuta', carte: 'battuta', type: 'mcq', prompt: 'Quel voyageur est nommé juge à Delhi au XIVe siècle ?', options: ['Ibn Battuta', 'Marco Polo', 'Al-Biruni', 'Zheng He'], answer: 0 },
    { id: 'tamerlan', carte: 'chronologie', type: 'mcq', prompt: 'Qui pille Delhi en 1398 ?', options: ['Tamerlan', 'Houlagou', 'Saladin', 'Gengis Khan'], answer: 0 },
    { id: 'jizya', carte: 'jizya', type: 'mcq', prompt: 'Dans le sultanat de Delhi, quel impôt les non-musulmans paient-ils en général ?', options: ['La jizya', 'La zakat', 'La dîme', 'La gabelle'], answer: 0 },
    { id: 'panipat', carte: 'chronologie', type: 'mcq', prompt: 'Quelle bataille met fin au sultanat de Delhi en 1526 ?', options: ['Panipat', 'Talikota', 'Plassey', 'Tarain'], answer: 0 },
    { id: 'hindoustani', carte: 'hindoustani', type: 'mcq', prompt: 'De quelle langue l’hindi et l’ourdou descendent-ils ?', options: ['L’hindoustani', 'Le tibétain', 'Le malayalam', 'Le birman'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'panipat'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation du sultanat', 'Règne d’une femme sur Delhi', 'Pillage de Delhi par un conquérant', 'Mort du dernier sultan'] },
  ],

  recap: [
    '1206 : Aibak, ancien esclave militaire, fonde le pouvoir installé ensuite à Delhi',
    'Cinq dynasties gouvernent en persan un pays majoritairement hindou',
    'Razia, Alauddin Khalji face aux Mongols, Muhammad ibn Tughluq',
    'Pillage par Tamerlan (1398), puis fin à Panipat (1526) : place aux Moghols',
  ],
}
