/**
 * Kit animateur — documents vendus avec chaque masterclass.
 * Chaque masterclass est un produit AUTONOME vendable en direct (individuel ou groupe) :
 * deck de projection (SVG) + guide d'animation + livret participant + fiche logistique.
 */

import { MCDeckData, MCSeg, SegKind, segKind, stripTags, parseTC, fmtTC } from "./mc-slides";

const SEG_LABEL: Record<SegKind, string> = {
  pause: "Pause",
  pratique: "Pratique guidée",
  qna: "Questions-réponses",
  content: "Enseignement",
};

/** Tarif groupe : grille premium stockée en base (990 € / 1490 € selon la durée). */
function groupPrice(mc: MCDeckData): number {
  return mc.priceGroupe > 0 ? mc.priceGroupe : (mc.duration === 3 ? 1490 : 990);
}

function tcMinutes(t: string): number | null {
  return parseTC(t)?.minutes ?? null;
}

/** Détection du plan d'installation : 40 ou 30 jours si la méthode/promise/segments le disent, sinon 21. */
function planDays(mc: MCDeckData): "21" | "30" | "40" {
  const hay = `${mc.method} ${mc.promise} ${mc.segments.map((s) => s.title + " " + s.content).join(" ")}`;
  if (/40 jours|quarante jours/i.test(hay)) return "40";
  if (/\b30 jours\b|trente jours/i.test(hay)) return "30";
  return "21";
}

/* ─────────────────────── Guide de l'animateur ─────────────────────── */

function mdSeg(mc: MCDeckData, seg: MCSeg, i: number, n: number): string {
  const kind = segKind(seg.title);
  const mins = tcMinutes(seg.t);
  const script = stripTags(seg.content);
  const lines: string[] = [];
  lines.push(`### Séquence ${i + 1}/${n} — ${fmtTC(seg.t)} (${mins ?? "?"} min)`);
  lines.push(`**${seg.title}**`);
  lines.push(`*${SEG_LABEL[kind]} · séquence ${i + 1}/${n} — horaires en heures : la session va de 0 h 00 à ${mc.duration} h 00.*`);
  lines.push(`**Objectif du bloc :** ${seg.objective}`);
  if (kind === "pause") {
    lines.push("");
    lines.push(
      `- Chronomètre visible de tous, écran laissé sur la slide de pause.\n- Rien à expliquer : laissez le silence faire son travail.\n- Option : musique douce très basse.\n- À la reprise : un mot de transition, puis enchaînez sur le bloc suivant.`
    );
  } else {
    lines.push("");
    lines.push("**À transmettre (script d'animation) :**");
    lines.push("");
    lines.push(script);
    if (kind === "pratique") {
      lines.push("");
      lines.push(
        `- Dites les consignes AVANT de commencer, puis taisez-vous : vous guidez au rythme du groupe, par voix posée.\n- Circulez dans la salle si possible ; en visio, gardez 2-3 caméras repères.\n- Clôturez la pratique par 60 s de silence, puis demandez : « Qu'est-ce qui s'est passé, en un mot ? » (3 réponses max).`
      );
    }
  }
  return lines.join("\n");
}

