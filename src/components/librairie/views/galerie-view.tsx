"use client";

import { useQuery } from "@tanstack/react-query";
import { Images, Mic2, Sparkles, GraduationCap, HeartPulse } from "lucide-react";
import Image from "next/image";
import { useNav } from "@/lib/store";
import { fetchJson, IMG } from "@/lib/api";
import { FORMATION_COVER, THERAPIE_COVER, levelCover } from "@/lib/album-images";
import type { ShowMeta, FormationMeta, TherapieMeta, MasterclassMeta } from "@/lib/api";

function Tile({ img, label, sub, badge, onClick }: { img: string; label: string; sub?: string; badge?: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="group text-left">
      <div className="relative aspect-square overflow-hidden rounded-xl border border-border/60 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all group-hover:border-[#c9a227]/60 group-hover:shadow-[0_10px_30px_rgba(201,162,39,0.18)]">
        <Image src={img} alt={label} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 20vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
        {badge && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-[#0a0f1c]/85 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#d9b356] border border-[#c9a227]/40">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-2 px-0.5">
        <p className="text-sm font-medium leading-snug text-[#efe0b0] group-hover:text-[#d9b356] transition-colors line-clamp-2">{label}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{sub}</p>}
      </div>
    </button>
  );
}

function Collection({ icon: Icon, title, note, children }: { icon: typeof Mic2; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <div className="flex items-center gap-2.5 mb-1">
        <Icon className="h-4.5 w-4.5 text-[#d9b356]" />
        <h2 className="font-titre text-xl font-semibold text-[#efe0b0]">{title}</h2>
      </div>
      {note && <p className="text-sm text-muted-foreground mb-4">{note}</p>}
      {children}
    </section>
  );
}

const GRID = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5";

export function GalerieView() {
  const navigate = useNav((s) => s.navigate);
  const { data: boot } = useQuery({ queryKey: ["bootstrap"], queryFn: fetchJson.bootstrap });
  const formations = boot?.formations;
  const { data: therapies } = useQuery({ queryKey: ["therapies"], queryFn: fetchJson.therapies });
  const { data: mcs } = useQuery({ queryKey: ["masterclasses"], queryFn: fetchJson.masterclasses });

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-5 py-8 pb-24">
      <div className="flex items-center gap-2 text-[#d9b356] text-xs font-semibold tracking-[0.18em] uppercase">
        <Images className="h-4 w-4" /> Galerie
      </div>
      <h1 className="font-titre text-3xl sm:text-4xl font-bold mt-2 text-[#efe0b0]">Les pochettes</h1>
      <p className="mt-2 text-muted-foreground max-w-2xl">
        Une image par porte de la Bibliothèque : chaque podcast, chaque formation, chaque niveau, chaque thérapie guidée
        et chaque masterclass a sa pochette — composée comme la couverture d'un album, en accord avec son contenu.
      </p>

      <Collection icon={Mic2} title="Podcasts" note="Le podcast de chaque produit, sa couverture d'album.">
        <div className={GRID}>
          {(boot?.shows ?? []).map((s: ShowMeta) => (
            <Tile key={s.slug} img={IMG(s.cover)} label={s.title} onClick={() => navigate({ name: "podcast-show", slug: s.slug })} />
          ))}
        </div>
      </Collection>

      <Collection icon={GraduationCap} title="Formations" note="Dix formations, dix pochettes — chaque famille a son paysage nocturne.">
        <div className={GRID}>
          {(formations ?? []).map((f) => (
            <Tile key={f.code} img={IMG(FORMATION_COVER[f.code] ?? "/images/album/f1.png")} badge={(f.name ?? "").split("·")[0]?.trim()} label={f.name.split("·")[1]?.trim() ?? f.name} sub={f.audience} onClick={() => navigate({ name: "formation", code: f.code })} />
          ))}
        </div>
      </Collection>

      <Collection icon={GraduationCap} title="Niveaux" note="Les étapes de chaque formation : même paysage, même cadre, un degré de plus à chaque niveau.">
        {(formations ?? []).map((f: FormationMeta) => (
          <div key={f.code} className="mb-5">
            <p className="text-sm font-semibold text-[#d9b356] mb-2.5">{(f.name ?? "").split("·")[1]?.trim() ?? f.name}</p>
            <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl">
              {(f.levels ?? []).map((l) => (
                <Tile key={l.id} img={IMG(levelCover(f.code, l.id))} badge={l.id} label={l.titre} onClick={() => navigate({ name: "formation", code: f.code })} />
              ))}
            </div>
          </div>
        ))}
      </Collection>

      <Collection icon={HeartPulse} title="Thérapies guidées" note="Huit parcours, huit paysages apaisants — la voie musulmane et la voie universelle côte à côte.">
        <div className={GRID}>
          {(therapies ?? []).map((t) => (
            <Tile key={t.slug} img={IMG(THERAPIE_COVER[t.slug] ?? "/images/album/t-anxiete-musulman.png")} badge={t.voie === "musulman" ? "Voie musulmane" : "Voie universelle"} label={t.titre ?? t.sujet} onClick={() => navigate({ name: "therapie", slug: t.slug })} />
          ))}
        </div>
      </Collection>

      <Collection icon={Sparkles} title="Masterclasses" note="Cinquante-quatre masterclasses, une pochette chacune.">
        <div className={GRID}>
          {(mcs ?? []).map((m) => (
            <Tile key={m.slug} img={IMG(`/images/mc/${m.slug}.png`)} label={m.title} sub={m.audience} onClick={() => navigate({ name: "masterclass", slug: m.slug })} />
          ))}
        </div>
      </Collection>
    </main>
  );
}
