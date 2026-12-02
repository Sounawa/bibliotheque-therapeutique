# L'Alchimie du Miroir — Version enrichie complète (30/11/2026)

Version reconstruite et enrichie de l'écosystème « L'Alchimie du Miroir » : un seul site,
une seule navigation, trois niveaux + la branche thérapeutique, avec design et typographie
de bout en bout. Prêt pour GitHub Pages sans étape de build (HTML/CSS purs).

## Contenu (v4 — tout est livré)

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : promesse, méthode en 4 phases (Fana, Tajalli, Munajat, Béance), accès aux 3 niveaux et à la thérapie |
| `niveau-1.html` | Initiation : paradoxe de la lecture, maîtres (Al-Ghazālī, Ibn al-Qayyim, Ibn ʿArabī), 5 règles d'or, 4 phases avec pratiques + journaux, programme 21 jours, pièges, glossaire |
| `niveau-2.html` | Approfondissement : Fatiha dialoguée (7 portes), trésors du Coran (versets-pivots), les 7 niveaux de l'écoute jusqu'au Taḥqīq, programme 8 semaines |
| `niveau-3.html` | Maîtrise : avertissement + table d'auto-évaluation verrouillée, Fana intensif (technique en 8 repères + signes avec garde-fous), Noms divins (7 semaines), dhikr du cœur, Jadhb/Wajd/Sukr, qiyām al-layl (séance nocturne chronométrée), programme 40 jours, glossaire |
| `therapie.html` | Voie thérapeutique : principes du Tadabbur thérapeutique, 5 applications cliniques, cadre 4 phases (4 × 10'), éthique du praticien, 11 protocoles A-K, annexes et ligne rouge |
| `css/style.css` | Système de design : palette nuit/or, grilles, versets RTL, tableaux, alertes, styles d'impression, responsive |
| `formations.html` | Le catalogue des 10 formations réelles du dépôt (musulman, musulman-professionnel, tout-public, pro-tout-public, parents ×2, parents d'enfants 7-11 ×2, enfants 9-12 ×2) — statuts vérifiables |
| `bibliotheque.html` | Les 26 livres en 4 collections (Tadabbur, Thèmes, Paroles de lumière, Murottal) |
| `protocoles.html` | Les 21 protocoles : 11 cliniques (A-K) + 10 spirituels (L-U) |
| `versets.html` | Le corpus : 57 versets-pivots en 50 thèmes, arabe intégral + traduction |
| `data/*.json` | Les 5 fichiers de données vérifiables (formations, livres, protocoles, versets, episodes) avec provenance |
| `formations/*.html` | Les 9 pages d'épisodes complets au long (128 épisodes rédigés : F2→F10) |

## Typographies

Chargées via Google Fonts (connexion au premier affichage) avec replis système :
- **Amiri** — versets arabes (RTL)
- **Cormorant Garamond** — titres
- **Inter** — texte courant

Sans connexion : replis Georgia/system-ui, le site reste entièrement lisible.

## Déployer sur GitHub Pages (2 minutes)

1. Créer le dépôt canonique (nom suggéré : `alchimie-du-miroir`).
2. Pousser ce dossier à la racine (ou dans `docs/`).
3. Settings → Pages → Source : branche `main`, dossier `/` (ou `/docs`).
4. L'ancien contenu : suivre la procédure `MIGRATION.md` du paquet de consolidation
   (git subtree des 7 dépôts, archives avec REDIRECT) — livrée séparément en Drive.

## Ce qui diffère des versions actuelles (l'audit du 30/11)

- Une navigation unique au lieu de 6 sites dispersés (hub, N1, N2, N3, thérapie, plateforme).
- Les « coquilles » connues sont corrigées (« nuveau », fragment Lead Magnets, durées incohérentes).
- Le verrou du Niveau 3 devient un élément de design visible (alerte + table d'auto-évaluation).
- Impression propre (`@media print`) pour une diffusion en feuilles de séance.
- Contenu réécrit en version propre et enrichie à partir du contenu réel audité (méthode
  4 temps, Fatiha dialoguée 1:5, Fana 55:26-27 + technique en 8 points, qiyām chronométré,
  protocoles A-K, ligne rouge éthique).

## Limites assumées

- Les fontes à la ligne assistent le rendu mais chargent depuis Google Fonts : pour un usage
  100 % hors-ligne, télécharger Amiri/Inter en local et ajouter des règles @font-face.
- Le contenu est une reconstruction fidèle et enrichie de l'audit réel — pas un clone
  bit à bit des anciens sites. Avant publication, relecture sourcière par le référent de
  l'équipe, comme déjà exigé pour les autres produits.
