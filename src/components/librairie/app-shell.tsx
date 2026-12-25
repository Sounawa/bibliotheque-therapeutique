"use client";

import { useEffect, useState } from "react";
import { BookMarked, FileText, GraduationCap, Hammer, HeartPulse, Home, Map, Menu, Mic2, ScrollText, Search, Sparkles, Images } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useNav, usePlayer, initHashSync, type View } from "@/lib/store";
import { Player } from "@/components/librairie/player";
import { HomeView } from "@/components/librairie/views/home-view";
import { PodcastsView } from "@/components/librairie/views/podcasts-view";
import { PodcastShowView } from "@/components/librairie/views/podcast-show-view";
import { EpisodeView } from "@/components/librairie/views/episode-view";
import { FormationsView } from "@/components/librairie/views/formations-view";
import { FormationView } from "@/components/librairie/views/formation-view";
import { FormationEpisodeView } from "@/components/librairie/views/formation-episode-view";
import { MasterclassesView } from "@/components/librairie/views/masterclasses-view";
import { MasterclassView } from "@/components/librairie/views/masterclass-view";
import { MythesView } from "@/components/librairie/views/mythes-view";
import { MytheView } from "@/components/librairie/views/mythe-view";
import { TherapiesView } from "@/components/librairie/views/therapies-view";
import { TherapieView } from "@/components/librairie/views/therapie-view";
import { CartographieView } from "@/components/librairie/views/cartographie-view";
import { VersetsView } from "@/components/librairie/views/versets-view";
import { ProtocolesView } from "@/components/librairie/views/protocoles-view";
import { BibliothequeView } from "@/components/librairie/views/bibliotheque-view";
import { ArticleView } from "@/components/librairie/views/article-view";
import { SearchView } from "@/components/librairie/views/search-view";
import { GalerieView } from "@/components/librairie/views/galerie-view";
import { cn } from "@/lib/utils";

const NAV: { label: string; icon: typeof Home; view: View; match: (v: View) => boolean }[] = [
  { label: "Accueil", icon: Home, view: { name: "home" }, match: (v) => v.name === "home" || v.name === "article" && (v as any).slug === "parcours" },
  { label: "Podcasts", icon: Mic2, view: { name: "podcasts" }, match: (v) => ["podcasts", "podcast-show", "episode"].includes(v.name) },
  { label: "Formations", icon: GraduationCap, view: { name: "formations" }, match: (v) => ["formations", "formation", "formation-episode"].includes(v.name) },
  { label: "Masterclass", icon: Sparkles, view: { name: "masterclasses" }, match: (v) => v.name === "masterclasses" || v.name === "masterclass" },
  { label: "Mythes", icon: Hammer, view: { name: "mythes" }, match: (v) => v.name === "mythes" || v.name === "mythe" },
  { label: "Thérapies", icon: HeartPulse, view: { name: "therapies" }, match: (v) => v.name === "therapies" || v.name === "therapie" },
  { label: "Cartographie", icon: Map, view: { name: "cartographie" }, match: (v) => v.name === "cartographie" },
  { label: "Versets", icon: ScrollText, view: { name: "versets" }, match: (v) => v.name === "versets" },
  { label: "Protocoles", icon: FileText, view: { name: "protocoles" }, match: (v) => v.name === "protocoles" },
  { label: "Bibliothèque", icon: BookMarked, view: { name: "bibliotheque" }, match: (v) => v.name === "bibliotheque" },
  { label: "Albums", icon: Images, view: { name: "galerie" }, match: (v) => v.name === "galerie" },
];

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2.5 group" aria-label="Accueil — La Bibliothèque Thérapeutique">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#907521] to-[#c9a227] shadow-[0_0_18px_rgba(201,162,39,0.25)]">
        <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden>
          <path
            d="M32 47 C19 37 13 29 13 21.5 a10.5 10.5 0 0 1 19-5.5 a10.5 10.5 0 0 1 19 5.5 c0 7.5-6 15.5-19 25.5z"
            fill="#0a0f1c"
          />
        </svg>
      </span>
      <span className="hidden sm:block text-left">
        <span className="block font-titre text-base font-semibold leading-none text-[#efe0b0] group-hover:text-[#d9b356] transition-colors">
          La Bibliothèque Thérapeutique
        </span>
        <span className="block text-[10px] text-muted-foreground tracking-[0.22em] uppercase mt-1">Sounawa</span>
      </span>
    </button>
  );
}

