/**
 * Task 3-L2 — Livre 18 : « Les maîtres de la parole » (Paroles de lumière).
 * 5 chapitres = sommaire exact (Présence, Confiance, Purification, Douleur, Amour).
 * Chaque entrée tient le format promis : l'extrait traduit (court, paraphrasé),
 * l'occasion où le lire, le commentaire bref, le geste associé.
 * Extraits : uniquement références déjà présentes dans les résumés de la bibliothèque
 * (13:28, 65:2-3, 39:53, 94:5-6) + idées des trois maîtres paraphrasées sans citation inventée.
 * Renvoi final : porte Approfondir, complète Soufisme sobre et le lexique du cœur.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Présence",
      html: `<h4>Entrée 1 — Le rappel qui apaise</h4>
<p>L'extrait, traduit : « Ce sont ceux qui croient et dont les cœurs s'apaisent au rappel d'Allah » (13:28). L'occasion où le lire : au réveil, quand la journée s'ouvre en brouillard et que rien ne semble compter. Le commentaire bref : l'apaisement ne vient pas de la résolution des problèmes — il vient du rappel pendant qu'ils sont encore là. Le geste associé : trois minutes d'arrêt debout, téléphone écran contre la table, cinq respirations lentes, le Nom une fois à chaque expiration — puis on recommence la journée.</p>
<h4>Entrée 2 — Veiller sur son cœur</h4>
<p>L'extrait, idée d'Al-Ghazālī paraphrasée de l'Iḥyāʾ : qui connaît l'état de son cœur veille sur lui comme le malade veille sur son corps. L'occasion : le soir, à la clôture des écrans, avant de dormir. Le commentaire : la présence commence par l'inventaire, pas par l'effort ; un cœur jamais observé dérive et se réinvente des excuses. Le geste : la ligne du soir, une seule — « où était mon cœur ce soir ? » — datée, dans un cahier qui ne ment pas.</p>
<h4>Entrée 3 — L'eau et le poisson</h4>
<p>L'extrait, image d'Ibn al-Qayyim paraphrasée : le rappel est au cœur ce que l'eau est au poisson — hors de lui, le cœur s'asphyxie sans comprendre d'où vient la panne. L'occasion : le milieu de journée, le creux de quinze heures, la salle d'attente. Le commentaire : on ne remarque l'eau que dans l'asphyxie ; la panne de la journée a souvent une cause simple et une réserve proche. Le geste : deux minutes de rappel silencieux en marchant — jusqu'au parking, jusqu'à la fenêtre, jusqu'au retour.</p>
<p><strong>La présence ne s'achète pas le soir : elle se réserve le matin et se dépense au creux de la journée.</strong></p>
<p>Thomas, 38 ans, ambulancier, a glissé ces trois entrées entre deux urgences : l'entrée un au réveil des gardes, l'entrée trois dans le couloir du service, l'entrée deux au vestiaire. Trois entrées, trois minutes chacune — la journée d'un ambulancier peut les porter, et elles l'ont tenue.</p>`
    },
    {
      titre: "Confiance",
      html: `<h4>Entrée 1 — L'issue et la provision</h4>
<p>L'extrait, traduit : « Celui qui craint Allah reçoit une issue, et une provision d'où il ne l'attendait pas » (65:2-3). L'occasion : la facture impayée, la fin de mois qui ne boucle pas, la réponse qui tarde. Le commentaire : la promesse dit l'issue et la provision, pas la date — celui qui exige la date casse le contrat ; celui qui travaille le jour attend la provision sans fixer son adresse. Le geste : la feuille en deux colonnes — ce qui dépend de moi (quatre actions datées), ce qui ne dépend pas de moi (écrit, puis posé dans un lieu fixe) — la feuille se relit le soir.</p>
<h4>Entrée 2 — Attache ton chameau</h4>
<p>L'extrait, réponse transmise du Prophète paraphrasée : à l'homme qui voulait laisser son chameau libre en se confiant à Dieu, il fut répondu — attache-le d'abord, puis remets-toi. L'occasion : quand la confiance sert d'excuse à l'inaction, quand « Dieu pourvoira » remplace la candidature. Le commentaire : la confiance n'est pas le remplaçant du travail, elle est son salaire ; le lien du chameau et la remise du cœur se font dans le même matin. Le geste : faire d'abord la démarche du jour — l'appel, la lettre, le rendez-vous — puis cinq minutes de remise, dans cet ordre exact.</p>
<p><strong>Remets-toi à Dieu les mains occupées : les mains vides négocient, les mains occupées remettent.</strong></p>
<p>Fatou, 45 ans, commerçante, a gardé l'entrée un sous le tiroir-caisse et l'entrée deux sur la porte de l'arrière-boutique. Le loyer de janvier a bouclé le 27 — tard, mais bouclé — après huit démarches datées et quinze répétitions du Nom le soir. La confiance de Fatou n'est pas devenue molle : elle est devenue agissante et calme, dans cet ordre.</p>`
    },
    {
      titre: "Purification",
      html: `<h4>Entrée 1 — Le test de l'invisibilité</h4>
<p>L'extrait, idée d'Al-Ghazālī paraphrasée de l'Iḥyāʾ : l'ostentation se reconnaît à ceci que ton effort diminue quand personne ne regarde. L'occasion : après une action bonne, quand l'envie monte qu'on le sache — la photo à publier, l'anecdote à glisser. Le commentaire : l'action cachée est le seul test fiable ; ce qui survit sans témoin était sincère, ce qui meurt sans témoin cherchait un témoin. Le geste : une action bonne par semaine, tenue secrète quarante jours — même du conjoint, même du cahier.</p>
<h4>Entrée 2 — Tous les péchés</h4>
<p>L'extrait, traduit : « Ne désespérez pas de la grâce d'Allah : Il pardonne tous les péchés » (39:53). L'occasion : quand la faute pèse et que la prière abandonnée fait trop honte pour reprendre. Le commentaire : la purification n'est pas la propreté — c'est le lavage répété ; la honte qui empêche de revenir protège la faute, elle ne protège pas l'honneur. Le geste : le retour du soir en trois minutes — nommer la faute à Dieu sans déguisement, demander le pardon, puis planifier l'acte concret de réparation pour demain.</p>
<p><strong>La purification ne demande pas que tu sois propre : elle demande que tu reviennes, trente fois s'il le faut.</strong></p>
<p>Patrick, 57 ans, photographe, a découvert l'entrée un en relisant sa semaine : sept photos d'action associative publiées, et le huitième dossier de bénévolat laissé dans un tiroir sans public. Le test de l'invisibilité l'a réglé : il a fait la neuvième action et fermé l'application pendant quarante jours. La première semaine, ses mains cherchaient le téléphone ; la troisième, elles avaient oublié — le remède par l'acte contraire avait joué.</p>`
    },
    {
      titre: "Douleur",
      html: `<h4>Entrée 1 — Avec la difficulté</h4>
<p>L'extrait, traduit : « Certes, avec la difficulté vient la facilité » (94:5-6) — dit deux fois. L'occasion : la nuit d'hôpital, la salle d'attente, le matin d'après. Le commentaire : la promesse est « avec », pas « après » — la facilité vit dans la difficulté, elle ne vient pas à sa fin ; chercher la fin du tunnel épuise, chercher la facilité du jour nourrit. Le geste : la ligne du soir — « la facilité d'aujourd'hui est… » — une seule, précise, datée ; sept lignes se relisent le huitième jour.</p>
<h4>Entrée 2 — Ce qu'on ne peut pas changer</h4>
<p>L'extrait, idée d'Ibn al-Qayyim paraphrasée du Madārij : la patience a trois espèces — dans l'obéissance, dans l'abstention, dans l'épreuve — et celle de l'épreuve n'est pas l'absence de désir, c'est le désir tenu sans se briser. L'occasion : quand on veut tout résoudre ce soir, quand la nuit repasse la même liste. Le commentaire : nommer ce qui ne dépend pas de nous n'est pas une capitulation — c'est la mise en ordre qui laisse le sommeil revenir ; la douleur non nommée circule toute la nuit à la recherche d'une sortie. Le geste : la feuille pliée du soir — ce que je ne peux pas changer, écrit, plié, posé au même endroit chaque nuit.</p>
<p><strong>La douleur qu'on nomme dort ; celle qu'on garde fait des rotations nocturnes.</strong></p>
<p>Mehdi, 35 ans, préparateur en pharmacie hospitalière, a utilisé l'entrée un pendant les trois semaines de traitement de sa mère, et l'entrée deux les nuits où la liste tournait. La feuille pliée du soir a perdu son pouvoir au bout de dix jours — parce qu'elle ne portait plus rien : les points non changeables avaient une adresse, et les deux actions changeables avaient un matin.</p>`
    },
    {
      titre: "Amour",
      html: `<h4>Entrée 1 — Le don sans garantie</h4>
<p>L'extrait, idée d'Ibn ʿArabī paraphrasée : l'amour est le fond du monde — il se prouve par le don, jamais par le verbe ; aimer, c'est commencer à donner sans garantie de retour. L'occasion : quand on attend d'être aimé pour commencer à servir, dans le couple, la famille, la communauté. Le commentaire : celui qui donne conditionnellement n'aime pas encore — il négocie ; le don qui précède le retour est le seul qui rouvre les relations usées. Le geste : un service rendu chaque jour de la semaine sans annonce, sans signature — le thé posé, la course faite, la récrimination annulée.</p>
<h4>Entrée 2 — La déclaration quotidienne</h4>
<p>L'extrait, traduit : « C'est Toi que nous adorons » — la phrase récitée dix-sept fois par jour dans la Fatiha, souvent sans l'entendre. L'occasion : la prière du soir, quand les mots sont secs et le cœur las. Le commentaire : l'adoration est la forme humaine de l'amour pour Celui qui aime d'abord — la déclarer en conscience chaque soir répare plus vite que la reproche adressée au ciel. Le geste : redire la phrase lentement trois fois avant de se coucher, en la suivant mot à mot — une fois pour le sens, une fois pour l'engagement, une fois pour le cœur.</p>
<p><strong>L'amour qui attend sa récompense négocie ; l'amour qui commence par donner ouvre.</strong></p>
<p>Jeanne, 70 ans, ancienne couturière, a tenu la semaine de l'entrée un avec sa sœur de soixante-treize ans, en rupture depuis quatre ans sur un partage de maison. Le cinquième jour de services sans signature, sa sœur a laissé un message de quatorze secondes : « tu as encore cousu notre histoire ». Les entrées de cette armoire ne s'épuisent pas : celle-là, Jeanne la relit près du lit — complément de Soufisme sobre, voisine du lexique du cœur, et fidèle à la porte Approfondir où ce volume travaille.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 18 } });
  if (!before) throw new Error("livre 18 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 18 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 18 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
