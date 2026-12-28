/** Chapitre rédigé : Empire durrani (1747 – 1826). */
export default {
  readingTime: 4,
  cards: [
    // ── Niveau 1 ──
    {
      id: 'jirga',
      tier: 1,
      type: 'text',
      kicker: 'Création',
      title: 'Un roi élu par les chefs',
      body:
        "En 1747, le conquérant perse Nader Shah est assassiné. Les chefs des tribus pachtounes se réunissent en jirga, une grande assemblée, près de Kandahar. Ils élisent roi l'un des leurs, Ahmad Khan, qui prend le nom de Durrani, « perle des perles ».",
      highlight: { value: '1747', label: 'élection d’Ahmad Shah' },
    },
    {
      id: 'carte',
      tier: 1,
      type: 'map',
      kicker: 'Territoire',
      title: 'L’empire durrani',
      years: [1783, 1815],
      caption: 'Compare : de l’est de l’Iran au Pendjab vers 1783, l’empire perd ensuite ses provinces de l’Inde.',
    },
    {
      id: 'ahmad',
      tier: 1,
      type: 'person',
      nom: 'Ahmad Shah Durrani',
      role: 'Roi fondateur',
      dates: 'vers 1722 – 1772',
      description:
        "Ancien commandant de Nader Shah, il conquiert le Khorassan, le Cachemire et le Pendjab et mène huit expéditions en Inde. Il écrit aussi des poèmes en pachto. Les Afghans l'appellent « Ahmad Shah Baba », le père.",
    },
    {
      id: 'panipat',
      tier: 1,
      type: 'war',
      nom: 'Troisième bataille de Panipat',
      annee: 1761,
      adversaires: ['Confédération marathe'],
      allies: ['Empire durrani', 'Rohillas', 'Nawab d’Awadh'],
      vainqueur: 'Empire durrani',
      consequences:
        "Au nord de Delhi, l'armée afghane écrase la grande armée des Marathes. C'est l'une des batailles les plus meurtrières du XVIIIe siècle ; l'expansion marathe est brisée, ce qui profitera aux Britanniques.",
    },
    {
      id: 'kaboul',
      tier: 1,
      type: 'text',
      kicker: 'Pouvoir',
      title: 'Kaboul capitale',
      body:
        "Le fils d'Ahmad Shah, Timur Shah, transfère la capitale de Kandahar à Kaboul en 1776. Kaboul est restée depuis la capitale de l'Afghanistan.",
    },
    {
      id: 'sikhs',
      tier: 1,
      type: 'text',
      kicker: 'Déclin',
      title: 'L’essor des Sikhs',
      body:
        "Au Pendjab, les Sikhs résistent aux Afghans. En 1762, Ahmad Shah détruit le Temple d'or d'Amritsar, le lieu le plus sacré des Sikhs, qui le reconstruisent ensuite. En 1799, le chef sikh Ranjit Singh prend Lahore et enlève peu à peu aux Afghans le Pendjab, le Cachemire et Peshawar.",
    },
    {
      id: 'chronologie',
      tier: 1,
      type: 'dates',
      kicker: 'Repères',
      title: 'L’empire durrani en dates',
      items: [
        { year: 1747, label: 'Élection d’Ahmad Shah' },
        { year: 1761, label: 'Victoire de Panipat' },
        { year: 1776, label: 'Kaboul devient capitale' },
        { year: 1799, label: 'Les Sikhs prennent Lahore' },
        { year: 1826, label: 'Les Barakzaï au pouvoir' },
      ],
    },
    {
      id: 'tribus',
      tier: 1,
      type: 'text',
      kicker: 'Société',
      title: 'Un royaume de tribus',
      body:
        "La société afghane est organisée en tribus pachtounes, dirigées par leurs chefs. Le roi doit sans cesse ménager les grandes familles, qui se disputent le pouvoir. Après la mort de Timur Shah, ses nombreux fils se déchirent pour le trône.",
    },
    {
      id: 'fin',
      tier: 1,
      type: 'text',
      kicker: 'Fin',
      title: 'Le fondateur de l’Afghanistan',
      body:
        "En 1826, une autre famille pachtoune, les Barakzaï, prend le pouvoir à Kaboul. L'empire est fini, mais Ahmad Shah reste considéré comme le fondateur de l'Afghanistan moderne.",
    },

    // ── Niveau 2 ──
    {
      id: 'koh-i-noor',
      tier: 2,
      type: 'text',
      kicker: 'Trésors',
      title: 'Le voyage du Koh-i-Noor',
      body:
        "Ce diamant célèbre, emporté de Delhi par Nader Shah, passe aux rois durrani. Shah Shuja doit le céder à Ranjit Singh en 1813 ; il finira dans les joyaux de la couronne britannique.",
    },
    {
      id: 'zamburak',
      tier: 2,
      type: 'text',
      kicker: 'Armée',
      title: 'Des canons à dos de chameau',
      body:
        "L'armée afghane utilise des zamburaks, de petits canons fixés sur la selle d'un chameau, qui permettent de tirer tout en restant très mobile.",
    },
    {
      id: 'britanniques',
      tier: 2,
      type: 'text',
      kicker: 'Diplomatie',
      title: 'Premiers contacts avec les Britanniques',
      body:
        "En 1809, le roi Shah Shuja reçoit un envoyé britannique, Mountstuart Elphinstone, et signe un traité d'amitié avec la Compagnie des Indes, inquiète d'une possible avancée française ou russe vers l'Inde.",
    },
    {
      id: 'mausolee',
      tier: 2,
      type: 'text',
      kicker: 'Héritage',
      title: 'Le mausolée de Kandahar',
      body:
        "Ahmad Shah repose à Kandahar, dans un mausolée coiffé d'une coupole turquoise, toujours visité par les Afghans.",
    },
    {
      id: 'loya-jirga',
      tier: 2,
      type: 'keyfigure',
      kicker: 'Pouvoir',
      value: 'Jirga',
      label: 'l’assemblée des chefs, institution toujours vivante',
      caption: "La grande assemblée des chefs, la loya jirga, reste une institution importante de la vie politique afghane.",
    },
  ],

  quiz: [
    { id: 'pays', carte: 'fin', type: 'mcq', prompt: 'De quel pays actuel Ahmad Shah est-il considéré comme le fondateur ?', options: ['L’Afghanistan', 'Le Pakistan', 'L’Iran', 'L’Inde'], answer: 0 },
    { id: 'jirga', carte: 'jirga', type: 'mcq', prompt: 'Comment Ahmad Shah devient-il roi en 1747 ?', options: ['Il est élu par une assemblée', 'Il hérite du trône de son père', 'Il est choisi par le sultan ottoman', 'Il épouse la fille du roi'], answer: 0 },
    { id: 'durrani', carte: 'jirga', type: 'mcq', prompt: 'Que signifie « Durrani » ?', options: ['Perle des perles', 'Lion des montagnes', 'Fils du soleil', 'Roi des rois'], answer: 0 },
    { id: 'peuple', carte: 'jirga', type: 'mcq', prompt: 'De quel peuple Ahmad Shah est-il issu ?', options: ['Les Pachtounes', 'Les Turkmènes', 'Les Tadjiks', 'Les Ouzbeks'], answer: 0 },
    { id: 'nader', carte: 'jirga', type: 'mcq', prompt: 'Après l’assassinat de quel conquérant l’empire est-il fondé ?', options: ['Nader Shah', 'Karim Khan', 'Tamerlan', 'Aurangzeb'], answer: 0 },
    { id: 'panipat', carte: 'panipat', type: 'mcq', prompt: 'Qui Ahmad Shah bat-il à Panipat en 1761 ?', options: ['Les Marathes', 'Les Britanniques', 'Les Perses', 'Les Moghols'], answer: 0 },
    { id: 'kaboul', carte: 'chronologie', type: 'mcq', prompt: 'Quelle ville devient capitale en 1776 ?', options: ['Kaboul', 'Kandahar', 'Hérat', 'Lahore'], answer: 0 },
    { id: 'sikhs', carte: 'sikhs', type: 'mcq', prompt: 'Quel chef sikh prend Lahore en 1799 ?', options: ['Ranjit Singh', 'Dalip Singh', 'Guru Nanak', 'Guru Arjan'], answer: 0 },
    { id: 'temple', carte: 'sikhs', type: 'tf', prompt: 'Ahmad Shah détruit le Temple d’or d’Amritsar en 1762.', answer: true },
    { id: 'poete', carte: 'ahmad', type: 'tf', prompt: 'Ahmad Shah, grand chef de guerre, écrit aussi des poèmes.', answer: true },
    { id: 'baba', carte: 'ahmad', type: 'mcq', prompt: 'Que veut dire « Baba », le surnom donné à Ahmad Shah ?', options: ['Le père', 'Le juste', 'Le vainqueur', 'Le roi'], answer: 0 },
    { id: 'diamant', carte: 'koh-i-noor', type: 'mcq', prompt: 'Quel célèbre diamant passe aux rois durrani ?', options: ['Le Koh-i-Noor', 'Le Bleu de France', 'Le Florentin', 'Le Régent'], answer: 0 },
    { id: 'zamburak', carte: 'zamburak', type: 'mcq', prompt: 'Que sont les zamburaks ?', options: ['De petits canons à dos de chameau', 'De lourds canons tirés par des bœufs', 'Des tambours portés à cheval', 'Des sabres à lame courbe'], answer: 0 },
    { id: 'britanniques', carte: 'britanniques', type: 'mcq', prompt: 'Avec qui Shah Shuja signe-t-il un traité en 1809 ?', options: ['La Compagnie anglaise des Indes', 'L’empereur français Napoléon Ier', 'Le tsar de Russie Alexandre Ier', 'Le sultan ottoman Mahmoud II'], answer: 0 },
    { id: 'fin', carte: 'fin', type: 'mcq', prompt: 'Quelle famille prend le pouvoir à la fin de l’empire durrani, en 1826 ?', options: ['Les Barakzaï', 'Les Saddozaï', 'Les Safavides', 'Les Qadjars'], answer: 0 },
    { id: 'fragilite-roi', carte: 'tribus', type: 'mcq', prompt: 'Pourquoi le pouvoir du roi reste-t-il fragile dans l’empire durrani ?', options: ['Il doit ménager les grandes familles', 'Il est nommé par l’empereur moghol', 'Il doit obéir au tsar de Russie', 'Il doit céder le trône à cinquante ans'], answer: 0 },
    { id: 'ordre', carte: ['chronologie', 'panipat', 'fin'], type: 'order', prompt: "Remets dans l'ordre.", items: ['Ahmad Shah devient roi', 'Troisième bataille de Panipat', 'Changement de capitale', 'Fin de l’empire durrani'] },
    { id: 'timur-shah', carte: 'kaboul', type: 'mcq', prompt: 'Quel souverain transfère la capitale de l’empire durrani en 1776 ?', options: ['Timur Shah', 'Ahmad Shah', 'Shah Shuja', 'Mahmud Shah'], answer: 0 },
    { id: 'fils-timur', carte: 'tribus', type: 'mcq', prompt: 'Que se passe-t-il après la mort de Timur Shah ?', options: ['Ses nombreux fils se disputent le trône', 'Un général perse s’empare de la couronne', 'Son fils unique règne en paix', 'Les Britanniques occupent le pays'], answer: 0 },
  ],

  recap: [
    '1747 : une jirga élit Ahmad Shah Durrani, roi des Afghans',
    'Conquêtes de l’est de l’Iran au Pendjab ; Panipat (1761)',
    '1776 : Kaboul capitale ; les Sikhs reprennent le Pendjab',
    '1826 : fin de la dynastie ; Ahmad Shah, père de l’Afghanistan',
  ],
}