function ViewRouter({ view }: { view: View }) {
  switch (view.name) {
    case "home": return <HomeView />;
    case "podcasts": return <PodcastsView />;
    case "podcast-show": return <PodcastShowView slug={view.slug} />;
    case "episode": return <EpisodeView id={view.id} />;
    case "formations": return <FormationsView />;
    case "formation": return <FormationView code={view.code} />;
    case "formation-episode":
      return <FormationEpisodeView id={view.id} code={view.code} level={view.level} num={view.num} />;
    case "masterclasses": return <MasterclassesView />;
    case "masterclass": return <MasterclassView slug={view.slug} />;
    case "mythes": return <MythesView />;
    case "mythe": return <MytheView slug={view.slug} />;
    case "therapies": return <TherapiesView />;
    case "therapie": return <TherapieView slug={view.slug} />;
    case "cartographie": return <CartographieView />;
    case "versets": return <VersetsView />;
    case "protocoles": return <ProtocolesView />;
    case "bibliotheque": return <BibliothequeView initialTab={view.tab} />;
    case "article": return <ArticleView slug={view.slug} />;
    case "search": return <SearchView initialQuery={view.q} />;
    case "galerie": return <GalerieView />;
    default: return <HomeView />;
  }
}

export function AppShell() {
  const view = useNav((s) => s.view);
  const navigate = useNav((s) => s.navigate);
  const playerOpen = usePlayer((s) => s.episodeId !== null);
  const [menuOpen, setMenuOpen] = useState(false);

  // liens partageables : parse le hash initial et suit précédent/suivant du navigateur
  useEffect(() => initHashSync(), []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={playerOpen ? { paddingBottom: "calc(4.25rem + env(safe-area-inset-bottom))" } : undefined}
    >
      {/* header */}
      <header className="sticky top-0 z-40 border-b border-border/80 bg-[#0a0f1c]/92 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-5 h-14 flex items-center gap-4">
          <Logo onClick={() => navigate({ name: "home" })} />

          <nav className="hidden lg:flex items-center gap-0.5 mx-auto" aria-label="Navigation principale">
            {NAV.map((n) => {
              const active = n.match(view);
              const Icon = n.icon;
              return (
                <button
                  key={n.label}
                  onClick={() => navigate(n.view)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                    active ? "text-[#d9b356] bg-[#c9a227]/10" : "text-muted-foreground hover:text-foreground hover:bg-card/70"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {n.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 ml-auto lg:ml-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate({ name: "search", q: "" })}
              className="text-muted-foreground hover:text-[#d9b356]"
              aria-label="Rechercher dans la bibliothèque"
            >
              <Search className="h-4.5 w-4.5" aria-hidden />
            </Button>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-muted-foreground" aria-label="Ouvrir le menu">
                  <Menu className="h-5 w-5" aria-hidden />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#0d1424] border-[#22304a] w-72 p-0">
                <SheetHeader className="px-5 pt-5 pb-3 border-b border-border/70">
                  <SheetTitle className="font-titre text-[#efe0b0] text-left">Navigation</SheetTitle>
                </SheetHeader>
                <nav className="p-3" aria-label="Navigation mobile">
                  {NAV.map((n) => {
                    const Icon = n.icon;
                    return (
                      <button
                        key={n.label}
                        onClick={() => {
                          navigate(n.view);
                          setMenuOpen(false);
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm transition-colors",
                          n.match(view) ? "text-[#d9b356] bg-[#c9a227]/10" : "text-muted-foreground hover:text-foreground hover:bg-card"
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                        {n.label}
                      </button>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* main */}
      <main className="flex-1">
        <ViewRouter view={view} />
      </main>

      {/* footer — collé en bas, poussé naturellement par le contenu */}
      <footer className="mt-auto border-t border-border bg-[#0d1424]">
        <div className="mx-auto max-w-6xl px-5 py-8" style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom))" }}>
          <p className="font-titre text-sm font-semibold text-[#d9b356]">Sounawa · Bibliothèque Thérapeutique</p>
          <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed max-w-3xl">
            Contenu thérapeutique à contrôle sourcière obligatoire avant publication hors cadre.
            Statuts par document : « livré » contenu intégral présent · « sommaire réel » titres attestés
            dans la source officielle. Ni diagnostic médical, ni psychothérapie : les signaux cliniques
            renvoient au médecin d&apos;abord.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-4 text-[11px]">
            {NAV.slice(1).map((n) => (
              <button
                key={n.label}
                onClick={() => navigate(n.view)}
                className="text-muted-foreground hover:text-[#d9b356] transition-colors"
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* lecteur audio global */}
      <Player />
    </div>
  );
}
