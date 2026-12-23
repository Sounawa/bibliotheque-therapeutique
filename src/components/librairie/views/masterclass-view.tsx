"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import {
  BookOpen, CheckCircle2, ChevronDown, ChevronLeft, Clock, Download, FileText,
  Gift, Headphones, ImageIcon, ListChecks, MapPin, MonitorPlay, Package,
  Repeat, ShieldAlert, Ticket, Users,
} from "lucide-react";
import { fetchJson, post, STATIC , IMG } from "@/lib/api";
import type { MasterclassDetail as MCDetail } from "@/lib/api";
import { useNav, usePlayer } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Prose } from "@/components/librairie/prose";
import { MdView } from "@/components/librairie/md-view";
import { ProjectionOverlay } from "@/components/librairie/projection-overlay";
import { QueryError } from "@/components/librairie/query-retry";
import { PILLAR_META, VOIE_META } from "@/components/librairie/views/masterclasses-view";
import { MCDeckData, buildDeck, renderSlideSvg, slideFilename, deckTotalLabel, fmtTC } from "@/lib/mc-slides";
import { TARIFS, guideAnimateur, livretParticipant, ficheLogistique, lisezMoi, ficheVente } from "@/lib/mc-kit";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<string, string> = {
  cover: "Couverture",
  promise: "La promesse",
  method: "La méthode",
  outcomes: "Vos résultats",
  agenda: "Le déroulé",
  regles: "Règles de session",
  materiel: "Ce qu'il vous faut",
  safety: "Cadre de sécurité",
  segment: "Séquence",
  steps: "Pas à pas",
  pause: "Pause",
  points: "Points clés",
  quote: "Citation",
  instruction: "Pratique écrite",
  bonus: "Ce que vous recevez",
  closing: "Clôture",
};

const PDF_KIT_DOCS: Record<"guide" | "livret" | "logistique" | "vente", { hint: string }> = {
  guide: {
    hint: "Script complet : cadre de sécurité, déroulé minuté et contenu intégral de chaque séquence avec repères d'animation et pages de notes.",
  },
  livret: {
    hint: "À imprimer pour chaque inscrit : promesse, résultats attendus, programme horaire avec espaces « Mes notes », plan d'installation et page bonus.",
  },
  logistique: {
    hint: "Matériel déduit du programme, disposition de la salle, timing des pauses et cadre de sécurité — toute la préparation en un document.",
  },
  vente: {
    hint: "Promesse, résultats, pour qui, inclus et tarifs (privée, groupe, entreprise ×1,5) avec les arguments et les réponses aux objections.",
  },
};

export function MasterclassView({ slug }: { slug: string }) {
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["masterclass", slug], queryFn: () => fetchJson.masterclass(slug) });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-56 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }
  if (isError) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-12">
        <QueryError onRetry={() => refetch()} label="la masterclass" />
      </div>
    );
  }
  if (!data) return <p className="p-12 text-center text-muted-foreground">Masterclass introuvable.</p>;
  return <MasterclassProduct data={data} />;
}

