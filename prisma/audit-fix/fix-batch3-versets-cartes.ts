/**
 * FIXES BATCH 3 — versets (refs + extensions + injections), cartes (urgences, versets cohérents),
 * maladies (terminologie + citation exacte).
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

function norm(s: string): string {
  return s.replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

async function main() {
  /* ════ 1. ID 59 : doublon de 7 avec ref décalée → suppression ════ */
  const v59 = await db.verset.findUnique({ where: { id: 59 } });
  if (v59 && v59.ref === '65:3') {
    await db.verset.delete({ where: { id: 59 } });
    console.log('✓ verset 59 (65:3, doublon de 65:2-3 id7) supprimé');
  }

  /* ════ 2. ID 58 (40:60) : tronquer la clause punitive ════ */
  await db.verset.update({
    where: { id: 58 },
    data: {
      arabic: 'وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ',
      french: 'Et votre Seigneur dit : « Invoquez-Moi, Je vous répondrai. »',
      search: norm('demande 40:60 Et votre Seigneur dit Invoquez-Moi Je vous répondrai وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ'),
    },
  });
  console.log('✓ verset 58 (40:60) tronqué à la promesse');

  /* ════ 3. ID 15 : 20:25-26 → 20:25-28 (nœud de la langue) ════ */
  await db.verset.update({
    where: { id: 15 },
    data: {
      ref: '20:25-28',
      arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
      french: 'Seigneur, ouvre ma poitrine, facilite ma mission, dénoue le nœud de ma langue : ils comprendront mes paroles.',
      search: norm('ouverture parole 20:25-28 Seigneur ouvre ma poitrine facilite ma mission dénoue le nœud de ma langue ils comprendront mes paroles'),
    },
  });
  console.log('✓ verset 15 étendu à 20:25-28');

  /* ════ 4. ID 37 : 21:87 → 21:87-88 (résolution) ════ */
  await db.verset.update({
    where: { id: 37 },
    data: {
      ref: '21:87-88',
      arabic: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ۝ فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْحُزْنِ ۚ وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ',
      french: 'Nul dieu que Toi, pureté à Toi ; j\'étais du nombre des injustes. Nous l\'exauçâmes et le sauvâmes de l\'angoisse : ainsi sauvons-Nous les croyants.',
      search: norm('danger detresse 21:87-88 Nul dieu que Toi pureté à Toi j\'étais du nombre des injustes Nous l\'exauçâmes et le sauvâmes de l\'angoisse ainsi sauvons-Nous les croyants'),
    },
  });
  console.log('✓ verset 37 étendu à 21:87-88');

  /* ════ 5. ID 57 (76:8-9) : précision de traduction ════ */
  const v57 = await db.verset.findUnique({ where: { id: 57 } });
  await db.verset.update({
    where: { id: 57 },
    data: { french: v57.french.replace('malgré leur faim', 'malgré leur attachement à elle') },
  });
  console.log('✓ verset 57 : « malgré leur faim » → « malgré leur attachement à elle »');

  /* ════ 6. ID 63 (3:190-191) : dhikr ≠ duʿā ════ */
  const v63 = await db.verset.findUnique({ where: { id: 63 } });
  await db.verset.update({
    where: { id: 63 },
    data: { french: v63.french.replace(/invoquent Allah debout, assis/g, 'se rappellent Allah debout, assis').replace(/invoquent Allah debout, couchés/g, 'se rappellent Allah debout, couchés').replace(/invoquent Allah debout/g, 'se rappellent Allah debout') },
  });
  console.log('✓ verset 63 : invoquer → se rappeler');

  /* ════ 7. ID 26 (29:69) : aligner FR sur l\'arabe complet ════ */
  await db.verset.update({
    where: { id: 26 },
    data: { french: 'Ceux qui luttent en Nous, Nous les guiderons certes sur Nos voies. Allah est avec les bienfaisants.' },
  });
  console.log('✓ verset 26 : FR aligné sur l\'arabe');

  /* ════ 8. ID 2 (2:2-3) : aligner FR sur les deux versets ════ */
  await db.verset.update({
    where: { id: 2 },
    data: { french: 'C\'est le Livre, sans aucun doute : une guidée pour ceux qui craignent Allah — ceux qui croient à l\'invisible et accomplissent la prière, et dépensent de ce que Nous leur avons donné.' },
  });
  console.log('✓ verset 2 : FR aligné sur 2:2-3');

  /* ════ 9. Injections des versets utilisés par l\'écosystème (IDs 85+) ════ */
  const NEW: { ref: string; theme: string; arabic: string; french: string }[] = [
    { ref: '13:11', theme: 'changement', arabic: 'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ', french: 'Allah ne change pas l\'état d\'un peuple tant qu\'ils ne changent ce qui est en eux-mêmes.' },
    { ref: '2:156', theme: 'epreuve', arabic: 'الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', french: 'Ceux qui, lorsqu\'une épreuve les atteint, disent : « Nous sommes à Allah, et c\'est vers Lui que nous revenons. »' },
    { ref: '2:216', theme: 'epreuve', arabic: 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ وَعَسَىٰ أَن تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَّكُمْ ۚ وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ', french: 'Il se peut que vous détestiez une chose qui est un bien pour vous, et que vous aimiez une chose qui est un mal pour vous : Allah sait, et vous ne savez pas.' },
    { ref: '11:6', theme: 'rizq', arabic: 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا', french: 'Aucune créature sur terre sans qu\'Allah garantisse sa provision.' },
    { ref: '46:13', theme: 'peur', arabic: 'إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ', french: 'Ceux qui ont dit : « Notre Seigneur est Allah », puis se sont tenus droits : pas de peur sur eux, et ils ne s\'affligent pas.' },
    { ref: '30:21', theme: 'couple', arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً', french: 'Parmi Ses signes : Il a créé pour vous, de vous-mêmes, des épouses pour que vous habitiez avec elles, et Il a mis entre vous affection et miséricorde.' },
    { ref: '17:70', theme: 'estime', arabic: 'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ', french: 'Nous avons honoré les fils d\'Adam.' },
    { ref: '24:30', theme: 'regard', arabic: 'قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ', french: 'Dis aux croyants de baisser le regard et de garder leur chasteté.' },
    { ref: '47:24', theme: 'tadabbur', arabic: 'أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ أَمْ عَلَىٰ قُلُوبٍ أَقْفَالُهَا', french: 'Ne méditent-ils pas le Coran, ou bien leurs cœurs ont-ils des verrous ?' },
    { ref: '16:43', theme: 'aide', arabic: 'فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ', french: 'Demandez aux gens du rappel si vous ne savez pas.' },
    { ref: '53:32', theme: 'humilite', arabic: 'فَلَا تُزَكُّوا أَنفُسَكُمْ ۚ هُوَ أَعْلَمُ بِمَنِ اتَّقَىٰ', french: 'Ne vous déclarez pas purs vous-mêmes : Il sait mieux qui Le craint.' },
    { ref: '2:264', theme: 'ostentation', arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُبْطِلُوا صَدَقَاتِكُم بِالْمَنِّ وَالْأَذَى', french: 'Ô vous qui croyez, ne rendez pas vaines vos aumônes par le rappel et la nuisance.' },
    { ref: '23:97-98', theme: 'protection', arabic: 'وَقُل رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ ۝ وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ', french: 'Dis : « Mon Seigneur, je cherche refuge auprès de Toi contre les incitations des démons, et je cherche refuge auprès de Toi, Seigneur, de leur présence auprès de moi. »' },
    { ref: '114:4', theme: 'waswas', arabic: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', french: 'Contre le mal du scrupule insinuant qui se replie.' },
    { ref: '102:1-2', theme: 'avidite', arabic: 'أَلْهَاكُمُ التَّكَاثُرُ ۝ حَتَّىٰ زُرْتُمُ الْمَقَابِرَ', french: 'La course à l\'accumulation vous distrait, jusqu\'à ce que vous visitiez les tombes.' },
    { ref: '59:9', theme: 'generosite', arabic: 'وَيُؤْثِرُونَ عَلَىٰ أَنفُسِهِمْ وَلَوْ كَانَ بِهِمْ خَصَاصَةٌ', french: 'Ils se donnent la priorité sur eux-mêmes, alors qu\'ils sont dans le besoin.' },
    { ref: '5:90', theme: 'addiction', arabic: 'إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ', french: 'La boisson enivrante, le jeu, les pierres dressées et les flèches du sort sont une souillure de l\'œuvre du démon : évitez-la, peut-être réussirez-vous.' },
    { ref: '66:6', theme: 'famille', arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا', french: 'Ô vous qui croyez, protégez-vous et protègez vos familles d\'un Feu.' },
    { ref: '2:195', theme: 'sante', arabic: 'وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ', french: 'Ne vous jetez pas dans la destruction de vos propres mains.' },
    { ref: '7:31', theme: 'dignite', arabic: 'وَخُذُوا زِينَتَكُمْ عِندَ كُلِّ مَسْجِدٍ', french: 'Prenez votre parure à chaque prière.' },
    { ref: '24:22', theme: 'pardon', arabic: 'وَلْيَعْفُوا وَلْيَصْفَحُوا ۚ أَلَا تُحِبُّونَ أَن يَغْفِرَ اللَّهُ لَكُمْ', french: 'Qu\'ils pardonnent et surpassent : n\'aimez-vous pas qu\'Allah vous pardonne ?' },
    { ref: '26:62', theme: 'peur', arabic: 'قَالَ كَلَّا ۖ إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ', french: 'Il dit : « Jamais ! Mon Seigneur est avec moi : Il me guidera. »' },
    { ref: '12:87', theme: 'espoir', arabic: 'إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ', french: 'Seuls désespèrent de la douceur d\'Allah les gens qui ne croient pas.' },
    { ref: '31:18', theme: 'orgueil', arabic: 'وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا', french: 'Ne détourne pas ta joue des gens, et ne marche pas sur terre avec arrogance.' },
    { ref: '2:155-157', theme: 'peur', arabic: 'وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ ۝ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', french: 'Nous vous éprouverons par un peu de peur, de faim, de pertes en biens, en vies et en fruits : annonce la bonne nouvelle aux endurants — ceux qui, atteints par une épreuve, disent : « Nous sommes à Allah, et c\'est vers Lui que nous revenons. »' },
    { ref: '48:4', theme: 'sakina', arabic: 'فَأَنزَلَ سَكِينَةً فِي قُلُوبِهِمْ', french: 'Il fit descendre la quiétude dans leurs cœurs.' },
    { ref: '3:159', theme: 'colere', arabic: 'فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ ۖ وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ', french: 'Par une miséricorde d\'Allah tu t\'es doux envers eux ; si tu étais rude, au cœur dur, ils se seraient détachés de toi : pardonne-leur, implore le pardon pour eux, consulte-les dans l\'affaire.' },
    { ref: '50:16', theme: 'proximite', arabic: 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ', french: 'Nous sommes plus proche de lui que sa veine jugulaire.' },
    { ref: '2:186', theme: 'proximite', arabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ', french: 'Si Mes serviteurs t\'interrogent sur Moi : Je suis proche — J\'exauce l\'appel de l\'appelant quand Il M\'appelle.' },
    { ref: '7:56', theme: 'espoir', arabic: 'إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِّنَ الْمُحْسِنِينَ', french: 'La miséricorde d\'Allah est proche des bienfaisants.' },
  ];
  let injected = 0;
  let nextId = 85;
  for (const v of NEW) {
    const exists = await db.verset.findFirst({ where: { ref: v.ref } });
    if (exists) continue;
    await db.verset.create({
      data: { id: nextId, ref: v.ref, theme: v.theme, arabic: v.arabic, french: v.french, search: norm(v.theme + ' ' + v.ref + ' ' + v.french + ' ' + v.arabic) },
    });
    injected++;
    nextId++;
    while (await db.verset.findUnique({ where: { id: nextId } })) nextId++;
  }
  console.log(`✓ ${injected} versets injectés (IDs 85+)`);

  /* ════ 10. Carte 329 Désespoir : signal d\'urgence ════ */
  const c329 = await db.carte.findUnique({ where: { id: 329 } });
  if (c329 && !c329.garde.includes('3114')) {
    const garde = c329.garde +
      ' Signaux d\'urgence — idées noires répétées, pensées de mort, projet d\'auto-agression : composer le 3114 (France, 24h/24) ou se rendre aux urgences, puis consulter un professionnel sans délai. La règle spirituelle vient après la vie, jamais avant.';
    await db.carte.update({ where: { id: 329 }, data: { garde, search: norm(c329.nom + ' ' + c329.desc + ' ' + c329.combo + ' ' + garde + ' ' + c329.versets) } });
    console.log('✓ carte 329 : signal d\'urgence ajouté');
  }

  /* ════ 11. Carte 352 Peur sociale : verset cohérent ════ */
  const c352 = await db.carte.findUnique({ where: { id: 352 } });
  if (c352) {
    let versets = JSON.parse(c352.versets);
    // remplacer le verset anti-orgueil par 10:62 + 46:13
    versets = versets.filter((v: { a: string }) => !v.a.includes('لَا تُصَعِّرْ خَدَّكَ'));
    versets.unshift(
      { a: 'أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ', f: '« N\'ont pas de peur, et ne s\'affligent pas, les alliés d\'Allah. » (10:62)' },
      { a: 'فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ', f: '« Pas de peur sur eux, et ils ne s\'affligent pas. » (46:13)' },
    );
    await db.carte.update({ where: { id: 352 }, data: { versets: JSON.stringify(versets), search: norm(c352.nom + ' ' + c352.desc + ' ' + c352.combo + ' ' + c352.garde + ' ' + JSON.stringify(versets)) } });
    console.log('✓ carte 352 : 31:18 → 10:62 + 46:13');
  }

  /* ════ 12. Carte 358 : note d\'usage sur 4:75 ════ */
  const c358 = await db.carte.findUnique({ where: { id: 358 } });
  if (c358 && !c358.desc.includes('usage encadré')) {
    const desc = c358.desc + ' <strong>Usage encadré :</strong> ce verset parle du combat légitime pour les opprimés — il fonde la justice, jamais l\'escalade personnelle ; sur cette fiche, il sert à nommer l\'injustice subie et à sortir de l\'isolement, avec le garde de sécurité au-dessus.';
    await db.carte.update({ where: { id: 358 }, data: { desc, search: norm(c358.nom + ' ' + desc + ' ' + c358.combo + ' ' + c358.garde + ' ' + c358.versets) } });
    console.log('✓ carte 358 : note d\'usage ajoutée');
  }

  /* ════ 13. Gardes 345/346/347 : signal professionnel ════ */
  for (const [id, add] of [
    [345, ' Traits envahissants qui abîment durablement l\'entourage et le travail : avis professionnel — la spiritualité ne remplace pas un accompagnement.'],
    [346, ' Si la dévalorisation compensatoire devient chronique (tout succès minimisé, toute critique dévastatrice) : avis professionnel.'],
    [347, ' Si l\'angoisse d\'être vu aboutit à l\'isolement ou à des rituels de vérification : avis professionnel.'],
  ] as const) {
    const c = await db.carte.findUnique({ where: { id } });
    if (c && !c.garde.includes('avis professionnel')) {
      const garde = c.garde + add;
      await db.carte.update({ where: { id }, data: { garde, search: norm(c.nom + ' ' + c.desc + ' ' + c.combo + ' ' + garde + ' ' + c.versets) } });
      console.log(`✓ carte ${id} : signal professionnel`);
    }
  }

  /* ════ 14. Maladie 7 : émerveillement → admiration ════ */
  const m7 = await db.maladie.findFirst({ where: { num: 7 } });
  if (m7 && m7.nom.includes('émerveillement')) {
    const nom = m7.nom.replace('émerveillement', 'admiration');
    const description = m7.description.replace(/émerveillement/g, 'admiration');
    const remede = m7.remede.replace(/émerveillement/g, 'admiration');
    await db.maladie.update({ where: { id: m7.id }, data: { nom, description, remede, search: norm(nom + ' ' + description + ' ' + remede + ' ' + m7.categorie + ' ' + m7.arabe) } });
    console.log('✓ maladie 7 : émerveillement → admiration de soi');
  }

  /* ════ 15. Maladie 13 : citation 57:27 fidèle ════ */
  const m13 = await db.maladie.findFirst({ where: { num: 13 } });
  if (m13 && m13.remede.includes('Nous avons mis entre eux de la tendresse et de la miséricorde')) {
    const remede = m13.remede.replace(
      '« Nous avons mis entre eux de la tendresse et de la miséricorde » (57:27)',
      '« Nous avons mis dans les cœurs de ceux qui le suivirent tendresse et miséricorde » (57:27)'
    );
    await db.maladie.update({ where: { id: m13.id }, data: { remede, search: norm(m13.nom + ' ' + m13.description + ' ' + remede + ' ' + m13.categorie + ' ' + m13.arabe) } });
    console.log('✓ maladie 13 : citation 57:27 fidèle');
  }

  /* ════ Vérification ════ */
  const count = await db.verset.count();
  const themes = await db.verset.groupBy({ by: ['theme'], _count: true });
  console.log(`\nBibliothèque versets : ${count} entrées`);
  console.log('Thèmes:', themes.map((t) => t.theme + ':' + t._count).join(', '));
  await db.$disconnect();
}

main();
