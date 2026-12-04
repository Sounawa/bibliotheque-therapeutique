/**
 * Task 3-L2 — Livre 14 : « La Prière — l'ancre » (Thèmes).
 * 5 chapitres = sommaire exact (cinq temps, préparation, présence,
 * rattrapage, bilan du soir). Renvoi final : porte Entrer.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Les cinq temps dans un emploi du temps moderne",
      html: `<h4>Cinq rendez-vous qu'on ne décale pas</h4>
<p>Idriss, 30 ans, développeur, a pris le problème à l'envers. Pendant deux ans, il a essayé de « trouver du temps » pour la prière dans son agenda — résultat : trois prières sur cinq, et une culpabilité chronique. La bascule a eu lieu quand il a cessé de chercher du temps et a traité les cinq temps comme cinq rendez-vous non décalables, au même titre que la réunion client du lundi. Personne ne décale un client sans conséquence ; le calendrier du croyant mérite la même rigueur.</p>
<p>La méthode : ancrer chaque prière sur un événement déjà stable de la journée, l'événement-secours qui ne bouge presque jamais. Le fajr s'attache au réveil — avant le téléphone, même dix minutes avant. Le dhuhr s'attache à la pause réelle : dix minutes assis ailleurs que devant l'écran du déjeuner. L'asr s'attache à la fin de la réunion de l'après-midi. Le maghrib s'attache au trajet du retour — un arrêt de dix minutes avant la maison. L'isha s'attache à la fin des écrans du soir. Un événement stable, une prière : la journée se tient sur cinq pieux.</p>
<p>Le test de la semaine suivante ne porte pas sur la perfection mais sur la tenue : combien de pieux ont tenu sans renégociation ? Idriss a écrit ses cinq ancres dans une note bloquée de son téléphone, juste sous l'agenda — l'agenda moderne contient enfin la colonne qui compte.</p>
<p><strong>La prière ne se glisse pas dans une journée : elle la tient, à condition d'avoir ses cinq pieux.</strong></p>
<p>Exercice : écris tes cinq ancres — un événement stable par prière. Colle la note là où tu regardes déjà. Sept jours sans renégocier plus d'un pieu.</p>`
    },
    {
      titre: "La préparation — l'ablution comme seuil, le vêtement posé la veille",
      html: `<h4>On n'entre pas comme on est sorti de la cuisine</h4>
<p>Sandrine, 42 ans, secrétaire médicale, convertie depuis trois ans, a découvert le seuil par l'eau. Pendant deux ans, sa prière se collait à la fin des journées : elle enchaînait les appels, les courses, la vaisselle, puis montait se prosterner avec la journée encore sur les épaules. Le changement n'est pas venu d'un discours mais d'un geste : traiter l'ablution comme un seuil, pas comme un rinçage.</p>
<p>Le seuil se traverse avec attention : l'eau sur les mains, le visage, les bras, la tête, les pieds — chaque passage annonce à l'eau comme au corps qu'on change d'étage. Sandrine a réduit de moitié le débit de son robinet pour ralentir le geste : quatre-vingt-dix secondes d'eau froide et lente valent mieux que dix secondes d'eau chaude distraite. On n'entre pas chez quelqu'un comme on est sorti de la cuisine.</p>
<p>Le second geste prépare le premier : le vêtement posé la veille, et le tapis déroulé avant de dormir. Le mécanisme est celui de toute habitude tenable : réduire le coût de départ. Une prière qui demande de chercher des habits propres à vingt-deux heures perd contre une prière qui n'a plus qu'une décision à prendre. Sandrine a posé sa tenue sur le dossier d'une chaise chaque soir pendant une semaine : au septième soir, le coût de départ était nul, et la prière de l'isha avait cessé de dépendre de la fatigue.</p>
<p><strong>L'ablution n'est pas une propreté d'avant la prière : c'est la frontière entre deux journées.</strong></p>
<p>Exercice : pendant sept jours, ralentis ton ablution à quatre-vingt-dix secondes, et pose vêtement et tapis la veille. Note le soir si le seuil a tenu.</p>`
    },
    {
      titre: "La présence — quand l'esprit vagabonde, les retours par le sens",
      html: `<h4>Le retour compte, pas l'absence</h4>
<p>Anas, 36 ans, chauffeur VTC, priait depuis l'enfance et a constaté un fait banal : son esprit partait au premier takbir et revenait au salam final, en passant par les courses du lendemain, le loyer et un conflit de famille. Il croyait être le seul. La présence en prière n'est pas l'absence de vagabondage — c'est la fréquence des retours. Et chaque retour est une répétition qui muscle l'attention, exactement comme une série compte malgré les pauses.</p>
<p>Les retours passent par trois portes sensorielles, à choisir et non à empiler. La porte de la voix : entendre sa propre récitation, mot après mot, la voix qui suit le texte. La porte du mouvement : sentir l'inclinaison et la prosternation, le front qui touche, les paumes qui posent — le corps est une corde qui ramène. La porte du lieu : fixer un point du tapis devant soi pendant toute la station debout. Une seule porte pendant deux semaines ; les trois en même temps, c'est trois pensées supplémentaires.</p>
<p>Le protocole d'Anas : la porte de la voix. Quand l'esprit part, pas de procès interne — juger le vagabondage est un second vagabondage. On revient par la voix, on reprend le verset là où la bouche s'était enfuie, et on continue. Il a compté ses retours pendant une semaine : de trente par prière, il est descendu à une douzaine. Le chiffre importe peu ; le protocole si.</p>
<p><strong>La présence ne se gagne pas en chassant les pensées : elle se construit retour après retour, comme une voiture se redresse coup de volant après coup de volant.</strong></p>
<p>Exercice : choisis UNE porte — voix, corps, ou point du tapis. Utilise-la exclusivement pendant quatorze jours. Ne juge jamais le départ ; compte seulement le retour.</p>`
    },
    {
      titre: "Le rattrapage des jours cassés",
      html: `<h4>La journée inversée n'est pas une défaite</h4>
<p>Khadija, 55 ans, agent hospitalier, fait des gardes de nuit depuis vingt ans. Ses jours cassés — la journée inversée, le sommeil en désordre, le réveil à dix-sept heures — faisaient la moitié de son mois, et la moitié de sa culpabilité. Le rattrapage s'organise comme un petit protocole de trois étapes, sans drame et sans perfectionnisme.</p>
<p>Première étape : compter sans se mentir. Les prières manquées se comptent à froid, sur un papier de poche : le chiffre exact, ni gonflé ni maquillé. Deuxième étape : rattraper à la première occasion, par deux quand elles sont arrivées ensemble, sans attendre la mythique « grande soirée de rattrapage » — le perfectionnisme est le meilleur allié de l'abandon total. Troisième étape : régler l'amont — le papier dans la poche de la blouse avec les heures de prière du service, l'alarme à dix-sept heures, le tapis qui reste déroulé près du lit pour la prière du réveil.</p>
<p>Khadija a compté un mardi : quatre manquées sur la garde du lundi. Elle les a rattrapées en deux fois, le mardi matin, avant son café et avant son sommeil. Le papier de poche a fait son service pendant trois semaines, puis n'a plus servi : le réglage de l'amont avait pris le relais. Le jour cassé reste un jour vécu — il se rattrape comme il s'est passé : concrètement, l'un après l'autre.</p>
<p><strong>Un jour cassé se rattrape par deux prières en deux fois, jamais par un discours sur soi.</strong></p>
<p>Exercice : ce soir, compte à froid les manquées de la semaine, note le chiffre exact sur un papier, et fixe les deux premiers créneaux de rattrapage — l'un avant ton prochain repas.</p>`
    },
    {
      titre: "Le bilan du soir, trois lignes",
      html: `<h4>Trois lignes pour régler demain</h4>
<p>Émile, 71 ans, retraité des Postes, a tenu pendant quarante ans le rituel le plus sobre de ce livre : trois lignes au coucher, dans un cahier d'écolier. Première ligne — combien tenues. Deuxième ligne — combien rattrapées ou manquées, chiffre sec. Troisième ligne — ce qui a aidé ou ce qui a manqué, une seule cause nommée. Trois lignes, une minute, pas un sermon sur soi.</p>
<p>La troisième ligne est la plus précieuse, parce qu'elle sert à autre chose qu'à la conscience : elle sert à demain. « Manqué l'asr — réunion qui a débordé » règle la réunion de demain (sortir cinq minutes avant). « Isha courte — je suis resté sur l'écran » règle l'écran de demain (fin des écrans à vingt-deux heures). « Fajr tenue — coucher à vingt-deux heures » confirme le réglage qui marche. Le bilan du soir est un tableau de bord, pas un tribunal : le tribunal fatigue, le tableau règle.</p>
<p>Émile relit son cahier le dernier jour du mois : dix minutes, trois colonnes. Les causes qui reviennent trois fois deviennent les réglages du mois suivant. Une seule cause par mois, traitée à fond — le reste attend. Quarante ans de ce rythme ont produit un homme dont personne n'a jamais vu la « discipline » : ils ont vu un cahier et une heure de coucher.</p>
<p><strong>Le bilan du soir ne juge pas ta journée : il règle celle de demain.</strong></p>
<p>Choisis un cahier ce soir et écris tes trois lignes ; un protocole par semaine suffit pour que le jour se tienne — c'est ainsi que ce livre se tient à la porte Entrer. Elle ne rêve pas d'une prière parfaite ; elle cherche une prière habitée, trois lignes à la fois.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 14 } });
  if (!before) throw new Error("livre 14 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 14 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 14 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