function MasterclassProduct({ data }: { data: MCDetail }) {
  const navigate = useNav((s) => s.navigate);
  const openPlayer = usePlayer((s) => s.open);
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [projAt, setProjAt] = useState<number | null>(null);
  const [zipping, setZipping] = useState(false);
  const [kitTab, setKitTab] = useState<"guide" | "livret" | "logistique" | "vente">("guide");

  const meta = PILLAR_META[data.pillar] ?? { label: data.pillar, cls: "border-border text-muted-foreground" };
  const vMeta = VOIE_META[data.voie] ?? VOIE_META.musulman;
  const clinical = ["coeur", "pro"].includes(data.pillar) || /burn-out|tristesse|deuil|anxi/i.test(data.title);

  const mcDeck: MCDeckData = useMemo(
    () => ({
      slug: data.slug,
      title: data.title,
      tagline: data.tagline,
      promise: data.promise,
      method: data.method,
      voie: data.voie,
      pillar: data.pillar,
      pillarLabel: meta.label,
      audience: data.audience,
      duration: data.duration,
      price: data.price,
      priceGroupe: data.priceGroupe,
      outcomes: data.outcomes,
      bonus: data.bonus,
      segments: data.segments,
    }),
    [data, meta.label]
  );

  const deck = useMemo(() => buildDeck(mcDeck), [mcDeck]);
  const tarifs = useMemo(() => TARIFS(mcDeck), [mcDeck]);

  /* ─── Réservation ─────────────────────────────────────── */
  const [bookOpen, setBookOpen] = useState(false);
  const [bookFormat, setBookFormat] = useState<"individuel" | "groupe">("individuel");
  const [bookName, setBookName] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [bookDate, setBookDate] = useState("");
  const [bookMsg, setBookMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [bookError, setBookError] = useState<string | null>(null);

  const openBooking = (fmt: "individuel" | "groupe") => {
    setBookFormat(fmt);
    setBookError(null);
    setBookOpen(true);
  };

  const submitBooking = async () => {
    if (sending) return;
    setBookError(null);
    if (STATIC) {
      // Version statique (GitHub Pages) : pas de serveur pour enregistrer la demande.
      setBookOpen(false);
      toast({
        title: "Version statique — demande non transmise",
        description: "Sur cette version du site, la réservation en ligne est désactivée. Toutes les masterclass restent animables en autonomie grâce au kit animateur téléchargeable ci-dessous.",
      });
      setBookName(""); setBookEmail(""); setBookDate(""); setBookMsg("");
      return;
    }
    setSending(true);
    try {
      await post(`/api/masterclasses/${data.slug}/lead`, {
        name: bookName,
        email: bookEmail,
        format: bookFormat,
        preferredDate: bookDate,
        message: bookMsg,
      });
      setBookOpen(false);
      toast({
        title: "Demande envoyée",
        description: `« ${data.title} » — nous revenons vers vous sous 48 h pour confirmer la date et les modalités.`,
      });
      setBookName(""); setBookEmail(""); setBookDate(""); setBookMsg("");
    } catch {
      setBookError("Vérifiez votre nom et votre e-mail, puis réessayez.");
    } finally {
      setSending(false);
    }
  };

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const downloadSlide = (i: number) => {
    const svg = renderSlideSvg(deck[i].def, mcDeck, i, deck.length);
    triggerDownload(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), slideFilename(deck[i], i));
    toast({ title: "Slide téléchargée", description: `${slideFilename(deck[i], i)} — image HD 1920×1080, prête à projeter.` });
  };

  const downloadZip = async () => {
    if (zipping) return;
    setZipping(true);
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      const deckFolder = zip.folder("deck");
      deck.forEach((s, i) => {
        deckFolder?.file(slideFilename(s, i), renderSlideSvg(s.def, mcDeck, i, deck.length));
      });
      zip.file("GUIDE-ANIMATEUR.md", guideAnimateur(mcDeck));
      zip.file("LIVRET-PARTICIPANT.md", livretParticipant(mcDeck));
      zip.file("FICHE-LOGISTIQUE.md", ficheLogistique(mcDeck));
      zip.file("FICHE-DE-VENTE.md", ficheVente(mcDeck));
      zip.file("LISEZ-MOI.txt", lisezMoi(mcDeck));
      const blob = await zip.generateAsync({ type: "blob" });
      triggerDownload(blob, `${data.slug}-kit-animateur.zip`);
      toast({
        title: "Kit animateur téléchargé",
        description: `${deck.length} slides + guide d'animation + livret participant + fiche logistique.`,
      });
    } catch {
      toast({ title: "Téléchargement impossible", description: "Réessayez dans un instant." });
    } finally {
      setZipping(false);
    }
  };

  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-10 pb-20">
      <Button variant="ghost" size="sm" onClick={() => navigate({ name: "masterclasses" })} className="mb-4 -ml-2 text-muted-foreground">
        <ChevronLeft className="h-4 w-4" aria-hidden /> Toutes les masterclass
      </Button>

      {/* ─── Hero ─────────────────────────────────────────── */}
      <header className="rounded-2xl border border-[#907521]/40 bg-card/60 overflow-hidden">
        <Image
          src={IMG(`/images/mc/${data.slug}.png`)}
          alt=""
          width={1152}
          height={864}
          className="h-44 sm:h-56 w-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          priority
        />
        <div className="p-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={vMeta.cls}>{vMeta.label}</Badge>
            <Badge variant="outline" className={meta.cls}>{meta.label}</Badge>
            <Badge variant="outline" className="border-border text-muted-foreground">
              <Clock className="h-3 w-3 mr-1" aria-hidden /> {data.duration}h en direct
            </Badge>
            <Badge variant="outline" className="border-[#c9a227]/60 text-[#d9b356]">
              <Ticket className="h-3 w-3 mr-1" aria-hidden /> Session privée {data.price}&nbsp;€
            </Badge>
            <Badge variant="outline" className="border-[#c9a227]/60 text-[#d9b356]">
              <Users className="h-3 w-3 mr-1" aria-hidden /> Groupe {data.priceGroupe}&nbsp;€
            </Badge>
            <Badge variant="outline" className="border-[#8fd494]/50 text-[#8fd494]">
              <Package className="h-3 w-3 mr-1" aria-hidden /> Produit autonome
            </Badge>
          </div>
          <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-3 leading-snug">{data.title}</h1>
          <p className="text-sm text-[#cbb98a] mt-2 leading-relaxed">{data.tagline}</p>
          <p className="text-xs text-muted-foreground mt-3 flex items-start gap-2">
            <BookOpen className="h-4 w-4 text-[#d9b356] shrink-0 mt-0.5" aria-hidden />
            <span><b className="text-[#d9b356]">Méthode :</b> {data.method}</span>
          </p>
          <p className="text-sm text-foreground/90 mt-4 leading-relaxed">{data.promise}</p>

          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <button
              onClick={() => openBooking("individuel")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a227] px-6 py-3 text-sm font-semibold text-[#0a0f1c] hover:bg-[#d9b356] transition-colors pulse-gold"
            >
              <Ticket className="h-4 w-4" aria-hidden />
              Réserver — session privée, {data.price}&nbsp;€
            </button>
            <button
              onClick={() => openBooking("groupe")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#907521] px-6 py-3 text-sm font-semibold text-[#d9b356] hover:bg-[#907521]/15 transition-colors"
            >
              <Users className="h-4 w-4" aria-hidden />
              Réserver pour un groupe — {data.priceGroupe}&nbsp;€
            </button>
            <button
              onClick={() => setProjAt(0)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-muted-foreground hover:text-[#d9b356] hover:border-[#907521] transition-colors"
            >
              <MonitorPlay className="h-4 w-4" aria-hidden />
              Mode projection
            </button>
          </div>
          <p className="text-[11px] text-[#66bb6a] mt-2.5 leading-relaxed">
            <b>Séance de découverte de 20 minutes offerte</b> avant toute réservation : vous décidez après avoir vécu le contenu, sans engagement — et aucun paiement à cette étape.
          </p>
          <p className="text-[11px] text-muted-foreground mt-2.5 leading-relaxed">
            Deux manières de vivre cette masterclass : <b className="text-[#cbb98a]">la réserver en direct</b> — session privée ou groupe, animée par Sounawa — ou <b className="text-[#cbb98a]">l&apos;animer vous-même</b> grâce au kit animateur complet inclus ci-dessous : deck de projection, script d&apos;animation, livret, logistique.
          </p>
        </div>
      </header>

      {/* ─── La jumelle — même thème, autre voie ─────────── */}
      {data.pair && (
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-[#66bb6a]/40 bg-[#66bb6a]/8 p-4">
          <Repeat className="h-5 w-5 text-[#8fd494] shrink-0" aria-hidden />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-[#8fd494]">
              Le même thème existe en {data.pair.voie === "musulman" ? "voie musulmane" : "voie universelle"}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              « {data.pair.title} » — approche différente, même exigence : comparez les deux programmes et choisissez
              la manière d&apos;entrer qui vous ressemble.
            </p>
          </div>
          <button
            onClick={() => navigate({ name: "masterclass", slug: data.pair!.slug })}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-[#66bb6a]/60 px-4 py-2 text-xs font-semibold text-[#8fd494] hover:bg-[#66bb6a]/15 transition-colors"
          >
            Ouvrir la jumelle <ChevronLeft className="h-3.5 w-3.5 rotate-180" aria-hidden />
          </button>
        </div>
      )}

      {/* ─── À qui / résultats / bonus ────────────────────── */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-border bg-card/50 p-5" aria-label="Résultats concrets">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#d9b356] mb-3">Ce que vous saurez faire</h2>
          <ul className="space-y-2.5">
            {data.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <CheckCircle2 className="h-4 w-4 text-[#66bb6a] shrink-0 mt-0.5" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-border bg-card/50 p-5" aria-label="Public et livrables">
          <h2 className="text-xs uppercase tracking-[0.2em] text-[#d9b356] mb-3">
            <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" aria-hidden /> Pour qui</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{data.forWho}</p>
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#d9b356] mt-4 mb-2.5">
            <span className="inline-flex items-center gap-1.5"><Gift className="h-3.5 w-3.5" aria-hidden /> Inclus dans le kit participant</span>
          </h3>
          <ul className="space-y-1.5">
            {data.bonus.map((b) => (
              <li key={b} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                <span className="text-[#c9a227] shrink-0" aria-hidden>—</span> {b}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {clinical && (
        <div className="mt-4 flex gap-3 rounded-xl border border-[#d97e5e]/40 bg-[#d97e5e]/8 p-4">
          <ShieldAlert className="h-5 w-5 text-[#e8a184] shrink-0 mt-0.5" aria-hidden />
          <p className="text-xs text-[#cfc7b4] leading-relaxed">
            <b className="text-[#e8a184]">Cadre de sécurité.</b> Cette masterclass accompagne un suivi
            médical ou psychothérapeutique, elle ne le remplace jamais. Signaux d&apos;alerte (idées noires,
            anhédonie &gt; 3 semaines, arrêt de travail prescrit) : le médecin d&apos;abord.
          </p>
        </div>
      )}

      {/* ─── FAQ — les vraies questions ───────────────────── */}
      <section className="mt-10" aria-label="Questions fréquentes">
        <h2 className="font-titre text-xl sm:text-2xl font-semibold text-[#d9b356]">Questions fréquentes</h2>
        <p className="text-sm text-muted-foreground mt-1.5">
          Les réponses courtes, avant même de poser la question — et si celle-ci manque, la fiche de vente du kit détaille le reste.
        </p>
        <div className="mt-5 space-y-2.5">
          {[
            {
              q: "Combien de temps dure réellement la séance ?",
              a: "Deux heures de travail réel : comprendre la mécanique (40 minutes), pratiquer le protocole ensemble (40 minutes), construire son plan de 21 jours (40 minutes). Le déroulé détaillé est dans la timeline ci-dessous.",
            },
            {
              q: "Faut-il des prérequis ou un bagage ?",
              a: data.voie === "musulman"
                ? "Aucun : tous les versets sont traduits et chaque pratique est guidée pas à pas. Vous n'avez besoin de rien savoir à l'avance."
                : "Aucun : aucune croyance n'est demandée, les exercices sont expliqués en mots du quotidien.",
            },
            {
              q: "En ligne ou sur place ? Combien de participants ?",
              a: "Les deux. Session privée en visio ou sur place ; session groupe jusqu'à dix participants, dans vos locaux ou en visio. Au-delà de dix, on scinde en deux séances — à discuter dans le devis.",
            },
            {
              q: "Le kit animateur est-il vraiment inclus ?",
              a: "Oui, dans les deux formats : deck de projection, script d'animation minute par minute, livret participant, fiche logistique. Vous pouvez animer vous-même après une seule séance.",
            },
            {
              q: "Et si la séance ne me convient pas ?",
              a: "La séance de découverte de 20 minutes est offerte avant toute réservation : vous décidez après avoir vécu le contenu, sans engagement ni paiement à cette étape.",
            },
            {
              q: "Est-ce un soin psychologique ?",
              a: "Non : c'est de la psychoéducation. Cela n'a jamais vocation à remplacer un avis médical ou une psychothérapie — en cas de détresse importante, le médecin d'abord.",
            },
          ].map((item) => (
            <details key={item.q} className="group rounded-xl border border-border bg-card/50 p-4">
              <summary className="cursor-pointer list-none text-sm font-semibold text-[#d9b356] flex items-center justify-between gap-3">
                {item.q}
                <span className="text-muted-foreground group-open:rotate-45 transition-transform" aria-hidden>+</span>
              </summary>
              <p className="text-xs text-muted-foreground leading-relaxed mt-2.5">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ─── Tarifs : comment vous vendez cette session ───── */}
      <section className="mt-10" aria-label="Tarifs de la session">
        <h2 className="font-titre text-xl sm:text-2xl font-semibold text-[#d9b356]">Vendre cette masterclass</h2>
        <p className="text-sm text-muted-foreground mt-1.5">
          Un produit complet et autonome : elle tient sa promesse seule, sans rien acheter d&apos;autre — en présentiel
          comme en ligne. Trois formats de vente, quatre cibles détaillées dans l&apos;onglet « Fiche de vente » du kit ci-dessous.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {tarifs.map((t, i) => (
            <div
              key={t.key}
              className={cn(
                "rounded-xl border p-5 flex flex-col",
                i === 0 ? "border-[#c9a227]/60 bg-[#c9a227]/8" : "border-border bg-card/50"
              )}
            >
              <p className={cn("text-xs font-bold uppercase tracking-[0.16em]", i === 0 ? "text-[#d9b356]" : "text-muted-foreground")}>
                {t.label}
              </p>
              <p className="font-titre text-2xl font-semibold mt-2">{t.price}</p>
              <p className="text-[11px] text-[#cbb98a] mt-0.5">{t.sub}</p>
              <p className="text-xs text-muted-foreground leading-relaxed mt-3 flex-1">{t.detail}</p>
              <button
                onClick={() => openBooking(t.key === "individuel" ? "individuel" : "groupe")}
                className={cn(
                  "mt-4 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors",
                  i === 0
                    ? "bg-[#c9a227] text-[#0a0f1c] hover:bg-[#d9b356]"
                    : "border border-[#907521] text-[#d9b356] hover:bg-[#907521]/15"
                )}
              >
                <Ticket className="h-3.5 w-3.5" aria-hidden />
                {t.key === "individuel" ? "Réserver en privé" : t.key === "groupe" ? "Réserver en groupe" : "Demander un devis"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Programme minuté ─────────────────────────────── */}
      <section className="mt-10" aria-label="Programme minuté">
        <h2 className="font-titre text-xl sm:text-2xl font-semibold text-[#d9b356]">
          Programme minuté — {data.duration} h en direct
        </h2>
        <p className="text-sm text-muted-foreground mt-1.5">
          {data.segments.length} séquences, de <b className="text-[#cbb98a]">0 h 00 à {data.duration} h 00</b> — les horaires
          sont en <b className="text-[#cbb98a]">heures et minutes</b> (ex. « 1 h 35 → 1 h 50 » signifie la 96e à la 110e
          minute de la session) : enseignement, pratiques guidées en direct, pauses, plan d&apos;installation.
        </p>

        <div className="mt-5 space-y-2.5">
          {data.segments.map((seg, i) => {
            const isOpen = openIdx === i;
            return (
              <Collapsible
                key={`${data.slug}-${i}`}
                open={isOpen}
                onOpenChange={(o) => setOpenIdx(o ? i : null)}
                className="rounded-xl border border-border bg-card/40 overflow-hidden"
              >
                <div className="flex items-start gap-3 px-4 py-3.5">
                  <span
                    className={cn(
                      "shrink-0 mt-0.5 inline-flex h-8 items-center justify-center rounded-md border px-2 text-[11px] font-semibold tabular-nums",
                      isOpen ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10" : "border-[#907521]/40 bg-[#0d1424] text-[#cbb98a]"
                    )}
                    title="Horaires en heures et minutes depuis le début de la session"
                  >
                    {fmtTC(seg.t)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold leading-snug">{seg.title}</h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">{seg.objective}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-[#d9b356]"
                      aria-label={`Écouter le segment ${seg.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openPlayer(`mc-${data.slug}-${i}`, `${data.title} — ${seg.title}`, seg.content);
                      }}
                    >
                      <Headphones className="h-4 w-4" aria-hidden />
                    </Button>
                    <CollapsibleTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-[#d9b356]"
                        aria-label={isOpen ? `Replier le segment ${seg.title}` : `Déplier le segment ${seg.title}`}
                      >
                        <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} aria-hidden />
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                </div>
                <CollapsibleContent>
                  <div className="border-t border-border/60 px-4 sm:px-6 py-4">
                    <Prose html={seg.content} />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </div>
      </section>

      {/* ─── Deck de projection ───────────────────────────── */}
      <section className="mt-10" aria-label="Deck de projection">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 className="font-titre text-xl sm:text-2xl font-semibold text-[#d9b356] flex items-center gap-2">
              <ImageIcon className="h-5 w-5" aria-hidden /> Deck de projection
            </h2>
            <p className="text-sm text-muted-foreground mt-1.5">
              {deckTotalLabel(deck)} HD 1920×1080 — à l&apos;écran derrière vous quand vous animez, sur rétroprojecteur ou en visio.
              Une idée par slide, lisible du dernier rang.
            </p>
          </div>
          <div className="flex gap-2.5">
            <button
              onClick={() => setProjAt(0)}
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-5 py-2.5 text-xs font-semibold text-[#0a0f1c] hover:bg-[#d9b356] transition-colors"
            >
              <MonitorPlay className="h-4 w-4" aria-hidden /> Mode projection
            </button>
            <button
              onClick={downloadZip}
              disabled={zipping}
              className="inline-flex items-center gap-2 rounded-full border border-[#907521] px-5 py-2.5 text-xs font-semibold text-[#d9b356] hover:bg-[#907521]/15 transition-colors disabled:opacity-60"
            >
              <Download className={cn("h-4 w-4", zipping && "animate-bounce")} aria-hidden />
              {zipping ? "Préparation…" : "Tout télécharger (.zip)"}
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-h-120 overflow-y-auto pr-1 pb-2">
          {deck.map((s, i) => {
            const label =
              s.def.kind === "segment" || s.def.kind === "points"
                ? `${KIND_LABEL[s.def.kind] ?? "Slide"} ${s.def.num} — ${s.def.title}`
                : s.def.kind === "quote"
                  ? `${KIND_LABEL.quote} ${s.def.num} — ${s.def.ref}`
                  : KIND_LABEL[s.def.kind] ?? "Slide";
            return (
              <button
                key={i}
                onClick={() => setProjAt(i)}
                className="group text-left rounded-lg border border-border bg-card/40 overflow-hidden hover:border-[#c9a227]/70 transition-colors"
                aria-label={`Projeter la slide ${i + 1} : ${label}`}
              >
                <div
                  className="aspect-video w-full [&>svg]:h-full [&>svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: renderSlideSvg(s.def, mcDeck, i, deck.length) }}
                />
                <div className="flex items-center justify-between gap-2 px-3 py-2 border-t border-border/60">
                  <span className="text-[10px] font-semibold text-muted-foreground truncate">
                    <span className="text-[#d9b356] tabular-nums">{String(i + 1).padStart(2, "0")}</span> · {label}
                  </span>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => { e.stopPropagation(); downloadSlide(i); }}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); e.preventDefault(); downloadSlide(i); } }}
                    className="shrink-0 text-muted-foreground hover:text-[#d9b356] transition-colors"
                    aria-label={`Télécharger la slide ${i + 1} en SVG`}
                    title="Télécharger cette slide (.svg)"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── Kit animateur ────────────────────────────────── */}
      <section className="mt-10" aria-label="Kit animateur">
        <h2 className="font-titre text-xl sm:text-2xl font-semibold text-[#d9b356] flex items-center gap-2">
          <Package className="h-5 w-5" aria-hidden /> Kit animateur — tout est prêt, lisible ici même
        </h2>
        <p className="text-sm text-muted-foreground mt-1.5">
          Rien n&apos;est caché dans un fichier : le guide complet, le livret et la logistique se lisent ci-dessous, en ligne.
          Chaque onglet dispose aussi de <b className="text-[#cbb98a]">son vrai PDF téléchargeable</b>, généré prêt à imprimer.
        </p>

        <div className="mt-5 rounded-xl border border-border bg-card/50 overflow-hidden">
          <div className="flex gap-1 px-3 pt-3 border-b border-border/60 flex-wrap" role="tablist" aria-label="Lire le kit animateur">
            {([
              { key: "guide", label: "Guide de l'animateur", icon: ListChecks },
              { key: "livret", label: "Livret du participant", icon: FileText },
              { key: "logistique", label: "Fiche logistique", icon: MapPin },
              { key: "vente", label: "Fiche de vente", icon: Ticket },
            ] as const).map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={kitTab === t.key}
                onClick={() => setKitTab(t.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-t-lg px-3.5 py-2 text-xs font-semibold transition-colors border-b-2",
                  kitTab === t.key
                    ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/8"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <t.icon className="h-3.5 w-3.5" aria-hidden /> {t.label}
              </button>
            ))}
          </div>
          {/* Barre PDF : bouton de téléchargement propre à l'onglet actif */}
          <div className="flex items-start sm:items-center justify-between gap-3 px-5 sm:px-7 py-3 border-b border-border/60 bg-[#c9a227]/5 flex-wrap">
            <p className="text-[11px] text-muted-foreground leading-relaxed flex-1 min-w-56">
              {PDF_KIT_DOCS[kitTab].hint}
            </p>
            {STATIC ? (
              <button
                type="button"
                onClick={downloadZip}
                className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#907521] bg-[#0d1424] px-4 py-2 text-xs font-semibold text-[#d9b356] hover:bg-[#907521]/15 transition-colors"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                Télécharger le kit (.zip)
              </button>
            ) : (
              <a
                href={`/api/masterclasses/${data.slug}/pdf?doc=${kitTab}`}
                download={`${data.slug}-${kitTab}.pdf`}
                className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#907521] bg-[#0d1424] px-4 py-2 text-xs font-semibold text-[#d9b356] hover:bg-[#907521]/15 transition-colors"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                Télécharger le PDF
              </a>
            )}
          </div>
          <div className="max-h-[520px] overflow-y-auto px-5 sm:px-7 py-5 kit-scroll">
            {kitTab === "guide" && <MdView md={guideAnimateur(mcDeck)} />}
            {kitTab === "livret" && <MdView md={livretParticipant(mcDeck)} />}
            {kitTab === "logistique" && <MdView md={ficheLogistique(mcDeck)} />}
            {kitTab === "vente" && <MdView md={ficheVente(mcDeck)} />}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            {
              icon: Download,
              name: "Tout emporter (.zip)",
              desc: `${deck.length} slides SVG + les 4 documents ci-dessus en fichiers séparés — prêts à imprimer ou projeter hors ligne.`,
            },
            {
              icon: MonitorPlay,
              name: "Mode projection",
              desc: `${deck.length} slides HD avec notes de l'animateur intégrées (touche N), plein écran, flèches pour avancer.`,
            },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div key={k.name} className="flex gap-3 rounded-xl border border-border bg-card/50 p-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c9a227]/50 bg-[#c9a227]/10">
                  <Icon className="h-4 w-4 text-[#d9b356]" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{k.name}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">{k.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
        <button
          onClick={downloadZip}
          disabled={zipping}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#907521] px-5 py-2.5 text-sm font-semibold text-[#d9b356] hover:bg-[#907521]/15 transition-colors disabled:opacity-60"
        >
          <Download className={cn("h-4 w-4", zipping && "animate-bounce")} aria-hidden />
          {zipping ? "Préparation du kit…" : "Télécharger le kit complet (.zip)"}
        </button>
      </section>

      {/* ─── Suite du parcours — pont vers la formation ───── */}
      {data.upsellFormation && (
        <section className="mt-10 rounded-xl border border-[#b78ce0]/40 bg-[#b78ce0]/5 p-5" aria-label="Pour aller plus loin">
          <p className="text-xs uppercase tracking-[0.2em] text-[#cfaeec] mb-2">Après la masterclass — le parcours long</p>
          <h2 className="font-titre text-lg font-semibold">Continuer avec {data.upsellFormationName ?? "la formation associée"}</h2>
          <p className="text-sm text-[#cfc7b4] mt-2 leading-relaxed">{data.upsellNote}</p>
          <button
            onClick={() => navigate({ name: "formation", code: data.upsellFormation! })}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-[#b78ce0]/60 px-5 py-2.5 text-sm font-semibold text-[#cfaeec] hover:bg-[#b78ce0]/15 transition-colors"
          >
            Ouvrir la formation <ChevronLeft className="h-3.5 w-3.5 rotate-180" aria-hidden />
          </button>
        </section>
      )}

      {/* ─── Mode projection plein écran ──────────────────── */}
      {projAt !== null && <ProjectionOverlay mc={mcDeck} startIndex={projAt} onClose={() => setProjAt(null)} />}

      {/* ─── Dialogue de réservation ───────────────────────── */}
      <Dialog open={bookOpen} onOpenChange={setBookOpen}>
        <DialogContent className="bg-[#0d1424] border-[#22304a] max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-titre text-[#efe0b0]">Réserver « {data.title} »</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Session en direct de {data.duration} heures, animée par Sounawa — ou animée par vous-même grâce au kit
              animateur téléchargeable plus bas. Choisissez votre formule ; nous confirmons la date par e-mail sous 48 h.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Choisir une formule">
            {([
              { key: "individuel" as const, label: "Session privée", sub: "1 à 1", price: data.price },
              { key: "groupe" as const, label: "Groupe privé", sub: "jusqu'à 12 personnes", price: data.priceGroupe },
            ]).map((f) => (
              <button
                key={f.key}
                role="radio"
                aria-checked={bookFormat === f.key}
                onClick={() => setBookFormat(f.key)}
                className={cn(
                  "rounded-xl border p-3.5 text-left transition-colors",
                  bookFormat === f.key
                    ? "border-[#c9a227] bg-[#c9a227]/10"
                    : "border-border hover:border-[#907521]/60"
                )}
              >
                <p className="text-xs font-semibold text-[#d9b356]">{f.label}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{f.sub}</p>
                <p className="font-titre text-lg font-semibold mt-1.5">{f.price}&nbsp;€</p>
              </button>
            ))}
          </div>

          <div className="grid gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="book-name" className="text-xs text-[#cbb98a]">Nom complet</Label>
              <Input
                id="book-name"
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
                placeholder="Votre nom"
                className="bg-[#0a0f1c] border-[#22304a]"
                autoComplete="name"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="book-email" className="text-xs text-[#cbb98a]">E-mail</Label>
              <Input
                id="book-email"
                type="email"
                value={bookEmail}
                onChange={(e) => setBookEmail(e.target.value)}
                placeholder="vous@exemple.com"
                className="bg-[#0a0f1c] border-[#22304a]"
                autoComplete="email"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="book-date" className="text-xs text-[#cbb98a]">Date souhaitée (optionnel)</Label>
              <Input
                id="book-date"
                value={bookDate}
                onChange={(e) => setBookDate(e.target.value)}
                placeholder="ex : samedi 14 juin, en fin d'après-midi"
                className="bg-[#0a0f1c] border-[#22304a]"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="book-msg" className="text-xs text-[#cbb98a]">Message (optionnel)</Label>
              <Textarea
                id="book-msg"
                value={bookMsg}
                onChange={(e) => setBookMsg(e.target.value)}
                placeholder={bookFormat === "groupe"
                  ? "Nombre de participants, contexte (famille, équipe, association), lieu ou visio…"
                  : "Votre situation, vos attentes, présentiel ou visio…"}
                rows={3}
                className="bg-[#0a0f1c] border-[#22304a] resize-none"
              />
            </div>
            {bookError && (
              <p className="text-xs text-[#e8a184]" role="alert">{bookError}</p>
            )}
            <button
              onClick={submitBooking}
              disabled={sending || bookName.trim().length < 2 || bookEmail.trim().length < 5}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a227] px-6 py-3 text-sm font-semibold text-[#0a0f1c] hover:bg-[#d9b356] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Ticket className="h-4 w-4" aria-hidden />
              {sending ? "Envoi…" : `Envoyer ma demande — ${bookFormat === "groupe" ? data.priceGroupe : data.price} €`}
            </button>
            <p className="text-[10px] text-muted-foreground text-center leading-relaxed">
              Sans engagement à ce stade : la demande ouvre la conversation (date, lieu, modalités),
              le paiement n&apos;intervient qu&apos;après confirmation mutuelle.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
