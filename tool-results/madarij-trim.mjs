import fs from 'fs';
const dir = '/home/z/my-project/tool-results/madarij-frag';
const edits = {
  '06.html': [
    ["Une question délicate, et je la pose sans mépris parce que je me la suis posée longtemps.", "Une question délicate, et je la pose sans mépris."],
    ["— ou tes cinq moments où tu t'es assise en silence, si tu n'entres pas encore dans cette histoire —", "— ou tes cinq moments de silence assis, si tu n'entres pas encore dans cette histoire —"],
    ["c'est à peu près là où vit presque tout le monde.", "c'est à peu près là où vit tout le monde."],
    ["La prière mécanique n'est pas un scandale personnel, c'est une condition contemporaine — cinq rendez-vous par jour, dont chacun dure moins que le lancement d'une machine à laver. On finit tous par arriver au rituel comme on arrive à la salle de sport : présent, absent. La question n'est pas de s'en plaindre. C'est de savoir par quelle porte on reprend.", "La prière mécanique n'est pas un scandale personnel : c'est une condition contemporaine — cinq rendez-vous par jour, chacun plus court que le lancement d'une machine à laver. La question n'est pas de s'en plaindre : c'est de savoir par quelle porte on reprend."],
    ["Et je te promets, au bout de cet épisode, une méthode qui ne demande pas de tout refaire : une seule prière, la bonne — et tu verras les quatre autres changer.", "Je te promets une méthode qui ne demande pas de tout refaire : une seule prière, la bonne — et les quatre autres changeront."],
    ["La méthode de Madārij est, partout, une méthode par réduction.", "La méthode de Madārij est une méthode par réduction."],
    ["Ensuite, le choix de l'ancre, qui n'est pas anodin.", "Ensuite, le choix de l'ancre."],
    ["souvent fajr ou maghrib, pour des raisons humaines simples : le silence y est déjà présent.", "souvent fajr ou maghrib : le silence y est déjà présent."],
    ["Et voici l'ancrage, avec sa traduction :", "Voici l'ancrage :"],
    ["qui vient humble — c'est-à-dire petit, une fois par jour, bien faite, pas cinq fois en vitesse.", "qui vient humble — petit, une fois par jour, bien faite, pas cinq fois en vitesse."],
    ["Pourquoi une seule ancre suffit-elle ? Parce que la qualité est contagieuse. Une prière pleinement présente, chaque jour, trois à quatre semaines, change les propriétés des autres — parce qu'elle rappelle à ton corps et à ton cœur ce que la prière est quand elle EST. Ils ne peuvent plus tout à fait faire l'autre chose ensuite. Ce n'est pas magique, c'est répétitif au bon endroit : un levier où l'effort change la ligne.", "Pourquoi une seule ancre suffit ? Parce que la qualité est contagieuse. Une prière pleinement présente, chaque jour, trois à quatre semaines, rappelle à ton corps et à ton cœur ce que la prière est quand elle EST — et ils ne peuvent plus tout à fait faire l'autre chose ensuite. Ce n'est pas magique, c'est répétitif au bon endroit."],
    ["Il venait de faire la découverte qui change tout : il comparait pour la première fois entre deux états — la différence devenait visible.", "Il comparait pour la première fois entre deux états : la différence devenait visible."],
    ["Ta prière-ancre, choisie, récitée lentement chaque jour : une pause entre les versets, deux minutes assises après, sept jours consécutifs.", "Ta prière-ancre, récitée lentement chaque jour : une pause entre les versets, deux minutes assises après, sept jours."]
  ],
  '08.html': [
    ["Bienvenue au deuxième degré. Tu es ici parce que tu as tenu les vingt-et-un jours — ne prends ni orgueil ni modestie à cela : prends la conséquence.", "Bienvenue au deuxième degré — ne prends ni orgueil ni modestie d'avoir tenu les vingt-et-un jours : prends la conséquence."],
    ["On ne commence pas par « moi » — on commence par le texte, et on laisse le texte nous rejoindre.", "On ne commence pas par « moi » — on laisse le texte nous rejoindre."]
  ],
  '09.html': [
    ["Et si tu ne récites pas cette ouverture, garde le mécanisme : dans le rituel que tu connais — ou dans la littérature que tu aimes — repère le moment exact où tu cesses de décrire et commences à adresser. C'est presque toujours le plus beau moment du texte.", "Et si tu ne récites pas cette ouverture, garde le mécanisme : repère, dans ton rituel ou dans la littérature que tu aimes, le moment exact où tu cesses de décrire et commences à adresser."]
  ],
  '16.html': [
    ["Notre impatience à le remplir est ce qui ferme les bouches — et personne n'a jamais confessé quoi que ce soit sous la pression amicale d'un ange qui parle trop.", "Notre impatience à le remplir ferme les bouches — personne n'a jamais confessé sous la pression amicale d'un ange qui parle trop."]
  ],
  '18.html': [
    ["Il parle des révisions, des fiches, du sommeil — puis, plus bas, comme une remarque sur la météo :", "Il parle des révisions, des fiches — puis, plus bas, comme une remarque sur la météo :"],
    ["L'accompagnante en face de lui ne répond pas par un verset. Elle ne se lève pas non plus. Elle pose une question — et cet épisode existe pour t'apprendre à poser celle-là.", "L'accompagnante ne répond pas par un verset. Elle ne se lève pas. Elle pose une question — et cet épisode t'apprend à poser celle-là."],
    ["[Rappel des prérequis N3 : le guide tient le rituel, pas le sens. Aujourd'hui, l'épisode le plus sobre du parcours.]", "[Rappel N3 : le guide tient le rituel, pas le sens. Aujourd'hui, l'épisode le plus sobre du parcours.]"],
    ["Premier couloir : la peine ordinaire — le stress, les questions de sens, le chagrin qui marche encore, le deuil qui a son rythme. C'est ton corridor : l'écoute spirituelle y a sa place, et Madārij tout entier s'y tient.", "Premier couloir : la peine ordinaire — le stress, les questions de sens, le chagrin qui marche encore. C'est ton corridor : l'écoute spirituelle y a sa place."],
    ["Le corps ne suit plus : sommeil en miettes, repas oubliés, poids qui change.", "Corps en miettes : sommeil cassé, repas oubliés, poids qui change."],
    ["Trois points à graver.", "Trois points."],
    ["Le premier : orienter vers un professionnel n'est pas échouer — c'est exactement l'inverse. C'est réussir l'écoute, c'est reconnaître que la maison ne guérit pas tout.", "Le premier : orienter vers un professionnel n'est pas échouer — c'est réussir l'écoute : reconnaître que la maison ne guérit pas tout."],
    ["Le plus grand mal que font les accompagnants non formés n'est pas l'incompétence : c'est le maintien indu — prendre un cas lourd par attachement, par pitié ou par ambition discrète, et le retenir loin des soins.", "Le plus grand mal des accompagnants non formés n'est pas l'incompétence : c'est le maintien indu — retenir un cas lourd par attachement, par pitié ou par ambition discrète, loin des soins."],
    ["Devant l'un des trois, tu ne débattes pas, tu ne diagnostiques pas : tu orientes. Et quand le doute est là, demande directement — poser la question ne sème pas l'idée : elle mesure le danger.", "Devant l'un des trois, tu ne débattes pas : tu orientes. Et quand le doute est là, demande directement : poser la question ne sème pas l'idée, elle mesure le danger."],
    ["Elle a arrêté le protocole de séance, elle est restée avec lui jusqu'à ce que ses parents soient au courant, et l'appel au professionnel a été passé ce jour-là.", "Elle a arrêté le protocole, resté avec lui jusqu'à ce que ses parents soient au courant, et l'appel au professionnel a été passé ce jour-là."],
    ["Les couloirs ne sont pas une doctrine religieuse : toute tradition sérieuse d'accompagnement les connaît ; tu viens d'en recevoir la version de ta maison.", "Les couloirs ne sont pas une doctrine religieuse : toute tradition sérieuse d'accompagnement les connaît."],
    ["et range-les chacun dans un couloir, avec trois lignes de justification écrite. Fais relire tes trois décisions par un pair ou un référent.", "et range-les dans un couloir, chacun avec trois lignes de justification. Fais relire tes trois décisions par un pair."],
    ["justification écrite, relecture par un tiers.", "justification écrite, relecture."]
  ],
  '20.html': [
    ["Au vingt-cinquième kilomètre d'un marathon, un homme a cru que ça ne finirait jamais. Il a fini la course — et c'est la fin qu'il a pleurée, quand elle est venue. Cette image ne sort pas d'un livre de sagesse : elle est sortie, toute seule, d'une séance guidée par la structure que tu vas apprendre aujourd'hui.", "Au vingt-cinquième kilomètre d'un marathon, un homme a cru que ça ne finirait jamais. Et c'est la fin qu'il a pleurée, quand elle est venue. Cette image est sortie toute seule d'une séance guidée par la structure que tu vas apprendre aujourd'hui."],
    ["Quatre semaines, une personne réelle, quatre rendez-vous — consentement affiché des deux côtés, gratuité de la parole, aucune promesse de résultat.", "Quatre semaines, une personne réelle, quatre rendez-vous — consentement des deux côtés, gratuité de la parole, aucune promesse de résultat."],
    ["retiens-les comme un couloir avec cinq portes : le Seuil", "retiens-les comme cinq portes : le Seuil"],
    ["(une seule prescription — UNE, pas un plan de carrière)", "(une seule prescription — UNE)"],
    ["Si les noms arabes te sont étrangers, garde la forme : accueillir, nommer, apaiser, refléter, un pas. Cette architecture existe dans toutes les pratiques d'accompagnement sérieuses — on y a simplement mis les noms de ta maison.", "Si les noms arabes te sont étrangers, garde la forme : accueillir, nommer, apaiser, refléter, un pas — cette architecture existe dans toutes les pratiques d'accompagnement sérieuses."],
    ["Écrire protège l'honnêteté — contre les autres très rarement, contre toi-même toujours.", "Écrire protège l'honnêteté — contre toi-même surtout."],
    ["il appellerait ça conduire ; nous appelons ça traverser l'autoroute à vue basse, en convaincu. La relecture ne te surveille pas — elle te regarde conduire, et c'est très différent.", "il appellerait ça conduire ; nous, traverser l'autoroute à vue basse. La relecture ne te surveille pas — elle te regarde conduire."],
    ["Le stagiaire accompagne une personne « légère » en apparence : procrastination installée, passé dans une start-up qui l'a épuisée.", "Le stagiaire accompagne une personne « légère » : procrastination installée, passé dans une start-up qui l'a épuisée."],
    ["Le stagiaire sent l'attraction du grand discours de sens — et s'y retient. Structure.", "Le stagiaire sent l'attraction du grand discours — et s'y retient : structure."]
  ]
};
let fail = 0;
for (const [file, list] of Object.entries(edits)) {
  let s = fs.readFileSync(dir + '/' + file, 'utf8');
  for (const [oldStr, newStr] of list) {
    if (!s.includes(oldStr)) { console.log('MANQUE dans ' + file + ' : ' + oldStr.slice(0, 60) + '…'); fail++; continue; }
    s = s.replace(oldStr, newStr);
  }
  fs.writeFileSync(dir + '/' + file, s);
}
console.log(fail === 0 ? 'TOUT APPLIQUÉ' : fail + ' manques');
