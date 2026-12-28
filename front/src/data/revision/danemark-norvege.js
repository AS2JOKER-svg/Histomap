/** Chapitre rédigé : Danemark-Norvège (1523 – 1814). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'union',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Deux royaumes, un roi',
      body:
        "En 1523, la Suède quitte l'union de Kalmar, qui réunissait les trois royaumes scandinaves. Le Danemark et la Norvège restent unis sous le même roi, qui gouverne depuis Copenhague.",
      highlight: { value: '1523', label: 'naissance du Danemark-Norvège' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le Danemark-Norvège',
      years: [1600, 1800],
      caption: 'Compare : le royaume perd au XVIIe siècle ses provinces du sud de la Suède actuelle.',
    },
    {
      id: 'reforme',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'La Réforme',
      body:
        "En 1536, le roi Christian III impose la Réforme luthérienne. Les biens de l'Église sont confisqués, et le roi devient le chef de l'Église. La Norvège est gouvernée depuis Copenhague.",
    },
    {
      id: 'christian',
      tier: 1,
      type: 'person',
      nom: 'Christian IV',
      role: 'Roi de Danemark et de Norvège',
      dates: 'règne 1588 – 1648',
      description:
        "Grand bâtisseur, il fonde des villes comme Christiania (Oslo) et fait construire à Copenhague le château de Rosenborg et la Tour ronde. Mais il perd plusieurs guerres.",
    },
    {
      id: 'sund',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Le péage du Sund',
      body:
        "Le royaume contrôle le détroit du Sund, à l'entrée de la mer Baltique. Tous les navires qui le traversent doivent payer un péage, qui enrichit le roi.",
    },
    {
      id: 'roskilde',
      tier: 1,
      type: 'war',
      nom: 'Guerre dano-suédoise (1657-1658)',
      annee: 1657,
      adversaires: ['Empire suédois (Charles X Gustave)'],
      allies: ['Danemark-Norvège'],
      vainqueur: 'Suède',
      consequences:
        "L'armée suédoise traverse à pied les détroits gelés et menace Copenhague. Par le traité de Roskilde (1658), le Danemark cède à la Suède ses provinces du sud, comme la Scanie.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le Danemark-Norvège en dates',
      items: [
        { year: 1523, label: 'Fin de l’union de Kalmar' },
        { year: 1536, label: 'Réforme luthérienne' },
        { year: 1658, label: 'Traité de Roskilde' },
        { year: 1660, label: 'Monarchie absolue' },
        { year: 1814, label: 'Traité de Kiel' },
      ],
    },
    {
      id: 'colonies',
      tier: 1,
      type: 'text',
      kicker: 'Empire',
      title: 'Des colonies lointaines',
      body:
        "Le royaume possède des colonies aux Antilles, en Inde et en Afrique, et participe à la traite. En 1792, il est le premier pays à décider l'interdiction de la traite transatlantique, effective en 1803.",
    },
    {
      id: 'kiel',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Le traité de Kiel',
      body:
        "Allié de Napoléon, le Danemark est vaincu. Par le traité de Kiel (1814), il cède la Norvège à la Suède, mais garde l'Islande, les îles Féroé et le Groenland.",
    },

    // ── Niveau 2 ──
    {
      id: 'tycho',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Tycho Brahe',
      body:
        "Dans son observatoire de l'île de Ven, l'astronome Tycho Brahe mesure la position des astres avec une précision inégalée. Ses mesures permettront à Kepler de découvrir les lois du mouvement des planètes.",
    },
    {
      id: 'romer',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'La vitesse de la lumière',
      body:
        "En 1676, l'astronome danois Ole Rømer démontre pour la première fois que la lumière a une vitesse finie.",
    },
    {
      id: 'absolue',
      tier: 2,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'La monarchie absolue',
      body:
        "En 1660, le roi Frédéric III devient monarque absolu et héréditaire. Il gouverne seul, sans les nobles, avec des fonctionnaires.",
    },
    {
      id: 'copenhague',
      tier: 2,
      type: 'text',
      kicker: 'Guerres',
      title: 'Copenhague bombardée',
      body:
        "En 1807, pour empêcher Napoléon de s'emparer de la flotte danoise, les Britanniques bombardent Copenhague et emmènent les navires. Le Danemark s'allie alors à la France.",
    },
    {
      id: '17mai',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le 17 mai',
      body:
        "Le 17 mai 1814, juste après le traité de Kiel, les Norvégiens adoptent leur propre constitution. C'est aujourd'hui leur fête nationale.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'union', type: 'mcq', prompt: 'Comment le Danemark et la Norvège sont-ils liés de 1523 à 1814 ?', options: ['Ils ont le même roi', 'Ils sont ennemis', 'Ils obéissent au tsar', 'Ils forment une république'], answer: 0 },
    { id: 'capitale', carte: 'union', type: 'mcq', prompt: 'Quelle est la capitale du Danemark-Norvège ?', options: ['Copenhague', 'Christiania', 'Stockholm', 'Bergen'], answer: 0 },
    { id: 'kalmar', carte: 'union', type: 'mcq', prompt: 'Quel royaume quitte l’union de Kalmar en 1523 ?', options: ['La Suède', 'La Norvège', 'Le Danemark', 'L’Islande'], answer: 0 },
    { id: 'religion', carte: 'reforme', type: 'mcq', prompt: 'Quelle forme de protestantisme le roi impose-t-il en 1536 ?', options: ['Le luthéranisme', 'Le calvinisme', 'L’anglicanisme', 'L’anabaptisme'], answer: 0 },
    { id: 'christian', carte: 'christian', type: 'mcq', prompt: 'Quel roi bâtisseur fonde Christiania (Oslo) ?', options: ['Christian IV', 'Christian III', 'Christian II', 'Frédéric III'], answer: 0 },
    { id: 'sund', carte: 'sund', type: 'mcq', prompt: 'Que doivent payer les navires qui passent le détroit du Sund ?', options: ['Un péage', 'Une dîme', 'Une amende', 'Une rançon'], answer: 0 },
    { id: 'rival', carte: 'roskilde', type: 'mcq', prompt: 'Quel pays bat le Danemark-Norvège en 1658 ?', options: ['La Suède', 'La Russie', 'La Pologne', 'La Saxe'], answer: 0 },
    { id: 'glace', carte: 'roskilde', type: 'tf', prompt: 'En 1658, une armée ennemie traverse à pied les détroits gelés du Danemark.', answer: true },
    { id: 'roskilde', carte: 'roskilde', type: 'mcq', prompt: 'Quelle province le Danemark perd-il au traité de Roskilde en 1658 ?', options: ['La Scanie', 'Le Jutland', 'L’île de Fionie', 'Le Holstein'], answer: 0 },
    { id: 'absolue', carte: 'absolue', type: 'mcq', prompt: 'Quel régime s’installe au Danemark en 1660 ?', options: ['Une monarchie absolue', 'Une monarchie élective', 'Une monarchie parlementaire', 'Une république'], answer: 0 },
    { id: 'tycho', carte: 'tycho', type: 'mcq', prompt: 'Quel astronome observe le ciel depuis l’île de Ven ?', options: ['Tycho Brahe', 'Johannes Kepler', 'Nicolas Copernic', 'Galilée'], answer: 0 },
    { id: 'romer', carte: 'romer', type: 'mcq', prompt: 'Que démontre Ole Rømer en 1676 ?', options: ['Que la lumière a une vitesse finie', 'Que la Terre tourne sur elle-même', 'Que la Lune provoque les marées', 'Que les planètes tournent autour du Soleil'], answer: 0 },
    { id: 'traite', carte: 'colonies', type: 'tf', prompt: 'Le Danemark est le dernier pays d’Europe à interdire la traite transatlantique.', answer: false, explanation: 'Dès 1792, il est le premier pays à décider cette interdiction, qui s’applique en 1803.' },
    { id: 'kiel', carte: 'kiel', type: 'mcq', prompt: 'Par quel traité le Danemark cède-t-il la Norvège en 1814 ?', options: ['Le traité de Kiel', 'Le traité de Vienne', 'Le traité de Paris', 'Le traité de Tilsit'], answer: 0 },
    { id: 'cause-perte-norvege', carte: 'kiel', type: 'mcq', prompt: 'Pourquoi le Danemark perd-il la Norvège en 1814 ?', options: ['Il s’est allié à Napoléon', 'Il a perdu ses colonies', 'Il a attaqué la Prusse', 'Il est ruiné par une épidémie'], answer: 0 },
    { id: 'garde', carte: 'kiel', type: 'mcq', prompt: 'Quelle grande île le Danemark garde-t-il après 1814 ?', options: ['Le Groenland', 'Terre-Neuve', 'L’île de Gotland', 'L’Irlande'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'kiel'], type: 'order', prompt: "Remets dans l'ordre.", items: ['Fin de l’union de Kalmar', 'Le roi impose la Réforme', 'Traité de Roskilde', 'Perte de la Norvège'] },
  ],

  recap: [
    '1523 : le Danemark et la Norvège restent unis sous un roi à Copenhague',
    'Réforme luthérienne (1536) ; Christian IV, le roi bâtisseur',
    'Rivalité avec la Suède : perte de la Scanie (1658) ; monarchie absolue (1660)',
    'Colonies, interdiction de la traite (1792) ; traité de Kiel et perte de la Norvège (1814)',
  ],
}
