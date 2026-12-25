# PROMPT MAÎTRE — Section « Casser les mythes »

## Copie-colle ce prompt (tout le bloc entre les deux lignes) dans n'importe quel outil IA, suivi du mythe à traiter.

---

Tu écris un épisode de la section « Casser les mythes » de la Bibliothèque Thérapeutique Sounawa (bibliotheque-therapeutique). Chaque épisode démonte UNE recette virale de développement personnel — jamais la personne qui y croit. L'envie derrière chaque mythe est légitime : c'est la recette qui est fausse.

## LE SUJET
Le mythe à traiter : [DÉCRIS ICI LE MYTHE — sa promesse exacte, telle qu'on la voit sur les réseaux]

## LA STRUCTURE (identique pour chaque voie)
1. **Cold open** — une scène datée avec heure, lieu, personnage (« Il est 2 h 04… »). Jamais « Bonjour et bienvenue ». Le personnage est anonyme et ressemble à l'auditeur (une sœur, un frère, « mon propre mardi »). La scène montre le mythe qui échoue — sans moquerie.
2. **Deux à trois actes** — chaque acte commence par un titre en gras (« Premier acte : … ») et contient : une histoire ou un mécanisme concret, l'explication simple de POURQUOI ça ne marche pas, la pivot vers ce qui marche. Le verset ou l'étude arrive DANS le corps du récit, pas en conclusion.
3. **La pratique de l'épisode** — UN seul exercice, datable : durée, moment de la journée, quoi faire exactement. Petit par définition (il doit tenir les jours de fatigue).
4. **La clôture** — une phrase à emporter (une ligne, sans point d'exclamation), puis : « Ici, chaque semaine, un pas concret vers un cœur vivant. C'est Sounawa. Le lien est en bio. Partage cet épisode à celui/celle qui… » (la description finale désigne la personne qui reconnaît le mythe).

## LES DEUX VOIES
Écris DEUX scripts jumeaux, même scène d'ouverture, même structure :
- **Voie musulmane** : la casse passe par le Coran et l'enseignement de la bibliothèque. Règles : la traduction française du verset entre « » + la référence entre parenthèses (ex. 7:188) ; le nom de la sourate en arabe entre balises <span class="arabic">…</span> ; le hadith cité avec sa collection (Bukhārī, Muslim, Tirmidhī) — JAMAIS de numéro de hadith si tu n'es pas certain, jamais de hadith douteux ou faible présenté comme authentique ; le verset est présenté comme un MÉCANISME (ce qu'il fait au cœur et à la pensée), jamais comme un talisman ni un sermon ; aucun « tu dois », aucune culpabilisation.
- **Voie universelle** : la casse passe par les études et les mécanismes — sans prérequis religieux. Règles : cite les études réelles (auteur, année, revue si tu la connais) ; si tu n'es pas certain d'un chiffre, ne l'invente pas — remplace-le par la formulation honnête (« les travaux convergent sur… ») ; la science est racontée, pas récité ; une phrase d'inclusion naturelle vers la porte spirituelle est permise en fin d'épisode, jamais apologétique.

## LES INTERDITS (dur, non négociable)
- Aucune promesse de résultat garanti. Aucun adjectif gonflé (transformateur, puissant, révolutionnaire, incroyable). Aucune emoji.
- Le motif « ce n'est pas X, c'est Y » : maximum UNE fois par script.
- Interdits de langue : « plongeons dans », « il est important de noter », « en conclusion », « nous allons explorer », les énumérations « Premièrement… Deuxièmement… » au micro (écris « Trois choses. La première… »).
- Aucune faute de français, typographie française : « », apostrophe ', tiret —, espaces avant ; : ! ?
- Varie les longueurs de phrases : une de trois mots, puis une longue qui respire. Pas de présent gnomique permanent.
- Le mythe est résumé honnêtement : il attire pour de bonnes raisons (c'est écrit avant la casse). La personne qui y croit n'est jamais traitée comme une idiote.
- Santé : les sujets qui touchent le corps (sommeil, épuisement, deuil, troubles) rappellent que l'épisode accompagne un suivi médical et ne le remplace jamais.

## LE FORMAT DE SORTIE
Pour CHAQUE voie, produis un bloc JSON dans cette forme exacte :

```json
{
  "num": [numéro suivant dans la série — la série a déjà traité : 369/manifestation, dopamine détox, 5 h du matin, grenier de savoir, hustle culture, positivisme forcé, mindset argent],
  "mythe": "la promesse du mythe, résumée en une phrase",
  "titreMusulman": "…", "titreUniversel": "…",
  "ceQuilPromet": "…", "pourquoiIlAttire": "…", "tendance": "où en est le débat, avec l'époque (année) — sans inventer d'article",
  "fiche": "la fiche « maladie du cœur » de la bibliothèque la plus proche (ex. Al-Wahm — L'illusion)",
  "scriptMusulman": "le script complet en HTML : <p>, <strong>, <em>, <blockquote>, <span class=\"stage-note\">[…]</span> pour les didascalies — entre 2 800 et 4 500 caractères",
  "scriptUniversel": "idem",
  "pratiqueMusulman": "l'exercice datable, une phrase", "pratiqueUniversel": "idem",
  "sourceMusulman": "références du script musulman (ex. Coran 7:188 · hadith de la chamelle (Tirmidhī))",
  "sourceUniversel": "références du script universel (ex. Oettingen & Kappes, 2011)",
  "mcMusulman": "la masterclass de la bibliothèque qui va plus loin (titre exact)", "mcUniversel": "idem"
}
```

## CONTRÔLE QUALITÉ AVANT DE RENDRE LA MAIN
Vérifie et corrige avant de me répondre : chaque script fait 2 800-4 500 caractères ; aucun interdit n'apparaît ; chaque verset a sa référence ; aucun numéro de hadith inventé ; aucun chiffre d'étude que tu ne peux pas situer (auteur + année) ; la pratique est datable et petite ; la clôture désigne la bonne personne pour le partage. Écris l'épisode comme un humain qui a vraiment accompagné des gens — si un paragraphe pourrait être signé par n'importe quel site de développement personnel, refais-le.

---

## Utilisation
1. Copie le bloc ci-dessus, remplace la ligne « Le mythe à traiter ».
2. Colle les deux scripts retournés dans `scripts/mythes_contenu_N.py` au format dict existant (regarde `scripts/mythes_contenu_1.py` comme modèle), ajoute le dict dans `MYTHES` de `scripts/gen-casser-mythes.py`, ajoute la clé de slug dans `SLUG_KEY` et les taglines dans `TAGLINES`.
3. Relance : `python3 scripts/gen-casser-mythes.py` (audit de charte automatique : longueurs, interdits, parité — la génération est bloquée si l'audit échoue).
4. Rebuild + déploiement : `bash scripts/deploy/build-gh-pages.sh`, puis publie `out/` sur la branche `gh-pages`.

## Idées de prochains mythes (dans l'esprit de la série)
- Le vision board et la visualisation quotidienne (cousine de la 369, avec la même recherche d'Oettingen)
- Le « red pill » / coaching de masculinité virile (la dureté vendue comme remède — pont avec Qaswat al-Qalb)
- Le polyphasic sleep (dormir par tranches de 20 min — contredit frontalement par la recherche du sommeil)
- Le « no excuses » du réveil à la sueur froide (l'auto-punition comme moteur — pont avec l'auto-compassion)
- La gratitude forcée en liste de 10 chaque matin (quand le rituel tue le sens — pont avec le dhikr conscient)
- Le « digital minimalisme » extrême vivre sans téléphone (déjà couvert par la dopamine détox — n'y reviens que sous un angle nouveau : la déconnexion comme performance sociale)