export function guideAnimateur(mc: MCDeckData): string {
  const n = mc.segments.length;
  const clinical = ["coeur", "pro", "famille"].includes(mc.pillar) || /burn-out|tristesse|deuil|anxi/i.test(mc.title);
  const parts: string[] = [];
  parts.push(`# GUIDE DE L'ANIMATEUR`);
  parts.push(`## ${mc.title}`);
  parts.push(
    `**Voie :** ${mc.voie === "musulman" ? "musulmane (ancrage coranique et spirituel)" : "universelle (aucun prérequis religieux)"} · **Durée :** ${mc.duration} h en direct · **Public :** ${mc.audience}`
  );
  parts.push(`**Méthode mobilisée :** ${mc.method}`);
  parts.push(`\n> **Promesse de la session :** ${mc.promise}`);
  parts.push(
    `\n> **Horaires :** le déroulé ci-dessous est exprimé en **heures** — de 0 h 00 à ${mc.duration} h 00. « 1 h 35 → 1 h 50 » signifie « de la 96e à la 110e minute ». Chaque séquence affiche aussi sa durée en minutes entre parenthèses.`
  );
  parts.push(
    `\n## Votre rôle aujourd'hui\n\nVous n'êtes pas là pour « donner un cours » : vous transmettez une maîtrise. Trois postures à tenir :\n\n1. **Guider** — chaque bloc a un objectif clair : dites-le, déroulez le script, tenez le temps.\n2. **Faire pratiquer** — les blocs marqués « Pratique guidée » sont le cœur de la masterclass : les participants doivent PRATIQUER, pas écouter.\n3. **Encadrer** — aucune promesse médicale ; rappelez le cadre de sécurité ci-dessous.\n${
      clinical
        ? "\n## Cadre de sécurité (à rappeler à l'oral)\n\nCette masterclass accompagne un suivi médical ou psychothérapeutique, elle ne le remplace jamais. Si un participant exprime des idées noires, une anhédonie depuis plus de trois semaines ou un arrêt de travail prescrit : le médecin d'abord. Proposez un échange privé après la session.\n"
        : ""
    }`
  );
  parts.push(`\n## Avant la session\n\n- [ ] Deck de projection téléchargé (dossier deck/) et testé sur le vidéoprojecteur\n- [ ] Livrets participants imprimés (1 par personne) ou lien d'envoi numérique prêt\n- [ ] Chronomètre visible (téléphone en mode Ne pas déranger, posé sur la table)\n- [ ] Salle en arc de cercle / cercle selon la fiche logistique\n- [ ] Vous avez relu ce guide et chronométré une répétition\n`);
  parts.push(`\n## Déroulé minuté (${mc.duration} h)\n`);
  mc.segments.forEach((s, i) => {
    parts.push(mdSeg(mc, s, i, n));
    const next = mc.segments[i + 1];
    if (next) parts.push(`*Transition :* « ${next.title.replace(/^Pause.*/i, "nous allons faire une pause")} » — annoncez ce qui vient en une phrase.\n`);
  });
  parts.push(`\n## Après la session\n\n- Envoyez sous 24 h : le livret participant + vos réponses aux questions restées ouvertes.\n- Relancez le plan d'installation (21 ou 40 jours) à J+7 : c'est là que le produit fait ses preuves.\n- Recueillez 2-3 témoignages écrits (avec accord) : ce sont vos meilleurs arguments de vente.\n`);
  parts.push(`\n## Tarification\n\n- **Individuel (session privée 1:1)** : ${mc.price} €\n- **Groupe privé (jusqu'à 12 personnes)** : ${groupPrice(mc)} €\n- **Entreprise / institution** : sur devis (à partir de ${Math.round(groupPrice(mc) * 1.5 / 10) * 10} €)\n`);
  return parts.join("\n");
}

/* ─────────────────────── Livret du participant ─────────────────────── */

export function livretParticipant(mc: MCDeckData): string {
  const parts: string[] = [];
  parts.push(`# LIVRET DU PARTICIPANT`);
  parts.push(`## ${mc.title}`);
  parts.push(`*${mc.voie === "musulman" ? "Voie musulmane" : "Voie universelle"} · ${mc.duration} heures en direct*`);
  parts.push(`\n> ${mc.promise}`);
  parts.push(`\n## Ce que vous saurez faire à la fin\n`);
  mc.outcomes.forEach((o) => parts.push(`- [ ] ${o}`));
  parts.push(`\n## Votre programme\n\n*Horaires en heures — de 0 h 00 à ${mc.duration} h 00 ; la durée de chaque séquence est indiquée en minutes.\nPour chaque bloc : notez dans « Mes notes » ce que vous voulez garder, tester, écrire.*\n`);
  mc.segments.forEach((s) => {
    const kind = segKind(s.title);
    parts.push(`### ${fmtTC(s.t)} (${tcMinutes(s.t) ?? "?"} min) — ${s.title}`);
    parts.push(`*${SEG_LABEL[kind]}*`);
    parts.push(`**Ce que vous apprenez ici :** ${s.objective}`);
    if (kind !== "pause") {
      parts.push(`\nMes notes :\n\n\n\n`);
    }
  });
  const quoteSeg = mc.segments.find((s) => s.content.includes("<blockquote>"));
  if (quoteSeg) {
    const q = stripTags(/<blockquote>([\s\S]*?)<\/blockquote>/i.exec(quoteSeg.content)?.[1] ?? "");
    if (q) parts.push(`\n## La phrase à garder\n\n> ${q}\n`);
  }
  parts.push(`\n## Mes trois engagements (à écrire pendant la clôture)\n\n1. ________________________________\n2. ________________________________\n3. ________________________________\n`);
  parts.push(`\n## Ce que vous recevez après la session\n\n- Le plan d'installation (${planDays(mc)} jours) détaillé pendant la session`);
  mc.bonus.forEach((b) => parts.push(`- ${b}`));
  parts.push(`\n---\n\n*Bibliothèque Thérapeutique Sounawa — masterclass animée en direct. Ce livret accompagne la session, il ne remplace pas un avis médical.*`);
  return parts.join("\n");
}

