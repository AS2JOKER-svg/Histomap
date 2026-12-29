/** Chapitre rédigé : Kenya (1895 – 2020). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'protectorat',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Un protectorat britannique',
      body:
        "En 1895, le Royaume-Uni fait de la région un protectorat. Un chemin de fer est construit de Mombasa, sur la côte, jusqu'au lac Victoria ; Nairobi, l'actuelle capitale, naît en 1899 comme étape de cette ligne.",
      highlight: { value: '1895', label: 'protectorat britannique' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'Le Kenya',
      years: [1914, 1960],
      caption: 'Compare : l’Afrique-Orientale britannique de 1914 devient la colonie, puis l’État du Kenya.',
    },
    {
      id: 'colons',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Les terres des colons',
      body:
        "Des colons européens s'installent sur les terres fertiles des hauts plateaux. De nombreux Kikuyus et Maasaï en sont écartés ; beaucoup deviennent ouvriers agricoles chez les colons.",
    },
    {
      id: 'mau-mau',
      tier: 1,
      type: 'war',
      nom: 'Révolte des Mau Mau',
      annee: 1952,
      adversaires: ['Royaume-Uni (autorités coloniales et Kényans loyalistes)'],
      allies: ['Rebelles Mau Mau'],
      vainqueur: 'Royaume-Uni sur le plan militaire',
      consequences:
        "La révolte est écrasée : plus de 10 000 rebelles sont tués et des dizaines de milliers de Kényans détenus dans des camps, où sont pratiquées des tortures. Les rebelles tuent environ 2 000 civils, surtout africains.",
    },
    {
      id: 'kenyatta',
      tier: 1,
      type: 'person',
      nom: 'Jomo Kenyatta',
      role: 'Premier président',
      dates: 'vers 1897 – 1978',
      description:
        "Emprisonné par les Britanniques pendant la révolte des Mau Mau, il devient le premier dirigeant du Kenya indépendant et gouverne jusqu'à sa mort.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Le Kenya en dates',
      items: [
        { year: 1895, label: 'Protectorat britannique' },
        { year: 1899, label: 'Fondation de Nairobi' },
        { year: 1952, label: 'Révolte des Mau Mau' },
        { year: 1963, label: 'Indépendance' },
        { year: 2010, label: 'Nouvelle Constitution' },
      ],
    },
    {
      id: 'independance',
      tier: 1,
      type: 'text',
      kicker: 'Indépendance',
      title: 'L’indépendance',
      body:
        "Le Kenya devient indépendant le 12 décembre 1963. Après Jomo Kenyatta, Daniel arap Moi inscrit le parti unique dans la loi, de 1982 à 1991.",
    },
    {
      id: 'crise',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'La crise de 2007',
      body:
        "Après une élection présidentielle contestée fin 2007, des violences font plus de 1 100 morts. Une nouvelle Constitution est adoptée par référendum en 2010.",
    },
    {
      id: 'economie',
      tier: 1,
      type: 'text',
      kicker: 'Économie',
      title: 'Thé, safaris et téléphones',
      body:
        "Le Kenya exporte du thé, du café et des fleurs. Les touristes viennent voir les animaux des parcs nationaux, et le pays est pionnier du paiement par téléphone portable (M-Pesa, 2007).",
    },

    // ── Niveau 2 ──
    {
      id: 'maathai',
      tier: 2,
      type: 'person',
      nom: 'Wangari Maathai',
      role: 'Militante écologiste',
      dates: '1940 – 2011',
      description: "Son Mouvement de la ceinture verte fait planter des dizaines de millions d'arbres. En 2004, elle est la première Africaine à recevoir le prix Nobel de la paix.",
    },
    {
      id: 'turkana',
      tier: 2,
      type: 'text',
      kicker: 'Sciences',
      title: 'Le garçon de Turkana',
      body:
        "En 1984, près du lac Turkana, des chercheurs découvrent le squelette presque complet d'un jeune garçon, un humain fossile vieux d'environ 1,5 million d'années.",
    },
    {
      id: 'coureurs',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Les coureurs des hauts plateaux',
      body:
        "Depuis les années 1960, les coureurs kényans des hauts plateaux brillent dans les courses de fond et le marathon.",
    },
    {
      id: 'excuses',
      tier: 2,
      type: 'text',
      kicker: 'Mémoire',
      title: 'La reconnaissance de 2013',
      body:
        "En 2013, le gouvernement britannique reconnaît les mauvais traitements infligés aux détenus pendant la révolte des Mau Mau et indemnise plus de 5 000 victimes.",
    },
    {
      id: 'safari',
      tier: 2,
      type: 'text',
      kicker: 'Mots',
      title: 'Safari',
      body:
        "Le mot « safari » vient du swahili, langue officielle du Kenya avec l'anglais : il signifie simplement « voyage ».",
    },
  ],

  quiz: [
    { id: 'capitale', carte: 'protectorat', type: 'mcq', prompt: 'Quelle est la capitale du Kenya ?', options: ['Nairobi', 'Mombasa', 'Dar es Salaam', 'Kampala'], answer: 0 },
    { id: 'colonisateur', carte: 'protectorat', type: 'mcq', prompt: 'Quel pays fait du Kenya un protectorat en 1895 ?', options: ['Le Royaume-Uni', 'L’Allemagne', 'Le Portugal', 'L’Italie'], answer: 0 },
    { id: 'nairobi', carte: 'protectorat', type: 'mcq', prompt: 'Pourquoi la future capitale du Kenya est-elle fondée en 1899 ?', options: ['Pour servir d’étape à un chemin de fer', 'Pour abriter un port sur le lac Victoria', 'Pour exploiter une mine d’or voisine', 'Pour remplacer une capitale détruite'], answer: 0 },
    { id: 'plateaux', carte: 'colons', type: 'mcq', prompt: 'Où s’installent les colons européens ?', options: ['Sur les hauts plateaux', 'Sur les îles de la côte', 'Dans le désert du nord', 'Au bord du lac Turkana'], answer: 0 },
    { id: 'mau-mau', carte: 'chronologie', type: 'mcq', prompt: 'Comment s’appelle la révolte qui commence au Kenya en 1952 ?', options: ['La révolte des Mau Mau', 'La révolte des Maji-Maji', 'La révolte des Hereros', 'La rébellion Simba'], answer: 0 },
    { id: 'camps', carte: 'mau-mau', type: 'tf', prompt: 'Pendant la révolte de 1952, des dizaines de milliers de Kényans sont détenus dans des camps, où sont pratiquées des tortures.', answer: true },
    { id: 'independance', carte: 'independance', type: 'mcq', prompt: 'En quelle année le Kenya devient-il indépendant ?', options: ['1963', '1957', '1960', '1968'], answer: 0 },
    { id: 'kenyatta', carte: 'kenyatta', type: 'mcq', prompt: 'Qui est le premier dirigeant du Kenya indépendant ?', options: ['Jomo Kenyatta', 'Daniel arap Moi', 'Julius Nyerere', 'Tom Mboya'], answer: 0 },
    { id: 'parti', carte: 'independance', type: 'mcq', prompt: 'Quel président inscrit le parti unique dans la loi en 1982 ?', options: ['Daniel arap Moi', 'Julius Nyerere', 'Jomo Kenyatta', 'Mwai Kibaki'], answer: 0 },
    { id: 'langues', carte: 'safari', type: 'mcq', prompt: 'Quelles sont les langues officielles du Kenya ?', options: ['Le swahili et l’anglais', 'Le swahili et le français', 'L’anglais et le portugais', 'Le kikuyu et l’anglais'], answer: 0 },
    { id: 'constitution', carte: 'crise', type: 'mcq', prompt: 'En quelle année une nouvelle Constitution est-elle adoptée par référendum ?', options: ['2010', '1991', '1997', '2003'], answer: 0 },
    { id: 'maathai', carte: 'maathai', type: 'mcq', prompt: 'Pour quelle action Wangari Maathai est-elle célèbre ?', options: ['Elle fait planter des millions d’arbres', 'Elle fait interdire la chasse aux éléphants', 'Elle dirige les fouilles du lac Turkana', 'Elle crée les parcs nationaux du pays'], answer: 0 },
    { id: 'turkana', carte: 'turkana', type: 'mcq', prompt: 'Que découvrent des chercheurs près du lac Turkana en 1984 ?', options: ['Le squelette d’un garçon fossile', 'Le squelette d’un dinosaure géant', 'La tombe d’un ancien roi de Nubie', 'Les ruines d’une cité swahilie'], answer: 0, explanation: 'Ce squelette presque complet a environ 1,5 million d’années.' },
    { id: 'mpesa', carte: 'economie', type: 'mcq', prompt: 'À quoi sert M-Pesa, lancé au Kenya en 2007 ?', options: ['À payer par téléphone', 'À suivre des cours à distance', 'À protéger les éléphants', 'À prévoir la météo'], answer: 0 },
    { id: 'safari', carte: 'safari', type: 'mcq', prompt: 'Que signifie le mot swahili « safari » ?', options: ['Voyage', 'Savane', 'Troupeau', 'Lion'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'independance', 'economie'], type: 'order', prompt: 'Remets dans l’ordre.', items: ['Début du protectorat', 'Indépendance du Kenya', 'Le parti unique est inscrit dans la loi', 'Lancement de M-Pesa', 'Constitution adoptée par référendum'] },
  ],

  recap: [
    '1895 : protectorat britannique ; chemin de fer et fondation de Nairobi',
    'Les colons prennent les hauts plateaux ; révolte des Mau Mau (1952-1960)',
    '1963 : indépendance ; Jomo Kenyatta, puis Daniel arap Moi',
    'Crise de 2007, Constitution de 2010, Wangari Maathai',
  ],
}
