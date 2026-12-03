import fs from 'fs';
const dir = '/home/z/my-project/tool-results/madarij-frag';
const edits = {
  '01.html': [
    ["tu lis la Fatiha — seulement la Fatiha — chaque jour", "tu lis la Fatiha — seulement elle — chaque jour"],
    ["« Ne méditent-ils pas profondément sur le Coran", "« Ne méditent-ils pas sur le Coran"],
    ["que nous faisons quand la lecture mécanique nous laisse creux", "que nous faisons quand la lecture mécanique laisse creux"]
  ],
  '02.html': [
    ["Tout le monde connaît cette phrase. Presque personne", "Tout le monde la connaît. Presque personne"]
  ],
  '04.html': [
    ["Monsieur Amine, soixante-huit ans, cinquante ans de lecture fidèle,", "Monsieur Amine, soixante-huit ans, cinquante ans de lecture,"]
  ],
  '06.html': [
    ["La question n'est pas de s'en plaindre : c'est de savoir par quelle porte on reprend.", "La question n'est pas de s'en plaindre : c'est de savoir par quelle porte reprendre."],
    ["cinq rendez-vous par jour, chacun plus court que le lancement d'une machine à laver.", "cinq rendez-vous par jour, plus courts que le lancement d'une machine à laver."]
  ],
  '18.html': [
    ["L'accompagnante ne répond pas par un verset. Elle ne se lève pas. Elle pose une question", "L'accompagnante ne répond pas par un verset, ne se lève pas. Elle pose une question"],
    ["Premier couloir : la peine ordinaire — le stress, les questions de sens, le chagrin qui marche encore.", "Premier couloir : la peine ordinaire — stress, questions de sens, chagrin qui marche encore."],
    ["Le deuxième : les trois signes qui arrêtent tout protocole, souverainement — des idées de mort, directes ou indirectes ; une perte de goût globalisée et durable ; un danger pour quiconque.", "Le deuxième : trois signes arrêtent tout — des idées de mort, directes ou indirectes ; une perte de goût durable et globale ; un danger pour quiconque."],
    ["et l'appel au professionnel a été passé ce jour-là.", "et l'appel au professionnel est passé ce jour-là."],
    ["n'est pas l'incompétence : c'est le maintien indu — retenir un cas lourd par attachement, par pitié ou par ambition discrète, loin des soins.", "n'est pas l'incompétence, c'est le maintien indu : retenir un cas lourd par attachement, pitié ou ambition, loin des soins."],
    ["tu orientes. Quand le doute est là, demande directement :", "tu orientes. Le doute ? Demande directement :"],
    ["Reviens à la salle. L'accompagnante a demandé directement.", "Reviens à la salle : l'accompagnante a demandé directement."],
    ["et range-les dans un couloir, chacun avec trois lignes de justification. Fais relire tes trois décisions par un pair.", "et range-les dans un couloir, avec trois lignes de justification chacun. Fais relire tes décisions par un pair."],
    ["ne transforme pas l'épisode en kit de diagnostic — tu gardes les couloirs, pas le cabinet.", "ne transforme pas l'épisode en kit de diagnostic — les couloirs, pas le cabinet."],
    ["Mémorise la phrase d'orientation : cette semaine, elle doit être disponible.", "Mémorise la phrase d'orientation : disponible cette semaine."]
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
