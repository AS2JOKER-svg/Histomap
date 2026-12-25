/** Chapitre rédigé : Empire kouchan (vers 30 – 375). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'yuezhi',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des nomades venus de Chine',
      body:
        "Au IIe siècle av. J.-C., les Yuezhi, des nomades du nord-ouest de la Chine, sont chassés par les Xiongnu. Ils migrent vers l'ouest et s'installent en Bactriane. Vers 30, Kujula Kadphisès, chef de la tribu des Kouchans, unifie les Yuezhi et fonde un empire.",
      highlight: { value: '≈ 30', label: 'fondation de l’empire' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’Empire kouchan vers 100',
      years: [100],
      caption: 'De l’Asie centrale au nord de l’Inde, l’empire contrôle les grandes routes entre la Chine, l’Inde, la Perse et Rome.',
    },
    {
      id: 'kanishka',
      tier: 1,
      type: 'person',
      nom: 'Kanishka',
      role: 'Roi des rois kouchan',
      dates: 'règne vers 127 – 150',
      description:
        "Le plus puissant des rois kouchans règne de l'Asie centrale à la vallée du Gange. Selon la tradition, il réunit un grand concile bouddhiste et fait bâtir près de Peshawar un immense stupa.",
    },
    {
      id: 'carrefour',
      tier: 1,
      type: 'text',
      kicker: 'Commerce',
      title: 'Un carrefour de l’Asie',
      body:
        "Les Kouchans commercent avec Rome par les ports de l'Inde, avec la Chine par la route de la soie et avec la Perse. À Begram, en Afghanistan, un trésor réunit des verres romains, des ivoires indiens et des laques chinoises.",
    },
    {
      id: 'bouddha',
      tier: 1,
      type: 'text',
      kicker: 'Arts',
      title: 'Le visage du Bouddha',
      body:
        "Sous les Kouchans, les sculpteurs du Gandhara et de Mathura sont parmi les premiers à représenter le Bouddha sous forme humaine. Au Gandhara, il a un visage inspiré des statues grecques et un manteau aux plis drapés.",
    },
    {
      id: 'or',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Des pièces d’or',
      body:
        "Les Kouchans frappent une abondante monnaie d'or, au poids des pièces romaines. On y voit des dieux grecs, iraniens et indiens, et même le Bouddha.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Trois siècles et demi d’empire',
      items: [
        { year: 30, label: 'Kujula Kadphisès unifie les Kouchans' },
        { year: 90, label: 'Défaite face au général chinois Ban Chao' },
        { year: 127, label: 'Avènement de Kanishka' },
        { year: 240, label: 'Les Sassanides prennent la Bactriane' },
        { year: 375, label: 'Fin de l’empire' },
      ],
    },
    {
      id: 'religions',
      tier: 1,
      type: 'text',
      kicker: 'Croyances',
      title: 'Tous les dieux à la fois',
      body:
        "Les Kouchans honorent des dieux iraniens, comme le Soleil, des dieux grecs, comme Héraclès, des dieux indiens, comme Shiva, et protègent le bouddhisme. Le bouddhisme se diffuse alors vers l'Asie centrale et la Chine.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Le déclin',
      body:
        "Au IIIe siècle, les Perses sassanides conquièrent la Bactriane et y installent des princes vassaux. Les derniers rois kouchans ne gardent que des principautés dans le nord de l'Inde, qui disparaissent vers 375.",
    },

    // ── Niveau 2 ──
    {
      id: 'rabatak',
      tier: 2,
      type: 'text',
      kicker: 'Découvertes',
      title: 'L’inscription de Rabatak',
      body:
        "En 1993, on découvre en Afghanistan une inscription écrite en bactrien avec des lettres grecques. Elle donne la liste des rois kouchans et a permis de mieux comprendre leur histoire.",
    },
    {
      id: 'ban-chao',
      tier: 2,
      type: 'war',
      nom: 'Guerre kouchane contre Ban Chao',
      annee: 90,
      adversaires: ['Chine des Han (Ban Chao)'],
      allies: ['Empire kouchan'],
      vainqueur: 'Chine des Han',
      consequences: "Selon les annales chinoises, l'armée kouchane, affamée dans le bassin du Tarim, doit se retirer devant le général Ban Chao.",
    },
    {
      id: 'ashvaghosha',
      tier: 2,
      type: 'person',
      nom: 'Ashvaghosha',
      role: 'Poète bouddhiste',
      dates: 'Ier – IIe siècles',
      description: "Selon la tradition, ce poète vit à la cour de Kanishka. Il écrit en sanskrit une vie du Bouddha en vers, l'un des chefs-d'œuvre de la poésie indienne.",
    },
    {
      id: 'tenue',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Des rois en bottes',
      body:
        "Même sur les statues trouvées en Inde, les rois kouchans sont représentés en manteau de nomade, pantalons et lourdes bottes, souvenir de leurs origines dans les steppes.",
    },
    {
      id: 'chine',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le bouddhisme vers la Chine',
      body:
        "Des moines venus de l'empire kouchan sont parmi les premiers à traduire des textes bouddhistes en chinois, au IIe siècle. Le bouddhisme deviendra l'une des grandes religions de l'Asie de l'Est.",
    },
  ],

  quiz: [
    { id: 'origine', carte: 'yuezhi', type: 'mcq', prompt: 'De quel peuple nomade les Kouchans font-ils partie ?', options: ['Les Yuezhi', 'Les Xianbei', 'Les Alains', 'Les Avars'], answer: 0 },
    { id: 'chasses', carte: 'yuezhi', type: 'mcq', prompt: 'Pourquoi les ancêtres des Kouchans quittent-ils le nord-ouest de la Chine ?', options: ['Les Xiongnu les chassent', 'Une épidémie les frappe', 'Le roi de Perse les appelle', 'Un séisme détruit leurs camps'], answer: 0 },
    { id: 'fondateur', carte: 'yuezhi', type: 'mcq', prompt: 'Qui fonde l’Empire kouchan vers 30 ?', options: ['Kujula Kadphisès', 'Chandragupta Maurya', 'Séleucos Ier', 'Kanishka'], answer: 0 },
    { id: 'kanishka', carte: 'kanishka', type: 'mcq', prompt: 'Selon la tradition, quel roi kouchan réunit un grand concile bouddhiste ?', options: ['Kanishka', 'Ménandre', 'Samudragupta', 'Darius'], answer: 0 },
    { id: 'region', carte: 'carte', type: 'mcq', prompt: 'Vers 100, où s’étend l’Empire kouchan ?', options: ['De l’Asie centrale au nord de l’Inde', 'De la Mongolie jusqu’à la mer du Japon', 'De l’Anatolie au nord de l’Égypte', 'De la mer Noire à la mer Baltique'], answer: 0 },
    { id: 'carrefour', carte: 'carrefour', type: 'tf', prompt: 'L’Empire kouchan reste à l’écart des grandes routes du commerce.', answer: false, explanation: 'Au contraire, c’est un carrefour du commerce en Asie.' },
    { id: 'begram', carte: 'carrefour', type: 'mcq', prompt: 'Que contient le trésor de Begram, en Afghanistan ?', options: ['Des verres romains et des ivoires', 'Des tablettes d’argile et des harpes', 'Des tapis et des selles brodées', 'Des momies et des papyrus'], answer: 0 },
    { id: 'bouddha', carte: 'bouddha', type: 'mcq', prompt: 'Sous les Kouchans, qui est représenté sous forme humaine pour l’une des premières fois ?', options: ['Le Bouddha', 'Confucius', 'Zoroastre', 'Alexandre le Grand'], answer: 0 },
    { id: 'grec', carte: 'bouddha', type: 'mcq', prompt: 'De quelles statues s’inspirent les visages sculptés au Gandhara ?', options: ['Des statues grecques', 'Des statues égyptiennes', 'Des statues babyloniennes', 'Des statues japonaises'], answer: 0 },
    { id: 'or', carte: 'or', type: 'mcq', prompt: 'En quel métal les Kouchans frappent-ils des pièces au poids de celles de Rome ?', options: ['L’or', 'Le fer', 'L’étain', 'Le plomb'], answer: 0 },
    { id: 'langue', carte: 'rabatak', type: 'mcq', prompt: 'L’inscription de Rabatak est en langue bactrienne. Avec quels signes est-elle écrite ?', options: ['Des lettres grecques', 'Des lettres latines', 'Des signes chinois', 'Des hiéroglyphes'], answer: 0 },
    { id: 'ban-chao', carte: 'ban-chao', type: 'mcq', prompt: 'Devant quel général chinois une armée kouchane doit-elle se retirer en 90 ?', options: ['Ban Chao', 'Huo Qubing', 'Sun Tzu', 'Cao Cao'], answer: 0 },
    { id: 'sassanides', carte: 'fin', type: 'mcq', prompt: 'Qui conquiert la Bactriane au IIIe siècle ?', options: ['Les Sassanides', 'Les Byzantins', 'Les Romains', 'Les Arabes'], answer: 0 },
    { id: 'chine', carte: 'chine', type: 'tf', prompt: 'Des moines venus de l’empire kouchan traduisent des textes bouddhistes en chinois.', answer: true },
    { id: 'rabatak', carte: 'rabatak', type: 'mcq', prompt: 'En quelle année a-t-on découvert l’inscription de Rabatak ?', options: ['1993', '1893', '1933', '1963'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre.', items: ['Fondation de l’empire', 'Défaite face à un général chinois', 'Perte de la Bactriane', 'Fin de l’empire'] },
    { id: 'tous-dieux', carte: 'religions', type: 'mcq', prompt: 'Quels dieux les Kouchans honorent-ils ?', options: ['Des dieux iraniens, grecs et indiens', 'Des dieux chinois, coréens et japonais', 'Des dieux celtes et germaniques', 'Un dieu unique venu d’Arabie'], answer: 0 },
  ],

  recap: [
    'Des nomades yuezhi chassés de Chine fondent l’empire vers 30',
    'Kanishka règne de l’Asie centrale au Gange et protège le bouddhisme',
    'Un carrefour entre Rome, la Perse, l’Inde et la Chine',
    'L’art du Gandhara donne au Bouddha un visage humain',
  ],
}
