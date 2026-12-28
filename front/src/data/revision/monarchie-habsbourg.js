/** Chapitre rédigé : Monarchie des Habsbourg (1526 – 1804). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'mohacs',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'L’héritage de Mohács',
      body:
        "En 1526, le roi Louis II de Hongrie et de Bohême meurt à la bataille de Mohács contre les Ottomans. Son beau-frère, le Habsbourg Ferdinand Ier, devient roi de Bohême et d'une partie de la Hongrie.",
      highlight: { value: '1526', label: 'naissance de la monarchie danubienne' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Les terres des Habsbourg',
      years: [1650, 1783],
      caption: 'Compare : après avoir repris la Hongrie aux Ottomans, les Habsbourg dominent une grande partie de l’Europe centrale.',
    },
    {
      id: 'mariages',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: '« Heureuse Autriche, marie-toi »',
      body:
        "Les Habsbourg agrandissent leur domaine surtout par des mariages. Leur monarchie réunit des pays très différents (Autriche, Bohême, Hongrie…) qui gardent leurs lois, sous un même souverain installé à Vienne.",
    },
    {
      id: 'vienne1529',
      tier: 1,
      type: 'war',
      nom: 'Siège de Vienne (1529)',
      annee: 1529,
      adversaires: ['Empire ottoman (Soliman le Magnifique)'],
      allies: ['Monarchie des Habsbourg'],
      vainqueur: 'Habsbourg (les Ottomans se retirent)',
      consequences:
        "Freinée par les pluies et l'hiver qui approche, l'armée ottomane lève le siège : l'avance ottomane en Europe s'arrête aux portes de Vienne.",
    },
    {
      id: 'trente',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'La guerre de Trente Ans',
      body:
        "Les Habsbourg défendent l'Église catholique. En 1618, à Prague, des nobles protestants jettent par la fenêtre des représentants de l'empereur : c'est le début de la guerre de Trente Ans, qui ravage l'Allemagne jusqu'en 1648.",
    },
    {
      id: 'vienne1683',
      tier: 1,
      type: 'war',
      nom: 'Bataille de Vienne',
      annee: 1683,
      adversaires: ['Empire ottoman (Kara Mustafa)'],
      allies: ['Monarchie des Habsbourg', 'Pologne (Jean III Sobieski)', 'Princes allemands'],
      vainqueur: 'Coalition chrétienne',
      consequences:
        "La charge de la cavalerie polonaise brise le second siège de Vienne. Au traité de Karlowitz (1699), les Ottomans cèdent presque toute la Hongrie aux Habsbourg.",
    },
    {
      id: 'marie-therese',
      tier: 1,
      type: 'person',
      nom: 'Marie-Thérèse',
      role: 'Souveraine des Habsbourg',
      dates: 'règne 1740 – 1780',
      description:
        "Dès son avènement, la Prusse lui prend la Silésie, mais elle sauve le reste de son héritage. Elle réforme l'armée, les impôts et rend l'école obligatoire en 1774.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Habsbourg en dates',
      items: [
        { year: 1526, label: 'Ferdinand Ier roi de Bohême et de Hongrie' },
        { year: 1529, label: 'Premier siège de Vienne' },
        { year: 1618, label: 'Défenestration de Prague' },
        { year: 1683, label: 'Bataille de Vienne' },
        { year: 1740, label: 'Avènement de Marie-Thérèse' },
        { year: 1804, label: 'Empire d’Autriche' },
      ],
    },
    {
      id: 'joseph',
      tier: 1,
      type: 'text',
      kicker: 'Réformes',
      title: 'Joseph II, le réformateur',
      body:
        "Fils de Marie-Thérèse et frère de la reine de France Marie-Antoinette, Joseph II accorde en 1781 la liberté de culte aux protestants et aux orthodoxes et abolit le servage personnel. Ses réformes, imposées trop vite, provoquent des révoltes.",
    },

    // ── Niveau 2 ──
    {
      id: 'partage',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Deux branches',
      body:
        "En 1556, l'empereur Charles Quint abdique : l'Espagne revient à son fils Philippe II, les terres autrichiennes à son frère Ferdinand. Il y a désormais des Habsbourg d'Espagne et des Habsbourg d'Autriche.",
    },
    {
      id: 'prague',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'La cour de Rodolphe II',
      body:
        "L'empereur Rodolphe II installe sa cour à Prague, où il accueille des artistes et des savants, comme les astronomes Tycho Brahe et Johannes Kepler.",
    },
    {
      id: 'eugene',
      tier: 2,
      type: 'person',
      nom: 'Eugène de Savoie',
      role: 'Général',
      dates: '1663 – 1736',
      description: "Le plus grand général des Habsbourg écrase les Ottomans à Zenta en 1697, puis combat la France de Louis XIV.",
    },
    {
      id: 'musique',
      tier: 2,
      type: 'text',
      kicker: 'Arts',
      title: 'Vienne, capitale de la musique',
      body:
        "À la fin du XVIIIe siècle, Haydn, Mozart puis Beethoven travaillent à Vienne, qui devient la capitale de la musique classique.",
    },
    {
      id: 'thaler',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Le thaler de Marie-Thérèse',
      body:
        "Cette pièce d'argent à l'effigie de l'impératrice a servi de monnaie pendant près de deux siècles, jusqu'en Éthiopie et en Arabie.",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'mariages', type: 'mcq', prompt: 'Quelle est la capitale de la monarchie des Habsbourg ?', options: ['Vienne', 'Munich', 'Berlin', 'Salzbourg'], answer: 0 },
    { id: 'mohacs', carte: 'mohacs', type: 'mcq', prompt: 'À quelle bataille le roi Louis II de Hongrie meurt-il en 1526 ?', options: ['Mohács', 'Nicopolis', 'Lépante', 'Pavie'], answer: 0 },
    { id: 'mariages', carte: 'mariages', type: 'mcq', prompt: 'Comment les Habsbourg agrandissent-ils surtout leur domaine ?', options: ['Par des mariages', 'Par des croisades', 'Par des colonies', 'Par l’achat de terres'], answer: 0 },
    { id: 'pays', carte: 'mariages', type: 'mcq', prompt: 'Lequel de ces pays fait partie de la monarchie des Habsbourg ?', options: ['La Bohême', 'La Prusse', 'La Suède', 'L’Écosse'], answer: 0 },
    { id: 'ottomans', carte: 'vienne1529', type: 'mcq', prompt: 'Qui assiège Vienne en 1529 et en 1683 ?', options: ['Les Ottomans', 'Les Prussiens', 'Les Suédois', 'Les Russes'], answer: 0 },
    { id: 'cause-retraite', carte: 'vienne1529', type: 'mcq', prompt: 'Qu’est-ce qui pousse les assiégeants à quitter Vienne en 1529 ?', options: ['La pluie et l’hiver qui approche', 'L’arrivée d’une armée française', 'La mort soudaine de leur commandant', 'Le paiement d’une forte rançon'], answer: 0 },
    { id: 'sobieski', carte: 'vienne1683', type: 'mcq', prompt: 'Quel roi mène l’armée qui délivre Vienne en 1683 ?', options: ['Jean III Sobieski, roi de Pologne', 'Louis XIV, roi de France', 'Pierre le Grand, tsar de Russie', 'Gustave II Adolphe, roi de Suède'], answer: 0 },
    { id: 'karlowitz', carte: 'vienne1683', type: 'tf', prompt: 'Au traité de Karlowitz (1699), les Habsbourg perdent presque toute la Hongrie.', answer: false, explanation: 'C’est l’inverse : ce traité leur donne presque toute la Hongrie.' },
    { id: 'religion', carte: 'trente', type: 'mcq', prompt: 'Quelle religion les Habsbourg défendent-ils ?', options: ['Le catholicisme', 'Le protestantisme', 'L’orthodoxie', 'L’islam'], answer: 0 },
    { id: 'defenestration', carte: ['trente', 'chronologie'], type: 'mcq', prompt: 'Quel événement déclenche la guerre de Trente Ans en 1618 ?', options: ['La défenestration de Prague', 'L’assassinat du roi Henri IV', 'Le premier siège de Vienne', 'Le sac de Rome'], answer: 0 },
    { id: 'silesie', carte: 'marie-therese', type: 'mcq', prompt: 'Quelle région la Prusse prend-elle à Marie-Thérèse ?', options: ['La Silésie', 'La Hongrie', 'La Lombardie', 'Le Tyrol'], answer: 0 },
    { id: 'ecole', carte: 'marie-therese', type: 'tf', prompt: 'Marie-Thérèse rend l’école obligatoire en 1774.', answer: true },
    { id: 'antoinette', carte: 'joseph', type: 'mcq', prompt: 'Quelle fille de Marie-Thérèse devient reine de France ?', options: ['Marie-Antoinette', 'Marie-Christine', 'Marie-Caroline', 'Marie-Amélie'], answer: 0 },
    { id: 'joseph', carte: 'joseph', type: 'mcq', prompt: 'Que fait Joseph II en 1781 ?', options: ['Il autorise le culte protestant', 'Il interdit le culte protestant', 'Il rétablit le servage des paysans', 'Il installe sa cour à Prague'], answer: 0 },
    { id: 'kepler', carte: 'prague', type: 'mcq', prompt: 'Quel astronome travaille à la cour de Rodolphe II à Prague ?', options: ['Johannes Kepler', 'Nicolas Copernic', 'Isaac Newton', 'Galilée'], answer: 0 },
    { id: 'mozart', carte: 'musique', type: 'mcq', prompt: 'Quel compositeur travaille à Vienne à la fin du XVIIIe siècle ?', options: ['Mozart', 'Haendel', 'Rameau', 'Bach'], answer: 0 },
    { id: 'ordre', carte: ['trente', 'vienne1683', 'chronologie'], type: 'order', prompt: "Remets dans l'ordre.", items: ['Début de la guerre de Trente Ans', 'Traité de Karlowitz', 'Avènement de Marie-Thérèse', 'Naissance de l’Empire d’Autriche'] },
  ],

  recap: [
    '1526 : après Mohács, les Habsbourg réunissent l’Autriche, la Bohême et une partie de la Hongrie',
    'Vienne, rempart face aux Ottomans (1529, 1683) ; la Hongrie reprise en 1699',
    'Champions de la Contre-Réforme : la guerre de Trente Ans part de Prague (1618)',
    'Marie-Thérèse et Joseph II réforment l’État ; 1804 : Empire d’Autriche',
  ],
}
