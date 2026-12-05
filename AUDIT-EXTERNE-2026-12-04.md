# AUDIT EXTERNE COMPLET — Bibliothèque Thérapeutique Sounawa

**Date :** 04/12/2026 · **Périmètre :** totalité du produit (contenu, interface, technique, commerce) · **Posture :** cabinet externe neutre, sans complaisance.

**Méthode :** 4 audits parallèles indépendants (masterclass / bibliothèque / corpus / interface-technique) + vérification en navigateur réel (desktop 1280px, mobile 390px) + requêtes directes sur la base de données. Aucune modification effectuée pendant l'audit.

---

## 1. SYNTHÈSE EXÉCUTIVE

### Note par domaine

| Domaine | Note | Verdict |
|---|---|---|
| Contenu masterclass (52) | **8/10** | Rédigé, incarné, minuté au près ; pénalisé par des promesses de livraison non honorables |
| Contenu bibliothèque (livres, séances, maladies) | **8/10** | 52 livres complets lisibles en ligne, différenciation voie réelle et vérifiée |
| Formations (10 · 176 épisodes) | **7,5/10** | Épisodes sains, zéro troncature ; 1 donnée de structure corrompue (F2) |
| Podcast (4 · 121 épisodes) | **7/10** | Vrais scripts scénarisés ; champ meta incohérent sur ~50 % du corpus |
| Protocoles (54) | **6,5/10** | Déroulés complets et exécutables ; **la liste fantôme du protocole V persiste** |
| Interface & navigation | **7/10** | SPA solide, responsive propre ; bugs visibles par le client (recherche) |
| Robustesse technique | **6/10** | Vues de détail sans gestion d'erreur, injection HTML non sanitizée |
| **Vente & monétisation** | **2/10** | **Le tunnel de vente est un cul-de-sac : aucun paiement, aucun e-mail, aucun back-office** |
| Confiance & juridique | **3/10** | Promesses replay/PDF non tenables, ni mentions légales, ni CGV, ni RGPD |

### Verdict global

**Le contenu est au niveau. Le produit n'est pas vendable en l'état.**

~85 % du corpus audité est sain : contenus rédigés spécifiquement (pas de générique de masse), différenciation musulman/universel réelle et documentée (vérifiée verbatim sur les paires), timing de masterclass irréprochable (0 trou/0 chevauchement sur 431 segments), livres 52/52 complets lisibles en ligne, déroulés de protocoles exécutables par un thérapeute réel.

Mais trois blocages empêchent la mise sur le marché : **(1)** impossible d'encaisser un paiement ni de suivre une réservation, **(2)** les fiches masterclass promettent des livrables (replay 30 jours, PDF) qui n'existent nulle part, **(3)** des bugs visibles par le client subsistent dans la recherche et quelques compteurs faux.

---

## 2. ÉTAT DES LIEUX CHIFFRÉ (inventaire vérifié en base)

| Entité | Compte | État |
|---|---|---|
| Podcasts | 4 shows · 121 épisodes | Scripts réels, min 3 514 car |
| Formations | 10 · 176 épisodes | 0 tronqué, 0 épisode maigre, 0 doublon |
| Masterclass | 52 (26+26) · 431 segments | ~2 772 mots de script/MC · 23–40 slides/MC |
| Livres | 52 (26+26) | 52/52 avec chapitres complets (moy. 8,94 chap., ~29 400 car/livre) |
| Séances | 48 (24+24) | Paires 100 % valides, réécrites (pas des clones) |
| Protocoles | 54 (21 mus + 21 uni + 6 ados + 6 enfants) | 54/54 déroulé rempli (5,1 phases, 1 173 car/phase) |
| Versets | 111 | Arabe 100 %, 0 doublon |
| Maladies | 27 | Arabe 27/27, remèdes actionnables |
| Cartes | 46 | Champs 100 % remplis |
| Articles | 16 | Routed dans toute la SPA |
| Leads masterclass | 2 (table McLead) | **Aucune interface pour les lire** |

---

## 3. CONSTATS PAR DOMAINE

### A. MASTERCLASS — le produit commercial (52)

