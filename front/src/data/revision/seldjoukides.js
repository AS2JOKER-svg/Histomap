/** Chapitre rédigé : Seldjoukides (1037 – 1308). */
export default {
  readingTime: 5,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'origines',
      tier: 1,
      type: 'text',
      kicker: 'Origines',
      title: 'Des Turcs venus des steppes',
      body:
        "Les Seldjoukides sont un clan de Turcs oghouz, des nomades des steppes d'Asie centrale convertis à l'islam. Menés par Tughril Beg, ils prennent les grandes villes du Khorassan en 1037, puis battent les Ghaznévides à Dandanakan (1040) et conquièrent l'Iran.",
      highlight: { value: '1040', label: 'victoire de Dandanakan' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'De l’Iran à l’Anatolie',
      years: [1100, 1279],
      caption: 'Compare : immense vers 1100, l’empire n’est plus, vers 1279, que le sultanat de Roum en Anatolie.',
    },
    {
      id: 'bagdad',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Protecteurs du calife',
      body:
        "En 1055, Tughril entre à Bagdad. Le calife abbasside, chef religieux des musulmans sunnites, garde son titre, mais c'est le sultan seldjoukide qui exerce le pouvoir. Le mot « sultan » signifie « celui qui a le pouvoir ».",
    },
    {
      id: 'manzikert',
      tier: 1,
      type: 'war',
      nom: 'Bataille de Manzikert',
      annee: 1071,
      adversaires: ['Empire byzantin (Romain IV Diogène)'],
      allies: ['Seldjoukides (Alp Arslan)'],
      vainqueur: 'Seldjoukides',
      consequences:
        "Le sultan Alp Arslan capture l'empereur byzantin, puis le libère contre rançon. Des tribus turques s'installent en Anatolie : c'est le début de la future Turquie.",
    },
    {
      id: 'nizam',
      tier: 1,
      type: 'person',
      nom: 'Nizam al-Mulk',
      role: 'Grand vizir',
      dates: '1018 – 1092',
      description:
        "Ce Persan organise l'empire pendant trente ans pour les sultans Alp Arslan et Malik Shah. Il fonde des écoles financées par l'État, les madrasas Nizamiyya. Il est assassiné en 1092.",
    },
    {
      id: 'calendrier',
      tier: 1,
      type: 'text',
      kicker: 'Découvertes',
      title: 'Un calendrier très précis',
      body:
        "En 1079, à Ispahan, la capitale du sultan Malik Shah, une équipe d'astronomes dont fait partie Omar Khayyam met au point le calendrier Jalali. Il est un peu plus exact que notre calendrier grégorien, adopté cinq siècles plus tard. Le calendrier iranien actuel en descend.",
    },
    {
      id: 'roum',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Le sultanat de Roum',
      body:
        "En Anatolie, une branche des Seldjoukides fonde le sultanat de Roum, c'est-à-dire « de Rome », car il occupe des terres prises aux Byzantins, les « Romains ». Sa capitale, Konya, devient un grand centre culturel.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'Les Seldjoukides en dates',
      items: [
        { year: 1040, label: 'Victoire de Dandanakan' },
        { year: 1055, label: 'Tughril à Bagdad' },
        { year: 1071, label: 'Bataille de Manzikert' },
        { year: 1092, label: 'Mort de Malik Shah et de Nizam al-Mulk' },
        { year: 1243, label: 'Défaite de Köse Dağ face aux Mongols' },
      ],
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Un empire qui se défait',
      body:
        "Après 1092, l'empire se divise entre princes rivaux. Le dernier grand sultan meurt en 1194. En Anatolie, le sultanat de Roum devient vassal des Mongols après la bataille de Köse Dağ (1243), puis se décompose en principautés turques, dont naîtra l'Empire ottoman.",
    },

    // ── Niveau 2 ──
    {
      id: 'khayyam',
      tier: 2,
      type: 'person',
      nom: 'Omar Khayyam',
      role: 'Mathématicien, astronome et poète',
      dates: '1048 – 1131',
      description:
        "Savant de Nichapour, il résout des équations du troisième degré et participe à la réforme du calendrier. Ses quatrains, les Rubaïyat, qui parlent du vin et du temps qui passe, deviennent célèbres en Europe au XIXe siècle.",
    },
    {
      id: 'croisade',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Les croisades',
      body:
        "La progression des Turcs en Anatolie inquiète Byzance, qui demande l'aide de l'Occident. En 1095, le pape appelle à la première croisade. En 1097, les croisés battent le sultan de Roum à Dorylée et poursuivent leur route vers Jérusalem.",
    },
    {
      id: 'caravanserails',
      tier: 2,
      type: 'text',
      kicker: 'Quotidien',
      title: 'Les caravansérails',
      body:
        "Le long des routes d'Anatolie, les Seldjoukides bâtissent des caravansérails fortifiés, environ tous les 30 à 40 kilomètres. Les marchands y trouvent un abri, de l'eau et de la nourriture pour eux et leurs bêtes.",
    },
    {
      id: 'rumi',
      tier: 2,
      type: 'text',
      kicker: 'Croyances',
      title: 'Rumi et les derviches tourneurs',
      body:
        "Au XIIIe siècle, le poète mystique Djalal al-Din Rumi s'installe à Konya. Il écrit en persan une œuvre immense sur l'amour de Dieu. Ses disciples fondent l'ordre des derviches tourneurs, qui prient en tournant sur eux-mêmes.",
    },
    {
      id: 'madrasas',
      tier: 2,
      type: 'text',
      kicker: 'Savoirs',
      title: 'Les madrasas Nizamiyya',
      body:
        "Le vizir Nizam al-Mulk fonde dans les grandes villes des écoles supérieures où les étudiants sont logés, nourris et instruits gratuitement. On y forme des juges et des fonctionnaires ; le penseur al-Ghazali enseigne à celle de Bagdad.",
    },
  ],

  quiz: [
    { id: 'peuple', carte: 'origines', type: 'mcq', prompt: 'D’où viennent les Turcs seldjoukides ?', options: ['Des steppes d’Asie centrale', 'Des montagnes du Caucase', 'Des déserts d’Arabie', 'Des vallées de l’Himalaya'], answer: 0 },
    { id: 'tughril', carte: 'bagdad', type: 'mcq', prompt: 'Quel chef seldjoukide entre à Bagdad en 1055 ?', options: ['Tughril Beg', 'Alp Arslan', 'Malik Shah', 'Kılıç Arslan'], answer: 0 },
    { id: 'calife', carte: 'bagdad', type: 'tf', prompt: 'Après leur entrée à Bagdad, les Seldjoukides suppriment le califat.', answer: false, explanation: 'Le calife garde son titre et reste le chef religieux des musulmans sunnites.' },
    { id: 'sultan', carte: 'bagdad', type: 'mcq', prompt: 'Que signifie le mot « sultan » ?', options: ['Celui qui a le pouvoir', 'Celui qui guide la prière', 'Celui qui fait la guerre', 'Le fils du Ciel'], answer: 0 },
    { id: 'manzikert', carte: 'manzikert', type: 'mcq', prompt: 'Quel sultan bat l’empereur byzantin à Manzikert en 1071 ?', options: ['Alp Arslan', 'Kılıç Arslan', 'Malik Shah', 'Tughril Beg'], answer: 0 },
    { id: 'anatolie', carte: 'manzikert', type: 'mcq', prompt: 'Dans quelle région des tribus turques s’installent-elles après la bataille de Manzikert ?', options: ['L’Anatolie', 'L’Égypte', 'L’Arabie', 'La Macédoine'], answer: 0 },
    { id: 'vizir', carte: 'nizam', type: 'mcq', prompt: 'Quel grand vizir organise l’empire seldjoukide pendant trente ans ?', options: ['Nizam al-Mulk', 'Rachid al-Din', 'Ibn Khaldoun', 'Jafar le Barmécide'], answer: 0 },
    { id: 'calendrier', carte: 'calendrier', type: 'mcq', prompt: 'Quel savant participe à la création du calendrier Jalali, en 1079 ?', options: ['Omar Khayyam', 'Averroès', 'Al-Khwârizmî', 'Ibn al-Haytham'], answer: 0 },
    { id: 'capitale', carte: 'calendrier', type: 'mcq', prompt: 'Quelle ville est la capitale du sultan Malik Shah ?', options: ['Ispahan', 'Damas', 'Tabriz', 'Kaboul'], answer: 0 },
    { id: 'roum', carte: 'roum', type: 'mcq', prompt: 'Que signifie « Roum » dans « sultanat de Roum » ?', options: ['Rome', 'Ouest', 'Désert', 'Frontière'], answer: 0 },
    { id: 'konya', carte: 'roum', type: 'mcq', prompt: 'Quelle est la capitale du sultanat de Roum ?', options: ['Konya', 'Smyrne', 'Antioche', 'Trébizonde'], answer: 0 },
    { id: 'rumi', carte: 'rumi', type: 'mcq', prompt: 'Comment prient les derviches, disciples du poète Rumi ?', options: ['En tournant sur eux-mêmes', 'En gravissant une montagne', 'En allumant de grands feux', 'En traversant le désert à pied'], answer: 0 },
    { id: 'croisade', carte: 'croisade', type: 'tf', prompt: 'La progression des Turcs contribue à l’appel à la première croisade.', answer: true },
    { id: 'pourquoi-division', carte: 'fin', type: 'mcq', prompt: 'Pourquoi l’empire seldjoukide se divise-t-il après 1092 ?', options: ['Des princes rivaux se le disputent', 'Les Mongols prennent sa capitale', 'Les Byzantins envahissent l’Iran', 'Le calife partage l’empire entre ses fils'], answer: 0, explanation: 'Cette année-là, l’empire perd à la fois son sultan et son grand vizir.' },
    { id: 'mongols', carte: 'fin', type: 'mcq', prompt: 'Qui bat le sultan de Roum à Köse Dağ en 1243 ?', options: ['Les Mongols', 'Les croisés', 'Les Bulgares', 'Les Byzantins'], answer: 0 },
    { id: 'ottomans', carte: 'fin', type: 'mcq', prompt: 'Quel empire naît d’une des principautés issues du sultanat de Roum ?', options: ['L’Empire ottoman', 'L’Empire moghol', 'L’Empire safavide', 'L’Empire timouride'], answer: 0 },
    { id: 'ordre', carte: 'chronologie', type: 'order', prompt: 'Remets dans l’ordre ces moments de l’histoire des Seldjoukides.', items: ['Victoire de Dandanakan', 'Entrée à Bagdad', 'Bataille de Manzikert', 'Défaite de Köse Dağ'] },
  ],

  recap: [
    'Turcs convertis à l’islam, ils conquièrent l’Iran (1040) et protègent le calife (1055)',
    'Manzikert (1071) : les Turcs s’installent en Anatolie',
    'Nizam al-Mulk, les madrasas et le calendrier d’Omar Khayyam',
    'Le sultanat de Roum, à Konya, soumis par les Mongols en 1243',
  ],
}
