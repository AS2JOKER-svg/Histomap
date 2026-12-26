/** Chapitre rédigé : Émirat samanide (819 – 999). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'origines',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des gouverneurs du calife',
      body:
        "En 819, le calife abbasside de Bagdad confie le gouvernement de villes d'Asie centrale, comme Samarcande, aux petits-fils de Saman, un noble persan converti à l'islam. Leurs descendants deviennent les maîtres de la région.",
      highlight: { value: '819', label: 'les Samanides gouverneurs' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’émirat samanide vers 900',
      years: [900],
      caption: 'De la mer d’Aral à l’Afghanistan, les Samanides gouvernent l’Asie centrale et l’est de l’Iran.',
    },
    {
      id: 'ismail',
      tier: 1,
      type: 'person',
      nom: 'Ismaïl Samani',
      role: 'Émir samanide',
      dates: 'règne 892 – 907',
      description:
        "Il fait de Boukhara sa capitale et bat en 900 la dynastie rivale des Saffarides. Il gouverne au nom du calife, mais en toute indépendance. Au Tadjikistan, il est aujourd'hui un héros national.",
    },
    {
      id: 'boukhara',
      tier: 1,
      type: 'text',
      kicker: 'Savoirs',
      title: 'Boukhara, ville des savants',
      body:
        "Boukhara devient l'une des capitales de la culture du monde musulman. Ses bibliothèques sont célèbres : le jeune Avicenne, futur grand médecin et philosophe, étudie dans celle de l'émir Nuh II, qu'il a soigné.",
    },
    {
      id: 'persan',
      tier: 1,
      type: 'text',
      kicker: 'Langue',
      title: 'La renaissance du persan',
      body:
        "Depuis la conquête arabe, l'arabe domine l'écrit. À la cour samanide, la poésie renaît en persan, écrit désormais en alphabet arabe. Le poète Roudaki est considéré comme le père de la poésie persane classique.",
    },
    {
      id: 'shahnameh',
      tier: 1,
      type: 'text',
      kicker: 'Arts',
      title: 'Le Livre des rois',
      body:
        "Vers 977, le poète Ferdowsi commence le Shahnameh, le « Livre des rois » : 50 000 vers qui racontent l'histoire de l'Iran, des rois légendaires à la conquête arabe. C'est l'épopée nationale iranienne.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Samanides en dates',
      items: [
        { year: 819, label: 'Gouverneurs au nom du calife' },
        { year: 892, label: 'Ismaïl Ier, capitale Boukhara' },
        { year: 900, label: 'Victoire sur les Saffarides' },
        { year: 977, label: 'Ferdowsi commence le Shahnameh' },
        { year: 999, label: 'Chute de Boukhara' },
      ],
    },
    {
      id: 'argent',
      tier: 1,
      type: 'text',
      kicker: 'Commerce',
      title: 'Des pièces jusqu’en Scandinavie',
      body:
        "Les Samanides commercent avec les peuples des steppes, de la Volga et de l'Europe du Nord. Des milliers de leurs pièces d'argent, les dirhams, ont été retrouvées en Russie et en Scandinavie, dans des trésors vikings.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Remplacés par des Turcs',
      body:
        "L'armée samanide repose sur des soldats d'origine turque, qui prennent peu à peu le pouvoir. En 999, les Karakhanides, des Turcs musulmans venus de l'est, prennent Boukhara ; les Ghaznévides, d'anciens soldats des Samanides, prennent le reste.",
    },

    // ── Niveau 2 ──
    {
      id: 'mausolee',
      tier: 2,
      type: 'text',
      kicker: 'Architecture',
      title: 'Le mausolée des Samanides',
      body:
        "À Boukhara, l'émir Ismaïl repose dans un petit mausolée de brique dont les murs forment un décor en relief, comme une vannerie. Enfoui sous la terre pendant des siècles, il a été dégagé dans les années 1930.",
    },
    {
      id: 'papier',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Le papier de Samarcande',
      body:
        "Samarcande fabrique du papier, une technique venue de Chine. Le papier, moins cher que le parchemin, se diffuse dans tout le monde musulman et favorise la multiplication des livres.",
    },
    {
      id: 'roudaki',
      tier: 2,
      type: 'person',
      nom: 'Roudaki',
      role: 'Poète',
      dates: 'vers 858 – vers 941',
      description: "Poète de la cour de l'émir Nasr II, il chante l'amour, le vin et la sagesse. Il est considéré comme le père de la poésie persane classique.",
    },
    {
      id: 'islam-turcs',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'La conversion des Turcs',
      body:
        "Musulmans sunnites, les Samanides soutiennent la diffusion de l'islam chez les peuples turcs des steppes, au nord de leur territoire. Au Xe siècle, beaucoup de ces peuples deviennent musulmans.",
    },
    {
      id: 'somoni',
      tier: 2,
      type: 'keyfigure',
      kicker: 'Héritage',
      value: 'Somoni',
      label: 'la monnaie du Tadjikistan, nommée d’après Ismaïl Samani',
      caption: "Pour les Tadjiks, qui parlent une langue persane, les Samanides sont les fondateurs de leur nation.",
    },
  ],

  quiz: [
    { id: 'region', carte: 'carte', type: 'mcq', prompt: 'Où se trouve l’émirat samanide ?', options: ['En Asie centrale', 'En Asie Mineure', 'En Arabie', 'En Inde du Sud'], answer: 0 },
    { id: 'capitale', carte: 'ismail', type: 'mcq', prompt: 'Quelle est la capitale des Samanides ?', options: ['Boukhara', 'Ispahan', 'Bagdad', 'Damas'], answer: 0 },
    { id: 'calife', carte: 'origines', type: 'mcq', prompt: 'Au nom de quel souverain les Samanides gouvernent-ils ?', options: ['Le calife abbasside', 'Le calife omeyyade', 'L’empereur byzantin', 'Le sultan seldjoukide'], answer: 0 },
    { id: 'origine', carte: 'origines', type: 'mcq', prompt: 'Quelle est l’origine de la famille samanide ?', options: ['Persane', 'Mongole', 'Grecque', 'Arabe'], answer: 0 },
    { id: 'ismail', carte: 'ismail', type: 'mcq', prompt: 'Quel émir samanide choisit une nouvelle capitale en 892 ?', options: ['Ismaïl', 'Nuh II', 'Nasr II', 'Saman'], answer: 0 },
    { id: 'langue', carte: 'persan', type: 'mcq', prompt: 'Dans quelle langue la poésie renaît-elle à la cour samanide ?', options: ['Le persan', 'Le sanskrit', 'L’araméen', 'L’arménien'], answer: 0 },
    { id: 'roudaki', carte: 'persan', type: 'mcq', prompt: 'Quel grand poète vit à la cour samanide ?', options: ['Roudaki', 'Omar Khayyam', 'Hafez', 'Saadi'], answer: 0 },
    { id: 'ferdowsi', carte: 'shahnameh', type: 'mcq', prompt: 'Qui écrit le Shahnameh, le « Livre des rois » ?', options: ['Ferdowsi', 'Avicenne', 'Saadi', 'Omar Khayyam'], answer: 0 },
    { id: 'avicenne', carte: 'boukhara', type: 'mcq', prompt: 'Quel grand savant étudie dans la bibliothèque de l’émir Nuh II ?', options: ['Avicenne', 'Averroès', 'Maïmonide', 'Al-Kindi'], answer: 0 },
    { id: 'papier', carte: 'papier', type: 'mcq', prompt: 'Quelle invention venue de Chine fabrique-t-on à Samarcande ?', options: ['Le papier', 'La porcelaine', 'La boussole', 'La poudre à canon'], answer: 0 },
    { id: 'dirhams', carte: 'argent', type: 'tf', prompt: 'Des pièces samanides ont été retrouvées dans des trésors vikings en Scandinavie.', answer: true },
    { id: 'religion', carte: 'islam-turcs', type: 'mcq', prompt: 'Quelle est la religion des Samanides ?', options: ['L’islam sunnite', 'Le zoroastrisme', 'Le christianisme', 'Le bouddhisme'], answer: 0 },
    { id: 'fin', carte: 'fin', type: 'mcq', prompt: 'Qui prend la capitale des Samanides en 999 ?', options: ['Les Karakhanides', 'Les Fatimides', 'Les Saffarides', 'Les Omeyyades'], answer: 0 },
    { id: 'pourquoi-chute', carte: 'fin', type: 'mcq', prompt: 'Pourquoi les Samanides perdent-ils peu à peu le pouvoir ?', options: ['Leurs soldats turcs s’en emparent', 'Une crue détruit leur capitale', 'Les Byzantins brûlent leurs villes', 'Une famine vide leurs villes'], answer: 0, explanation: 'Leur armée repose sur eux.' },
    { id: 'somoni', carte: 'somoni', type: 'mcq', prompt: 'Quel pays a donné à sa monnaie le nom d’un émir samanide ?', options: ['Le Tadjikistan', 'L’Azerbaïdjan', 'La Turquie', 'L’Afghanistan'], answer: 0 },
    { id: 'mausolee', carte: 'mausolee', type: 'tf', prompt: 'Le mausolée des Samanides est construit en marbre blanc.', answer: false, explanation: 'Il est en brique, avec un décor de briques en relief.' },
    { id: 'ordre', carte: ['origines', 'chronologie'], type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire des Samanides.', items: ['Les petits-fils de Saman nommés gouverneurs', 'Victoire sur les Saffarides', 'Début de l’écriture du Shahnameh', 'Chute de la capitale'] },
  ],

  recap: [
    '819 : une famille persane gouverne l’Asie centrale au nom du calife',
    'Ismaïl Samani fait de Boukhara une capitale de la culture',
    'Renaissance de la poésie en persan : Roudaki, Ferdowsi',
    '999 : les Turcs karakhanides et ghaznévides se partagent l’émirat',
  ],
}