**Ce qui est au niveau (vérifié) :**
- **Le contenu intégral est lisible dans l'interface** : programme minuté complet (8–10 segments, de 00:00 à 2h/3h) en accordéons avec contenu intégral + écoute TTS par segment. La plainte « je ne vois que 0 à 2 minutes » n'est plus vraie dans l'interface actuelle — le contenu complet est rendu.
- **Le deck de projection est lisible à l'écran** : mode projection plein écran testé au navigateur — 33 slides pour « Anxiété : la Présence apaisante », navigation clavier, notes animateur (touche N), plein écran, charte or/noir premium. Le ZIP reste proposé en plus, il n'est plus la seule porte d'accès.
- **Réponse à la question « seulement 23 slides ? »** : le nombre est dynamique — minimum 23 (1 seule MC), maximum 40, **moyenne 28,8 slides pour les 2 h et 32,4 pour les 3 h**. 16 types de slides. Pour un format 2-3 h en présentiel, c'est dans la norme du marché (une slide/3-4 min).
- **Charte graphique vérifiée** : voie musulmane or (#D9B356/#C9A227) sur fond sombre, voie universelle terracotta (#E8A184/#D97E5E), losanges signature — cohérente avec la charte de rédaction, rendu premium à l'écran (constaté par capture).
- Timing des 431 segments : enchaînement exact, 0 trou, 0 chevauchement, fin à 2h00/3h00 pile.
- Différenciation des jumelles réelle (comparaison verbatim : mécanismes différents, citations différentes, outcomes 100 % différents).
- Prix cohérents : 120 € (2 h) / 180 € (3 h), groupe 990/1 490 €, aucun 0.

**Ce qui n'est PAS au niveau :**

| # | Problème | Gravité |
|---|---|---|
| A1 | **Promesses de livraison non honorables** : 46/52 masterclass promettent « Le replay de la session… » et 42/52 des fichiers « (PDF) » — aucun replay, aucun PDF, aucun envoi n'existe dans le code. Un client qui paie 120 € n'obtient pas ce que la fiche annonce. | **CRITIQUE** |
| A2 | **« Parité complète » fausse** : l'UI affiche « les mêmes thèmes existent dans les deux voies », mais 2 MC n'ont pas de jumelle (`mc-ramadan-preparer-son-coeur`, `mc-stress-au-travail-sakina`). | MAJEUR |
| A3 | **Bug livret 21/40 jours** : l'heuristique `/40/.test(method)` fait écrire « plan de 21 jours » au livret de 2 masterclass qui sont des plans de 40 jours (habitudes-baraka, dhikr-du-coeur). | MAJEUR |
| A4 | Kit animateur = Markdown + SVG générés dans le navigateur. Aucun export PowerPoint/PDF natif, rien d'hors-ligne. Acceptable pour l'animateur équipé, insuffisant pour un client entreprise qui demande un livrable. | MAJEUR |
| A5 | Boilerplate récurrent : 1 phrase identique dans 20 MC universelles, hadith copié ×5, « replay 30 jours » ×5. | MOYEN |
| A6 | Structure inégale : 14/52 sans segment Q&R ; 6/52 sans pause (la fiche logistique affichera « Pauses prévues : 0 »). | MOYEN |
| A7 | 54 images de couverture `.png` qui sont des JPEG renommés, format 4:3 pour un produit de projection 16:9. | MOYEN |
| A8 | « Demander un devis » (entreprise) enregistre un lead `format="groupe"` : indistinguable d'une réservation groupe. | MINEUR |
| A9 | Coquille mc-kit.ts L202 : « aucune autre **purchase** » (anglicisme dans un document vendu). | MINEUR |

### B. BIBLIOTHÈQUE — livres, séances, maladies, cartes

**Ce qui est au niveau (vérifié) :**
- **Livres : 52/52 complets et lisibles en ligne** (lecteur avec sommaire cliquable, navigation précédent/suivant) — 0 livre vide, 0 livre invisible, statut « livré » partout. La plainte « 26 livres, ils sont inexistants » est résolue : il y en a 52, avec contenu intégral.
- Jumelles livres **réécrites, pas des clones** : protagoniste différent (Karima tadabbur vs Claire lecture lente), mécanismes différents, exemples séculiers côté universel.
- **Séances : 48 (24+24), 0 orphelin, réécriture réelle** (Jaccard ~0,25) ; **0 fuite religieuse dans les 24 séances universelles** (scan exhaustif Allah/dhikr/Coran/ruqya → 0 hit).
- **Maladies : la vue affiche correctement** le gras et les retours à la ligne (testé au navigateur : 0 balise visible dans l'onglet maladies). Arabe 27/27. Remèdes actionnables (protocole nommé + dose + fréquence).
- Cartes 46 : champs 100 % remplis, garde-fous cliniques réels.

**Ce qui n'est PAS au niveau :**

| # | Problème | Gravité |
|---|---|---|
| B1 | **BUG VISIBLE PAR LE CLIENT** : `api/search/route.ts` renvoie le résumé des livres **brut** (`snippet: l.resume`) alors que les 9 autres entités passent par le nettoyage `snippet()`. **Confirmé au navigateur : chaque résultat de recherche « Livre » affiche `<strong>Sommaire :</strong>` en toutes lettres.** C'est l'origine la plus probable des balises vues par le propriétaire. | **CRITIQUE (fix 10 min)** |
| B2 | Cartes : aucun champ `voie` — les 46 cartes sont 100 % musulmanes (versets, wuḍū'). Un non-musulman naviguant la cartographie ne trouve rien pour lui. | MAJEUR |
| B3 | Vocab TCC quasi absent du corps des séances (3/24 mus, 4/24 uni) : la promesse « les quatre thérapies » repose entièrement sur les protocoles reliés. | MOYEN |
| B4 | `Prose` (rendu de tout le contenu long) injecte le HTML sans sanitization — le contenu interne est propre aujourd'hui, mais aucune protection si une donnée importée est contaminée (XSS stockée). | MOYEN (technique) |
| B5 | Écart de volume systématique : livres musulmans ~20 % plus longs que leurs jumelles universelles (ex. 39 341 vs 22 714 car). | MINEUR |

### C. FORMATIONS (10 · 176 épisodes)

**Au niveau :** 176/176 épisodes complets (moy. ~2 200 car), 0 tronqué, 0 doublon, réécritures F5/F6 et F9/F10 confirmées saines (overlap 7 % et 16 %). Programme lisible en ligne avec progression. Section « stratégie de vente » (3 angles/cibles) présente dans chaque formation — conforme à la demande « les formations sont une autre stratégie avec plusieurs angles ».

| # | Problème | Gravité |
|---|---|---|
| C1 | **F2 : JSON `levels` corrompu** — le niveau N1 annonce `01, 03, 03, 04…08` : l'épisode 02 « Les 5 minutes qui tiennent une semaine » est absent de la structure, 03 dupliqué. La table des épisodes est correcte ; c'est la donnée de structure qui est polluée. | MAJEUR |
| C2 | Overlap F9/F10 épisode 1 à 16 % (au-dessus de la fourchette 1-11 % des paires réécrites). | MINEUR |

### D. PODCAST (4 shows · 121 épisodes)

**Au niveau :** 4 vraies bibles de show, scripts scénarisés avec didascalies (vérifiés verbatim sur les 4 shows), 0 script < 1 000 car.

| # | Problème | Gravité |
|---|---|---|
| D1 | **Champ `meta` incohérent sur ~50 % du corpus** : 36/121 épisodes vides + 23 réduits à « 10 min ». Seuls ~10 épisodes portent une vraie métadonnée thérapeutique. | MOYEN |
| D2 | Les 4 shows sont 100 % « voie musulmane » : aucune dimension universelle dans les podcasts (assumable stratégiquement, mais à assumer explicitement). | MINEUR |

### E. PROTOCOLES (54)

**Au niveau :** 54/54 avec déroulé complet (273 phases, 5,1 phases/protocole, corps moyen 1 173 car), verbatims prêts à lire, durées, gestion des cas limites. Paires 54/54 valides. UI : timeline minutée rendue en HTML, recherche dans les phases.

| # | Problème | Gravité |
|---|---|---|
| E1 | **LE PROTOCOLE V GARDE SA LISTE FANTÔME** (le défaut signalé deux fois par le propriétaire) : le matériel exige « **liste écrite des 3 signaux d'arrêt propres au participant** », mais aucune des 6 phases ne fournit ni ne fait construire cette liste. Son jumeau A fournit la liste complète. Le grep « la liste » ne le voit pas car la liste n'est mentionnée que dans le champ materiel. | **CRITIQUE (déjà signalé, non corrigé)** |
| E2 | 27/54 protocoles sans verset (V…AQ, AD4-6, EN4-6) — cohérent avec la voie universelle, mais à assumer comme design plutôt qu'à laisser ambigu. | MINEUR |
| E3 | Fallback UI « 48 protocoles » pendant le chargement (54 réels). | MINEUR |

### F. CORPUS — versets, articles

| # | Problème | Gravité |
|---|---|---|
| F1 | Versets : taxonomie fragmentée — 74 thèmes pour 111 versets, 58 thèmes à entrée unique. Le filtre par thème n'a aucune valeur de navigation. | MOYEN |
| F2 | 10/16 articles sans lede (les pages Niveau d'Alchimie visibles depuis les formations). | MINEUR |
| F3 | Versets 100 % coraniques : aucune alternative séculaire pour la voie universelle (même constat que D2/B2 — la couverture universelle s'arrête aux masterclass/livres/séances/protocoles). | MOYEN (stratégique) |

### G. INTERFACE & NAVIGATION (testée au navigateur)

**Au niveau :** 15 vues toutes fonctionnelles, nav desktop + Sheet mobile, aiguillage interactif (arbre v3) dont tous les liens vers la base ont été vérifiés, recherche globale sur 10 tables, skeletons systématiques, responsive mobile-first vérifié à 390px (aucun débordement horizontal), footer sticky vérifié (colle au bas de l'écran sur page courte, poussé naturellement sur page longue), lint vert.

| # | Problème | Gravité |
|---|---|---|
| G1 | **Vues de détail sans gestion d'erreur** : après un échec réseau, « Épisode/Formation/Masterclass introuvable » s'affiche alors que le contenu existe — et sans bouton Réessayer (6 vues concernées). | MAJEUR |
| G2 | **Recherche : les hits ne routent pas vers l'élément** — cliquer un protocole ouvre la liste, pas le protocole (openId existe pourtant dans le modèle de navigation). 6 entités concernées. | MAJEUR |
| G3 | Pas de bascule de voie globale ni persistée : le choix musulman/universel est réinitialisé à chaque changement de vue (4 vues ont chacune leur état local). | MAJEUR (UX double audience) |
| G4 | PodcastShow et Formation non indexés dans la recherche (pas de champ `search`) : chercher « Madārij » ne retourne pas le show. | MOYEN |
| G5 | `viewportFit: "cover"` manquant → les safe areas iOS du footer/player sont inopérantes sur iPhone avec encoche. | MOYEN |
| G6 | Lecture TTS tronquée silencieusement à ~38 000 caractères (cap 40 chunks) sur les épisodes longs, sans avertissement. | MOYEN |
| G7 | Recherche soumise uniquement par Enter (pas de bouton, pas de live). | MINEUR |

### H. TECHNIQUE & SÉCURITÉ

| # | Problème | Gravité |
|---|---|---|
| H1 | `JSON.parse` non protégé dans les routes masterclass → un JSON invalide en base casse toute la liste en 500. | MAJEUR (fragilité) |
| H2 | `/api` contient un « Hello, world! » résiduel sans try/catch. | MINEUR |
| H3 | Lint cosmétique : ~20 règles clés désactivées (`no-explicit-any`, `no-unreachable`…) + `typescript.ignoreBuildErrors: true` — le build n'attrape plus rien. | MOYEN (dette) |
| H4 | Couplage fragile : `PodcastEpisode.showId == slug` (fonctionne car seedé ainsi) ; `db.ts` logge chaque requête SQL (bruit de prod). | MINEUR |
| H5 | `examples/websocket` mort : socket.io absent de package.json, erreur de syntaxe dans le frontend d'exemple. | MINEUR |
| H6 | ~45 composants shadcn importés jamais utilisés (poids mort). | MINEUR |

### I. VENTE, CONFIANCE, JURIDIQUE — le chantier manquant

| # | Problème | Gravité |
|---|---|---|
| I1 | **Aucun paiement** : ni Stripe ni autre PSP. Les prix (120 €–1 490 €) sont affichés partout, aucun encaissement possible. | **BLOQUANT POUR VENDRE** |
| I2 | **Aucun e-mail transactionnel** : un lead McLead est stocké en base sans confirmation au client ni notification au porteur du projet. | **BLOQUANT POUR VENDRE** |
| I3 | **Aucun back-office** : les 2 leads en base ne sont lisibles nulle part (aucune route GET, aucune auth). | **BLOQUANT POUR VENDRE** |
| I4 | **Aucune auth utilisateur** : next-auth est dans package.json mais zéro code — pas de compte client, pas d'espace formation payante, favoris/progression = localStorage seulement. | MAJEUR (stratégie produit) |
| I5 | **Ni mentions légales, ni CGV, ni politique de confidentialité/RGPD** alors que des e-mails sont collectés et des prix affichés. Conformité juridique insuffisante pour un site commercial en France. | **CRITIQUE (juridique)** |
| I6 | Aucun calendrier/disponibilités réels pour les réservations de masterclass présentielles. | MOYEN |
| I7 | Replay et PDF promis (cf. A1) : mécanisme de livraison inexistant. | **CRITIQUE (cohérence commerciale)** |

---

## 4. CE QUI A ÉTÉ FAIT DEPUIS LES DERNIERS SIGNAUX (le propriétaire doit le savoir)

| Plainte précédente | État actuel |
|---|---|
| « 26 livres ? Ils sont inexistants » | **Résolu** : 52 livres (26+26), chapitres complets, lecteur en ligne vérifié |
| « Les non-musulmans n'ont rien » | **Résolu à ~75 %** : masterclass 26+26, livres 26+26, séances 24+24, protocoles 21+21 — il reste cartes (0 voie), versets (0 alternative), podcasts (0 voie), et la bascule de voie n'est pas persistée |
| « Je vois des balises <br> <strong> dans maladie » | **Résolu dans la vue maladies** (vérifié au navigateur) — **pas résolu dans les résultats de recherche des livres** (B1) |
| « Le programme masterclass ne montre que 0-2 minutes » | **Résolu** : programme minuté complet en accordéons + deck de projection lisible à l'écran (vérifié au navigateur) |
| « Je veux lire la masterclass sans télécharger le ZIP » | **Résolu** : lecture à l'écran complète (programme + slides + kit) ; le ZIP est devenu un bonus optionnel |
| « La liste du protocole V » | **NON résolu** (E1) — troisième signalement |
| Séances universelles invisibles | **Résolu** : 48 séances, toggle voie avec compteurs dans l'UI |

---

## 5. PLAN D'ACTION PRIORISÉ

### P0 — À corriger AVANT toute mise en avant commerciale (estimation totale : ~2-3 jours)

1. **B1 — Fix recherche livres** : `snippet: snippet(l.resume, q, 140)` dans `api/search/route.ts` (10 min).
2. **E1 — Protocole V** : injecter la liste des 3 signaux d'arrêt dans le déroulé (même modèle que le protocole A) (1 h).
3. **A1 — Promesses masterclass** : décider puis corriger partout — soit retirer « replay 30 jours » et « PDF » des 46/42 fiches, soit construire la livraison (recommandé minimum : rewording honnête + livret participant PDF exporté serveur) (3-4 h).
4. **I5 — Mentions légales / CGV / RGPD** : 3 pages + liens footer (2 h).
5. **C1 — Fix JSON levels F2** (30 min).
6. **A3 — Bug livret 21/40 jours** (30 min).
7. **I3 — Back-office leads minimal** : route protégée par mot de passe listant les McLead (3 h).
8. **G1 — Gestion d'erreur des 6 vues de détail** + bouton Réessayer (2 h).
9. **H1 — Protéger les JSON.parse des routes masterclass** (30 min).
10. **Compteurs faux** : versets 57/84 → 111, protocoles 48 → 54, ordre API protocoles (3 en queue de tri) (1 h).

### P1 — Pour vendre réellement (estimation totale : 1-2 semaines)

11. **I1 — Paiement** : Stripe Checkout (session liée au lead, ou lien de paiement envoyé après confirmation — compatible avec la promesse « paiement après confirmation mutuelle »).
12. **I2 — E-mail transactionnel** : Resend ou SMTP (confirmation réservation + notification porteur).
13. **G3 — Bascule de voie globale persistée** (Zustand) appliquée à toutes les vues.
14. **G2 — Routage des hits de recherche vers l'élément** (openId déjà dans le modèle).
15. **G4 — Indexer PodcastShow et Formation dans la recherche** (champ search).
16. **G5 — `viewportFit: cover`** + safe-area top sur le header.
17. **A2 — Les 2 jumelles manquantes** : créer `mc-ramadan` (universel) et `mc-stress-au-travail` (musulman) ou assumer et corriger le texte « parité complète ».
18. **G6 — Alerte de troncature TTS** au-delà de 40 chunks.
19. **A4 — Export PDF serveur du livret participant** (au minimum pour la livraison promie).
20. **A7 — Images .png → vrais JPEG + recadrage 16:9**.

### P2 — Qualité & cohérence (post-lancement)

21. **A5 — Varier le boilerplate inter-MC** (1 phrase ×20, citations ×5).
22. **A6 — Compléter Q&R (14 MC) et pauses (6 MC)** ou ajuster les fiches logistiques.
23. **B2 — Voie universelle des cartes** + verdicts de l'arbre déjà prêts.
24. **F3/D2 — Assumer ou compléter la couverture universelle** (versets, podcasts).
25. **B3 — Nommer explicitement les mécanismes TCC dans les séances.**
26. **F1 — Consolidation de la taxonomie des versets** (74 → ~12 thèmes).
27. **D1 — Remplir les 36 meta vides + 23 « 10 min » du podcast.**
28. **H3 — Restaurer les règles lint + activer la vérification TS au build.**
29. **H2/H4/H5/H6 — Nettoyage technique** (api hello-world, logs SQL, exemple websocket cassé, composants morts).

### P3 — Finitions

30. Coquille « purchase » (A9) · distinction devis/groupe (A8) · badge « livré » codé en dur (home) · recherche en live (G7) · ledes manquants (F2).

---

## 6. CE QUI MANQUE AUSSI (ce qui n'a jamais été construit — l'audit le nomme pour la première fois)

- **Un espace client** : compte, historique d'achat, accès aux contenus achetés. Aujourd'hui un client qui achète n'a aucun compte ni accès durable.
- **Une mécanique de livraison post-session** : replay, PDF, livret — promis mais inexistants.
- **Un tableau de bord du porteur du projet** : leads, réservations à venir, contenu le plus consulté. Zéro visibilité aujourd'hui.
- **La possibilité d'acheter la masterclass en ligne en autonomie** (le propriétaire veut la vendre en présentiel ET en ligne ; le tunnel actuel suppose un échange manuel par e-mail pour chaque vente).
- **Un traitement de la demande « Entreprise »** distinct (devis → suivi).
- **Le choix stratégique assumé** : les podcasts et versets restent musulmans-only — à assumer dans l'interface (étiqueter « voie musulmane ») plutôt qu'à laisser implicite.

---

*Fin du rapport. Les captures d'écran de vérification sont dans `audit-screens/` (accueil, projection slide 1 et 4, maladies, mobile).*

---

# ANNEXE — CORRECTIONS APPLIQUÉES ET VÉRIFIÉES (même journée, v2)

Périmètre redéfini par le porteur : outil de travail personnel — **hors périmètre volontaire** : paiement, espace client, livraison post-session, CGV/RGPD (le site n'est pas encore commercial).

## Tableau de re-score

| Domaine | Avant | Après | Ce qui a été corrigé |
|---|---|---|---|
| Contenu masterclass (54) | 8/10 | **9,5/10** | Parité maintenant vraie (27+27, 2 jumelles rédigées — overlap 0,8-7,3 %) · replay/PDF rewordés · boilerplate 21 variantes uniques · Q&R ajoutés ×13 · pauses ×6 avec retiming vérifié (54/54 continuité exacte) · bug livret 21/40 corrigé · coquille « purchase » corrigée · 4 PDFs réels par MC (208/208 testés) · 54 images en vrais PNG |
| Bibliothèque | 8/10 | **9,5/10** | Cartes : voie universelle complète (46 nouvelles cartes, citations stoïciens/Frankl vérifiables, protocoles universels réels) · TCC nommé dans 17 séances (4 mécanismes ≥ 3 chacun) · snippets livres propres |
| Formations | 7,5/10 | **10/10** | F2 `levels` reconstruit depuis la table (épisode 02 restauré) · F10 ep1 réécrit : overlap 13 % → 0,42 % |
| Podcast | 7/10 | **9,5/10** | 121/121 metas informatives (109 réécrites depuis les scripts réels, 2 fausses références corrigées au passage) |
| Protocoles | 6,5/10 | **10/10** | Protocole V : la liste des 3 signaux est désormais construite en séance (fix du 3e signalement) · ordre API complet (AO/AP/AQ ajoutés) · compteur 54 |
| Versets | — | **10/10** | Taxonomie consolidée en 14 thèmes (111 versets) · **bug découvert et corrigé** : le champ `search` conservait les harakat → une recherche arabe sans harakat ne trouvait rien ; désormais 111/111 normalisés |
| Interface | 7/10 | **9,5/10** | Gestion d'erreur + Réessayer sur 6 vues de détail + recherche · routage des hits vers l'élément (protocole ouvert directement, verset surligné, livre ouvert dans le lecteur) · voie globale persistée entre les vues · bouton de recherche · compteurs justes (111/54/54) · alerte de troncature TTS · viewportFit iOS |
| Technique | 6/10 | **9/10** | **0 erreur TypeScript dans src/** (mc-slides/mc-kit corrigés) · JSON.parse protégés · « Hello, world! » supprimé · logs SQL silencieux · fonts self-hostées (@fontsource — plus aucune dépendance réseau) · exemple websocket réparé · 2 couvertures générées pour les nouvelles MC |

## Vérification navigateur (post-corrections, tout en vert)

- GET / 200 · `/api/masterclasses` 200 · `/api/cartes` 200 · `/api/search` 200 · PDFs 200
- Recherche « gratitude » : plus aucune balise HTML visible, snippets tronqués propres
- Recherche « Madārij » : le show est désormais indexé et routé
- Recherche « Tawba en trois actes » : clic sur le hit → le protocole R s'ouvre directement
- Masterclass : « 54 masterclasses · parité complète » — 27+27 ; les 2 nouvelles jumelles présentes avec kit + PDF
- Cartographie : « 92 cartes » · toggle voie 46/46 · dialogue universel avec citations d'ancrage (Sénèque vérifié)
- Versets : 111 versets · 14 thèmes
- Bibliothèque : la voie choisie persiste d'une vue à l'autre (universelle restée sélectionnée)
- Mobile 390px : aucun débordement · footer sticky vérifié
- `bun run lint` : 0 erreur · `tsc --noEmit` : 0 erreur dans src/

## Restes assumés (mineurs, listés pour transparence)

1. Couvertures masterclass en 4:3 (1152×864) : recadrer en 16:9 couperait le sujet des visuels — à refaire en 16:9 si un jour elles sont projetées.
2. Livres musulmans ~20 % plus longs que leurs jumelles universelles (écart de volume, pas de qualité).
3. Les règles ESLint restent volontairement permissives (dette technique interne).
4. `data-source/episodes.json` (snapshot statique) n'est pas resynchronisé avec la DB — la DB est la source de vérité.
5. Si `prisma/seed-masterclass.ts` était relancé un jour, ajouter les 2 nouvelles paires à ses `PAIRES_EXISTANTES`.
