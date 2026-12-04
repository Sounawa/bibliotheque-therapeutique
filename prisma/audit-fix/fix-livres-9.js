const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "« Ton Seigneur ne t'a pas abandonné » (93:1-11) — après la nuit, le matin",
      html: `<h4>Après la nuit, le matin</h4>
<p>Khadija, 48 ans, bibliothécaire, divorce prononcé, appartement vide au deuxième mois, se réveille à 5 heures avec la même question : pourquoi ce silence ? La sourate 93 est née dans une saison pareille : la récitation suspendue, les moqueries autour — ton Seigneur t'a abandonné. Et la réponse jure par les deux heures qui encadrent toute vie : « Par le matin, et par la nuit quand elle couvre. Ton Seigneur ne t'a pas abandonné et Il ne t'a pas renié. »</p>
<p>La sourate déroule trois consolations, dans l'ordre : la fin sera meilleure que le commencement ; ton Seigneur va te donner et tu seras satisfait ; et la preuve rétroactive — « Ne les a-t-Il pas trouvés orphelins et ne t'a-t-Il pas recueilli ? » Le mécanisme est dans le temps des verbes : l'abandon se ressent au présent, le verset parle au passé. La nuit couvre, le matin vient, et la mesure du temps n'est pas la nôtre — la saison grise mesure tout au présent, et c'est là qu'elle ment. Khadija recopie la sourate à la main le premier dimanche, puis la relit debout à l'aube une fois par semaine ; l'acte paraît archaïque, il tient exactement la place du mensonge de 5 heures.</p>
<p>L'exercice s'appelle la preuve rétroactive : chaque semaine, une ligne au carnet — « la fin meilleure » déjà constatée, même minuscule. Semaine 2 : le dossier d'allocation enfin accepté. Semaine 5 : le silence du fils rompu par un message de trente mots. Semaine 9 : le premier sommeil sans réveil à 5 heures. La ligne ne prétend pas que tout va bien ; elle refuse la seule phrase que la saison grise dicte — « rien n'arrivera jamais ». La sourate tient exactement cette phrase en défaut, semaine après semaine, avec des preuves datées.</p>
<p><strong>L'abandon se ressent au présent ; le verset répond au passé — ne t'a pas abandonné : la nuit couvre, le matin vient, et la mesure du temps n'est pas la vôtre.</strong></p>`
    },
    {
      titre: "« Je ne me plains qu'à Allah de mon chagrin » (12:86) — la plainte portée",
      html: `<h4>La plainte a un destinataire</h4>
<p>Malik, 34 ans, technicien, père d'un garçon de six ans qu'il ne voit que les fins de quinzaine, a entendu toute une vie que « le croyant ne se plaint pas ». Le verset 12:86 lui donne le droit inverse : Ya'qub, les yeux blanchis de chagrin depuis des années, dit devant ses fils : « Je ne me plains qu'à Allah de mon chagrin et de ma douleur. » Il ne sèche pas ; il porte. La plainte n'est pas l'échec de la foi — elle reçoit ici un destinataire précis, et c'est tout l'art du verset.</p>
<p>La plainte portée évite deux impasses. La première : le refus de se plaindre, qui endurcit — la douleur non dite ne disparaît pas, elle s'installe sous le ton, puis sous le dos, puis sous les autres. La seconde : la plainte qui récrimine, qui boucle sur les hommes et sur la nuit — elle dépose partout et ne dépose nulle part ; Malik la connaît, les soirs où il rembobine le divorce jusqu'à 1 heure. Entre les deux, le verset trace le chemin : dire la douleur entière, mais à Celui qui en tient l'issue. Ya'qub ajoute : « je sais de la part d'Allah ce que vous ne savez pas » — la plainte ne nie pas le sens, elle l'attend.</p>
<p>L'exercice tient en une phrase par jour, à voix basse, en se tournant vers Allah : la douleur nommée précisément — le dîner servi pour deux, la chambre rangée qui reste rangée, le dimanche de quinzaine qui se remplit pour ne pas se voir vide. Malik écrit la même phrase au carnet, datée. Au bout de trois semaines, les phrases raccourcissent d'elles-mêmes : la douleur déposée chaque jour cesse de se redéposer dans les conversations, dans le plafond, dans le volant.</p>
<p><strong>La tristesse n'est pas un échec de foi ; le verset ne l'interdit pas, il lui donne un destinataire — et la douleur déposée cesse de se déposer partout ailleurs.</strong></p>`
    },
    {
      titre: "Les invocations de détresse",
      html: `<h4>Deux invocations qui tiennent dans la poche</h4>
<p>Laura, 29 ans, chargée de communication, s'effondre dans le métro bondé avant une présentation qui dérape depuis trois semaines. La détresse ne lit pas les longues pages : elle demande deux phrases courtes, connues, transmises pour elle — et une règle de moment, qui vaut plus que les phrases.</p>
<p>La première est l'invocation de détresse la plus transmise, celle de l'homme avalé par la nuit, au fond de son ventre de poisson : « La ilaha illa anta, subhanaka, inni kuntu mina z-zalimin » — pas de divinité si ce n'est Toi, gloire à Toi, j'ai été parmi les injustes. Elle déplace la détresse de l'horizon — tout, toujours, personne — au point : une faute nommée, un recours nommé. On la prononce assise ou adossée, à voix basse, trois fois. La seconde est plus courte : « Hasbuna llahu wa ni'ma l-wakil » — Allah nous suffit, et Il est le meilleur garant — la phrase de ceux qui repartaient à deux contre une armée, dite quand le rapport de force s'affiche et qu'on doit marcher quand même.</p>
<p>L'exercice de poche : les deux invocations écrites sur un papier plié, dans le portefeuille — pas dans le téléphone ; le téléphone est la porte de la détresse, pas son secours. Au moment précis de la montée, pas après : le métro, la salle avant la réunion, l'escalier du planning. Trois fois la première, une fois la seconde, puis trois expirations longues, et seulement ensuite l'action suivante. Laura note au carnet les montées et les descentes pendant deux semaines : la détresse ne disparaît pas ; elle cesse d'avoir le dernier mot sur la journée — et c'est tout ce que la règle promet, qui est déjà beaucoup.</p>
<p><strong>L'invocation de détresse est courte parce que la détresse ne lit pas les longues pages : deux phrases, trois fois, au moment de la montée — pas après.</strong></p>`
    },
    {
      titre: "Une lecture, une marche, un appel, une phrase le soir",
      html: `<h4>Quatre ancrages pour la saison grise</h4>
<p>Mustapha, 64 ans, retraité des chemins de fer, veuf depuis onze mois, a cessé de se raconter qu'un matin « ça irait » : la saison grise ne se pense pas dehors, elle se porte. Quatre ancrages quotidiens tiennent les semaines qui ne veulent pas passer — chacun avec son heure fixe, chacun minimum, aucun exigeant la force dont il ne dispose pas.</p>
<ul>
<li>Une lecture : dix minutes du même passage chaque matin, même lieu — un passage connu, pas un nouveau. La répétition stabilise quand la nouveauté épuise.</li>
<li>Une marche : vingt minutes, même heure, itinéraire fixe. Le corps sort avant que la tête ait voté ; l'itinéraire connu économise les décisions, et les décisions sont ce qui manque le plus en saison grise.</li>
<li>Un appel : une personne nommée, dix minutes, un rendez-vous quotidien ouvré. Il faut le demander aux gens — c'est un service à leur rendre, pas un fardeau à leur imposer. Mustapha appelle son ancien collègue Brahim à 11 heures ; les jours où Brahim ne répond pas, le message de dix secondes compte comme appel.</li>
<li>Une phrase le soir : une ligne écrite avant de dormir — la vérité courte du jour, même si elle est plate. « Rien ce soir » est une entrée valide.</li>
</ul>
<p>La règle d'installation : les quatre le premier jour sont l'échec assuré. La marche d'abord, une semaine ; puis la lecture ; puis l'appel ; puis la phrase. Un ancrage par semaine, tenu, vaut mieux qu'un système complet abandonné le douzième jour. Le baromètre est simple : compter les ancrages faits chaque soir — quatre croix au maximum, jamais de note sur la qualité ; le comptage pousse, la note juge et démotive. Mustapha tient trois croix en moyenne ; les semaines à quatre croix arrivent sans qu'il les décide, et c'est comme cela qu'on reconnaît que la pente remonte.</p>
<p><strong>Les quatre ancrages ne guérissent rien et ne le prétendent pas ; ils tiennent la place jusqu'à ce que la saison passe — et la saison passe plus droit quand la place est tenue.</strong></p>`
    },
    {
      titre: "Quand consulter devient un acte de dignité",
      html: `<h4>L'acte de dignité</h4>
<p>Éric, 47 ans, comptable, saison grise depuis huit mois, a une objection précise : « je n'ai pas besoin d'un psychologue, j'ai besoin que ça passe ». Ce chapitre répond sans métaphore : quand consulter devient un acte de dignité. La foi accompagne un suivi, elle ne le remplace pas ; confier son âme à qui a été chargé de la soigner est aussi un usage du remède que confier son corps à qui le répare.</p>
<p>Trois signaux concrets, sans interprétation. Le premier : une tristesse présente tous les jours depuis plus de deux semaines, sans rémission matinale — le matin ne desserre plus rien. Le deuxième : le sommeil, l'appétit ou le travail se dérèglent au point que les tâches simples ne se font plus — les dossiers s'empilent, la vaisselle attend, les couloirs du matin deviennent une négociation. Le troisième s'impose dans la journée même : des pensées de mort ou de se faire du mal qui reviennent — médecin ou clinicien d'abord, ce soir, pas le mois prochain. Éric franchit le seuil au deuxième signal ; la consultation n'efface pas sa foi, elle lui donne un second étage, et la première nuit complète depuis des mois arrive dix jours après.</p>
<p>Ce qui continue à côté : les ancrages du chapitre précédent, les invocations, les versets relus — à leur place, pas à celle du suivi. Les proches reçoivent une phrase simple : « je suis suivi, continue de m'appeler » — la dignité est là : on nomme ce qui se soigne au lieu de le maquiller. Dans le parcours : ceci est la porte Assainir, pendant du Deuil familial — un chapitre par semaine, rien à demander que de continuer.</p>
<p><strong>Aller consulter n'est pas douter de Dieu ; c'est utiliser le remède posé dans Sa création — et nommer ce qui se soigne est le premier acte de dignité d'une saison grise.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 9 } });
  if (!old) throw new Error("livre 9 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 9 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 9 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
