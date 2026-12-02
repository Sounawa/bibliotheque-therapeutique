/* Contrat de données pour les masterclasses — partagé par tous les fichiers seed-mc-*.ts */

export interface MCSegment {
  /** Timecode continu, ex. "00:00 — 00:15" */
  t: string;
  /** Titre du segment */
  title: string;
  /** Ce que le participant obtient dans ce segment (1 phrase) */
  objective: string;
  /** Contenu pédagogique HTML : paragraphes séparés par <br><br>, strong/em/blockquote autorisés, pas de h2/h3 */
  content: string;
}

export interface MCSeed {
  /** identifiant kebab-case, préfixe mc- */
  slug: string;
  title: string;
  tagline: string;
  /** coeur | pro | public | famille | jeunes */
  pillar: "coeur" | "pro" | "public" | "famille" | "jeunes";
  /** musulman = ancrage coranique/spirituel · universel = séculier, aucun prérequis religieux */
  voie: "musulman" | "universel";
  /** masterclass jumelle dans l'autre voie (slug), ou null si pas de paire */
  pairSlug?: string | null;
  /** libellé humain du public visé */
  audience: string;
  /** 2 ou 3 heures */
  duration: 2 | 3;
  /** tarif en euros */
  price: number;
  /** méthode/protocole(s) mobilisé(s), ex. "Protocole B — La Présence Apaisante (13:28)" */
  method: string;
  /** promesse, 2-3 phrases sobres */
  promise: string;
  /** 5 résultats concrets "À la fin de la masterclass, vous…" */
  outcomes: string[];
  /** pour qui / pour qui ce n'est pas */
  forWho: string;
  segments: MCSegment[];
  /** 3-4 livrables remis */
  bonus: string[];
  /** formation de la bibliothèque vers laquelle orienter ensuite */
  upsellFormation: string;
  upsellNote: string;
}