/* ─────────────────────── Fiche logistique ─────────────────────── */

export function ficheLogistique(mc: MCDeckData): string {
  const pauses = mc.segments.filter((s) => segKind(s.title) === "pause").length;
  return `# FICHE LOGISTIQUE
## ${mc.title} — ${mc.duration} h en direct

### Matériel de projection
- Vidéoprojecteur HDMI 16:9 (les slides sont au format 1920×1080)
- Écran ou mur blanc, salle assombrissable
- Adaptateurs (USB-C / HDMI) ×2, rallonge secteur
- Ordinateur : notifications désactivées, deck **téléchargé en local** (pas de dépendance au réseau)
- Micro cravate + enceinte si groupe > 15 personnes

### Disposition de la salle
- **Présentiel :** arc de cercle ouvert (pas de rangées de fond) — les pratiques guidées demandent que vous voyiez chaque visage
- Coussins ou chaises sans accoudoirs, eau + thé à disposition
- Tableau ou paperboard + feutres (captage des questions)
- Chronomètre visible depuis votre place

### Timing
- Arrivée : **${mc.duration * 60 - 20} min avant H-0** — test projecteur, micro, deck
- Pauses prévues au programme : **${pauses} × 10 min** (respectez-les, elles sont projetées)
- Fin : à l'heure — la crédibilité d'une masterclass se joue sur la tenue du timing
- Rangement : 10 min après la sortie du groupe

### Variante visio (Zoom / Meet)
- Partage d'écran en 1080p minimum (les slides restent lisibles)
- Micro casque, caméra à hauteur des yeux
- Co-animateur recommandé pour la collecte des questions en chat
- Pratiques guidées : caméras ouvertes si le groupe est à l'aise, sinon audio seul
- Enregistrement : rien d'automatique — si vous décidez d'enregistrer, annoncez-le en ouverture et obtenez le feu vert du groupe

### Checklist
| Quand | Action |
|---|---|
| J-7 | Réserver la salle, confirmer les inscriptions, imprimer les livrets |
| J-1 | Répétition chronométrée complète avec le deck |
| H-1 | Tester le projecteur avec le deck téléchargé |
| H-0 | Accueillir, téléphones en silencieux, cadrage de sécurité |

### Impressions
- Livret participant × nombre d'inscrits (+3 de réserve)
- Feuilles A4 + stylos (les pratiques d'écriture sont dans le programme)

---
*Bibliothèque Thérapeutique Sounawa — kit animateur.*`;
}

/* ─────────────────────── Lisez-moi ─────────────────────── */

export function lisezMoi(mc: MCDeckData): string {
  return `KIT ANIMATEUR — ${mc.title.toUpperCase()}
Bibliothèque Thérapeutique Sounawa · masterclass ${mc.duration} h en direct

CONTENU DU KIT
──────────────
1. deck/              → toutes les slides de projection (SVG HD 1920×1080)
2. GUIDE-ANIMATEUR.md → votre script complet, bloc par bloc, avec objectifs et transitions
3. LIVRET-PARTICIPANT.md → à imprimer pour chaque inscrit
4. FICHE-LOGISTIQUE.md → matériel, salle, timing, variante visio

COMMENT UTILISER LE DECK
────────────────────────
Les slides sont des images SVG haute définition — elles s'ouvrent dans n'importe
quel navigateur (double-clic), en plein écran (F11), ou se glissent dans
PowerPoint / Keynote / Google Slides. Elles restent nettes sur tout rétroprojecteur
ou écran 16:9.

Ordre de préparation conseillé
──────────────────────────────
1. Lisez le GUIDE-ANIMATEUR en entier (une fois, calmement)
2. Testez le deck sur le projecteur réel
3. Imprimez les livrets participants
4. Répétition chronométrée la veille

VENDRE CETTE MASTERCLASS
────────────────────────
- Individuel (session privée 1:1) : ${mc.price} €
- Groupe privé (jusqu'à 12 personnes) : ${groupPrice(mc)} €
- Entreprise / institution : sur devis (à partir de ${Math.round(groupPrice(mc) * 1.5 / 10) * 10} €)
La masterclass est un produit complet et autonome : elle ne nécessite aucun
autre achat pour tenir sa promesse.

RAPPEL DE CADRE
───────────────
Contenu thérapeutique de soutien : il accompagne un suivi médical, il ne le
remplace jamais. Rappelez ce cadre à l'oral (guide, section dédiée).

Bibliothèque Thérapeutique Sounawa`;
}

