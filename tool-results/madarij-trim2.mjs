import fs from 'fs';
const dir = '/home/z/my-project/tool-results/madarij-frag';
const edits = {
  '01.html': [
    ["Commence par pousser l'image de l'assiette un cran plus loin. Imagine ce mangeur qui ne regarde jamais son plat — et qui, chaque soir à table, se plaint d'être toujours affamé. Que demande-t-il ?", "Pousse l'image de l'assiette un cran plus loin : ce mangeur qui ne regarde jamais son plat se plaint, chaque soir, d'être toujours affamé. Que demande-t-il ?"],
    ["elle doutait de sa foi, alors que c'était sa méthode qui était vide.", "elle doutait de sa foi, alors que sa méthode était vide."],
    ["Dix minutes dans sa voiture garée, après le dépôt des enfants, avant le travail. Trois versets, rien de plus, avec une intention dite en arrivant.", "Dix minutes dans sa voiture garée, après le dépôt des enfants. Trois versets, rien de plus, une intention dite en arrivant."],
    ["soit le verrou ferme — il n'y a pas de troisième porte. Et remarque ce qui en découle, c'est contre-intuitif :", "soit le verrou ferme — il n'y a pas de troisième porte. Remarque ce qui en découle, contre-intuitif :"],
    ["Un verset d'abord, avec sa traduction et son adresse.", "Un verset d'abord, avec sa traduction :"],
    ["Une seule qualité, que les anciens nommaient l'assistance : être là quand ça parle.", "Une seule qualité, nommée l'assistance par les anciens : être là quand ça parle."]
  ],
  '02.html': [
    ["Fais-moi une question gênante, tu peux, je suis enregistré.", "Fais-moi une question gênante — je suis enregistré."],
    ["Et tu ne peux pas savoir laquelle tu feras demain sans poser quelque chose avant", "Tu ne peux pas savoir laquelle tu feras demain sans poser quelque chose avant"],
    ["Les anciens notaient qu'une niyya murmurée — la niyya, c'est l'intention, le pourquoi que tu portes à l'acte — met le corps", "Les anciens notaient qu'une niyya murmurée — c'est l'intention, le pourquoi que tu portes à l'acte — met le corps"],
    ["Mais voilà le point le plus délicat, et je le mets en garde-fou : invite ta vraie intention, pas ta meilleure fausse.", "Voilà le point le plus délicat : invite ta vraie intention, pas ta meilleure fausse."]
  ],
  '03.html': [
    ["si tu conduis, attends d'être à l'arrêt.", "si tu conduis, attends l'arrêt."]
  ],
  '04.html': [
    ["Reste une objection, la plus honnête : sept fois le même verset", "Reste une objection honnête : sept fois le même verset"],
    ["Beaucoup de biographies spirituelles commencent par une phrase de ce genre :", "Beaucoup de biographies spirituelles commencent ainsi :"],
    ["Quinze jours plus tard, il m'appelle : le premier verset", "Quinze jours plus tard, il appelle : le premier verset"]
  ],
  '06.html': [
    ["récitée lentement, avec des pauses entre les versets, la langue qui s'écoute elle-même.", "récitée lentement, des pauses entre les versets, la langue qui s'écoute elle-même."],
    ["Si maghrib est le chaos familial chez toi — les devoirs, la table, le petit dernier qui hurle — ne la choisis pas.", "Si maghrib est le chaos familial chez toi — les devoirs, la table, le petit dernier — ne la choisis pas."],
    ["vingt minutes en tout, toutes repoussées au dernier moment, jamais de présence. On a pris maghrib, la plus stable de ses horaires, et fait de elle l'ancre :", "vingt minutes en tout, toutes repoussées au dernier moment. On a pris maghrib, la plus stable de ses horaires, fait de elle l'ancre :"]
  ],
  '08.html': [
    ["Le fil des semaines à venir est un outil unique, retiens-le dès maintenant — les quatre questions du tadabbur", "Le fil des semaines à venir est un outil unique — les quatre questions du tadabbur"]
  ],
  '18.html': [
    ["Il parle des révisions, des fiches, du sommeil — puis, plus bas,", "Il parle des révisions, des fiches — puis, plus bas,"],
    ["L'accompagnante en face de lui ne répond pas par un verset. Elle ne se lève pas non plus. Elle pose une question — et cet épisode existe pour t'apprendre à poser celle-là.", "L'accompagnante ne répond pas par un verset, ne se lève pas. Elle pose une question — et cet épisode t'apprend à poser celle-là."],
    ["[Rappel des prérequis N3 : le guide tient le rituel", "[Rappel N3 : le guide tient le rituel"],
    ["Premier couloir : la peine ordinaire — le stress, les questions de sens, le chagrin qui marche encore, le deuil qui a son rythme. C'est ton corridor : l'écoute spirituelle y a sa place, et Madārij tout entier s'y tient.", "Premier couloir : la peine ordinaire — stress, questions de sens, chagrin qui marche encore. C'est ton corridor : l'écoute spirituelle y a sa place."],
    ["La peur qui, le matin, ne se décolle plus.", "La peur qui le matin ne se décolle plus."],
    ["Madārij y est un complément possible, jamais le premier médecin de garde.", "Madārij y est un complément possible, jamais le médecin de garde."],
    ["Ce couloir n'attend pas la semaine prochaine : il appelle le professionnel aujourd'hui, et la personne n'est jamais laissée seule avec l'annonce.", "Ce couloir n'attend pas la semaine prochaine : le professionnel aujourd'hui, et la personne n'est jamais laissée seule avec l'annonce."],
    ["même en riant, même à la troisième personne, même en « si tout s'arrêtait demain, ce serait une délivrance ». Un risque pour soi ou pour d'autres.", "même en riant, à la troisième personne, en « si tout s'arrêtait demain, ce serait une délivrance » — risque pour soi ou pour d'autres."],
    ["Le deuxième : les trois signes qui arrêtent tout protocole — des idées de mort, directes ou indirectes ; une perte de goût globalisée et durable ; un danger pour quiconque.", "Le deuxième : trois signes arrêtent tout — des idées de mort, directes ou indirectes ; une perte de goût durable et globale ; un danger pour quiconque."],
    ["tu orientes. Et quand le doute est là, demande directement", "tu orientes. Quand le doute est là, demande directement"],
    ["comme un exercice d'incendie. Tiens, celle-ci : « Ce que tu portes mérite mieux que moi. Restons en lien — mais parlons d'abord à quelqu'un dont c'est le métier. » Apprends-la par cœur. Elle doit sortir propre le jour où la main tremble.", "comme un exercice d'incendie : « Ce que tu portes mérite mieux que moi. Restons en lien — mais parlons d'abord à quelqu'un dont c'est le métier. » Apprends-la ; elle doit sortir propre le jour où la main tremble."],
    ["et l'appel au professionnel a été passé ce jour-là. Il a suivi une vraie prise en charge ; il va mieux ; plus tard, il a repris des lectures avec elle, en complément.", "et l'appel au professionnel est passé ce jour-là. Il a suivi une vraie prise en charge ; il va mieux ; plus tard, il a repris des lectures avec elle."],
    ["aurait pu briser à jamais.", "aurait brisée à jamais."],
    ["relecture. Et mémorise la phrase d'orientation :", "relecture. Mémorise la phrase d'orientation :"],
    ["appelle un professionnel — c'est la règle, pas l'exception.", "appelle un professionnel — la règle, pas l'exception."]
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
