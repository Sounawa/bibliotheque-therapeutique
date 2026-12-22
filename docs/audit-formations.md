# Audit formations vs dépôts originaux — 21 décembre

## Méthode
Comparaison mot à mot entre les 10 formations servies par l'app (`FormationEpisode`) et les textes originaux du dépôt `alchimie-du-miroir/formations/` (et `qalb-salim/public/content/` pour Qalb Salim).

## Résultats (les 4 formations liées aux 4 podcasts)

| Formation | App | Original (dépôt) | Ratio | Verdict |
|---|---|---|---|---|
| F1 · Méditer le Coran (Alchimie) | 24 ép × ~366 mots (~2,5 min) | 24 ép × ~1 754 mots (~12 min) | **21 %** | Comprimé à 1/5 |
| F2 · Musulman professionnel | 24 ép × ~377 mots (~2,6 min) | 25 ép × ~1 378 mots (~9,5 min) | **26 %** | Comprimé à 1/4 + 1 épisode manquant |
| F5 · Parents musulmans | 24 ép × ~385 mots (~2,7 min) | 8 ép (N1) × ~1 938 mots (~13 min) | 58 % (N1) | N1 comprimé à ~20 % ; N2-N3 sans original dans le dépôt |
| F7 · Parents musulmans 7-11 | 8 ép × ~337 mots (~2,3 min) | 8 ép × ~2 377 mots (~16 min) | **14 %** | Le plus comprimé |

F3, F4, F6, F8, F9, F10 : mêmes ~330-390 mots/leçon, originaux non localisés dans les dépôts actuels (formation-3-tout-public et formation-4-pro-tout-public existent dans alchimie-du-miroir/formations — à vérifier au moment du rewrite).

## Ce qui va
- **Structure** : les 10 formations ont une architecture complète (N1→N2→N3, 8 leçons par niveau), titres fidèles aux originaux (F1 = mapping un pour un avec formation-1-musulman).
- **Registre** : le « vous » de cours est cohérent, les protocoles nommés (fana, tajallī, munājāt, béance, programmes 21/40 jours) sont présents.
- **Intégrité** : rien n'est perdu — la compression est volontaire, l'original est intact dans les dépôts.

## Ce qui ne va pas
1. **Longueur** : toutes les leçons tournent à 2-2,7 min au lieu des 7-16 min des originaux — c'est exactement le défaut qu'on a corrigé sur les 4 podcasts.
2. **F2** : 24/25 épisodes (une leçon du dépôt absente de l'app).
3. **F5** : N2-N3 de l'app n'ont pas d'original correspondant dans le dépôt (à écrire ou à sourcer ailleurs).
4. **Redondance** : F1/F3, F2/F4, F5/F6, F7/F8, F9/F10 sont des paires musulman/tout-public très proches — le rewrite doit différer le contenu, pas dupliquer.

## Plan de correction v9 (même méthode organique que les podcasts)
- **Phase 1** : F1 — réimport/adaptation des 24 leçons originales (~1 500-2 100 mots chacune, ~10-14 min), base = dépôt alchimie-du-miroir/formation-1-musulman, ton cours « vous » conservé.
- **Phase 2** : F2 — réimport 25 leçons (incluant la leçon manquante).
- **Phase 3** : F7 — réimport 8 leçons (~2 300 mots chacune).
- **Phase 4** : F5 — réimport N1 (8 leçons), puis écriture ou sourcing de N2-N3.
- Volume total ≈ 50 000 mots — une session dédiée, même méthode (audits + charte `podcast-voice-charter.md` transposée aux cours écrits).

## Liens
- Scripts d'audit : `scripts/audit_formations_v2.py` (repo local de travail).
- Originaux : `repos/alchimie-du-miroir/formations/`, `repos/qalb-salim/public/content/`.