/* ─────────────────────── Fiche de vente — multi-angles, multi-cibles ─────────────────────── */

/**
 * La masterclass est un produit AUTONOME vendable en direct — présentiel ou en ligne —
 * indépendamment des formations. Cette fiche donne les angles par cible et les arguments
 * pour vendre chaque masterclass comme un produit à part entière.
 */
export function ficheVente(mc: MCDeckData): string {
  const gp = groupPrice(mc);
  const devis = Math.round((gp * 1.5) / 10) * 10;
  const theme = mc.title.replace(/\s*[—–-]\s*.*$/, "").trim();
  const court = mc.duration === 3 ? "trois heures" : "deux heures";
  const parts: string[] = [];

  parts.push(`# FICHE DE VENTE`);
  parts.push(`## ${mc.title}`);
  parts.push(
    `*Produit autonome — ${court} en direct, présentiel ou visio. Cette masterclass se vend telle quelle, sans obligation de rien acheter d'autre.*`
  );

  parts.push(`\n## Le pitch de trente secondes (à dire, à écrire, à poster)\n\n> ${mc.promise} Méthode mobilisée : ${mc.method}. Vous repartez avec une pratique que vous savez mener seul et un plan d'installation daté — ${court} qui tient sa promesse seule.\n`);

  parts.push(`\n## Quatre cibles, quatre angles\n`);
  const angles = [
    {
      c: "1. Le particulier qui porte ce sujet",
      a: `Quiconque vit avec « ${theme.toLowerCase()} » — ou en voit la charge dans sa semaine — et veut une méthode, pas des généralités.`,
      p: `Angle de vente : « ${court} pour apprendre le geste exact, avec un protocole précis et un plan de ${planDays(mc)} jours ». Insistez sur le concret : il pratiquera EN séance, pas « après ».`,
      f: `Session privée ${mc.price} € (1 à 1, présentiel ou visio) — c'est l'offre d'entrée la plus facile à vendre.`,
    },
    {
      c: "2. Le proche qui veut offrir une méthode",
      a: `Parents, conjoints, amis : celui qui ne souffre pas lui-même mais voit quelqu'un s'enliser — ${mc.voie === "musulman" ? "et qui préfère un cadre spirituel" : "et qui cherche un cadre sans dimension religieuse"}.`,
      p: `Angle de vente : « offrez la séance » — carte cadeau, date choisie ensemble. Le kit participant envoyé après la session fait la preuve de la valeur.`,
      f: `Session privée offerte (${mc.price} €) ou mini-groupe famille ${gp} € jusqu'à 12 personnes — deux frères et une mère peuvent tenir sur une même session.`,
    },
    {
      c: "3. L'équipe, l'entreprise, l'institution",
      a: /burn-out|stress|travail|leadership|réussi/i.test(mc.title)
        ? `Équipes, managers, RH : QVT, prévention du risque d'épuisement, séminaires — cette masterclass sur « ${theme.toLowerCase()} » EST un atelier d'entreprise prêt à dérouler.`
        : `Entreprises et institutions dont les collaborateurs portent ce sujet (charge mentale, tensions, épreuves en équipe) : journées QVT, séminaires, prévention — la séance devient un atelier prêt à dérouler.`,
      p: `Angle de vente : un module de prévention clé en main — slides HD, livrets imprimables, plan de ${planDays(mc)} jours mesurable ; facturation simple, kit participant complet envoyé aux absents.`,
      f: `Sur devis à partir de ${devis} € ( demi-journée, jusqu'à 20 personnes, reporting de participation inclus ).`,
    },
    {
      c: "4. La communauté, l'association, le groupe informel",
      a: `Associations, mosquées${mc.voie === "musulman" ? "" : " / paroisses / maisons de quartier"}, cercles d'étude, groupes de parole : une soirée structurée au lieu d'une conférence débat.`,
      p: `Angle de vente : « faites VIVRE le sujet, pas seulement le discuter » — chaque participant pratique, repart avec son plan ; l'animateur local peut l'animer lui-même avec le kit complet.`,
      f: `Groupe privé ${gp} € — divisible entre participants, souvent financé par l'association.`,
    },
  ];
  for (const ang of angles) {
    parts.push(`### ${ang.c}`);
    parts.push(`**Qui :** ${ang.a}`);
    parts.push(`**${ang.p}**`);
    parts.push(`**Tarif conseillé :** ${ang.f}`);
    parts.push("");
  }

  parts.push(`\n## Présentiel ou en ligne — les deux variantes\n\n- **Présentiel :** salle en arc de cercle, pratiques d'écriture au calme, pauses réelles — la fiche logistique du kit liste tout le matériel. C'est la version la plus forte, recommandez-la quand c'est possible.\n- **Visio (Zoom/Meet) :** partage d'écran 1080p, caméras ouvertes pour les pratiques si le groupe y est à l'aise, co-animateur pour le chat ; le kit participant envoyé le lendemain à chacun fait proprement le suivi.\n- **Hybride :** un animateur dans la salle, un relais en ligne — idéal pour un groupe dispersé ; le deck est le même.\n`);

  parts.push(`\n## Les trois objections et leurs réponses\n\n1. **« C'est cher pour deux heures. »** — Deux heures DANS le sujet : un protocole complet pratiqué en direct, un plan de ${planDays(mc)} jours daté, un kit participant envoyé sous 24 h, et une session privée à votre rythme. Comparez au coût d'une semaine d'errance sans méthode, pas au tarif horaire.\n2. **« Je peux trouver ça gratuitement en ligne. »** — Vous trouvez du contenu ; ici vous repartez en ayant PRATIQUÉ, avec votre situation traitée par écrit et un plan mesurable. Le kit est le même que celui vendu aux animateurs : c'est un outil de travail, pas un souvenir.\n3. **« Je ne suis pas à l'aise en groupe. »** — La session privée existe pour ça : ${mc.price} €, 1 à 1, votre rythme, vos questions. Beaucoup démarrent seul puis rejoignent un groupe.\n`);

  parts.push(`\n## Ce qui différencie ce produit (à rappeler dans toute vente)\n\n- **Produit autonome** : il tient sa promesse seul — aucun autre achat nécessaire.\n- **Double voie** : même thème existe en jumelle ${mc.voie === "musulman" ? "universelle" : "musulmane"} — deux entrées, même exigence ; vendez la vôtre sans imposer l'autre.\n- **Kit complet inclus** : deck HD, script d'animation, livret, logistique — lisible en ligne avant l'achat, rien de caché.\n- **Plan d'installation** : daté et mesuré par écrit (21, 30 ou 40 jours selon la session) — le client VOIT sa progression.\n- **Cadre honnête** : aucune promesse médicale ; la session s'ajoute à un suivi, jamais elle ne le remplace.\n`);

  parts.push(`\n## Et les formations ?\n\nLa masterclass et la formation sont deux produits distincts : la masterclass est une séance complète autonome (${court}, un protocole, un plan) ; la formation est un parcours long multi-niveaux. Vendez la masterclass librement — et si un client veut continuer, ${mc.upsellFormation ? `la formation « ${mc.upsellFormationName ?? mc.upsellFormation} » prend le relais naturellement (${mc.upsellNote})` : "le parcours long de la bibliothèque prend le relais"} — sans jamais conditionner l'achat de l'un à l'autre.\n`);

  parts.push(`\n---\n\n*Bibliothèque Thérapeutique Sounawa — fiche de vente de la masterclass « ${mc.title} ». Prix indicatifs ajustables selon le contexte, jamais en dessous du plancher de qualité.*`);
  return parts.join("\n");
}

/* ─────────────────────── Tarifs affichés ─────────────────────── */

export const TARIFS = (mc: MCDeckData) => {
  const gp = groupPrice(mc);
  return [
    {
      key: "individuel",
      label: "Session privée",
      sub: "1 à 1, en présentiel ou en visio",
      price: `${mc.price} €`,
      detail:
        "Le format le plus proche : la masterclass intégrale à votre rythme, vos questions traitées en direct, kit participant complet envoyé après la session.",
    },
    {
      key: "groupe",
      label: "Groupe privé",
      sub: "jusqu'à 12 personnes",
      price: `${gp} €`,
      detail:
        "Famille, équipe, association, petit cercle d'amis : une seule session pour tout le monde, livrets imprimés inclus, date choisie ensemble.",
    },
    {
      key: "entreprise",
      label: "Entreprise & institution",
      sub: "sur devis",
      price: `dès ${Math.round(gp * 1.5 / 10) * 10} €`,
      detail:
        "QVT, séminaires, institutions éducatives : facturation, liste de participants, suivi dédié et livrables complets.",
    },
  ] as const;
};
