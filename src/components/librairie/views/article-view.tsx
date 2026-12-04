"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { QueryError } from "@/components/librairie/query-retry";
import { fetchJson } from "@/lib/api";
import { useNav } from "@/lib/store";
import { Prose, Toc } from "@/components/librairie/prose";
import { PRODUCTS } from "@/components/librairie/meta";
import { CartographieView } from "@/components/librairie/views/cartographie-view";

const SECTION_BACK: Record<string, { label: string; view: any }> = {
  madarij: { label: "Madārij", view: { name: "podcast-show", slug: "madarij-podcast" } },
  comptabilite: { label: "Comptabilité du Cœur", view: { name: "podcast-show", slug: "comptabilite-podcast" } },
  "qalb-salim": { label: "Qalb Salim", view: { name: "bibliotheque", tab: "seances" } },
  alchimie: { label: "Alchimie du Miroir", view: { name: "formations" } },
  cartographie: { label: "Cartographie", view: { name: "cartographie" } },
  parcours: { label: "Accueil", view: { name: "home" } },
};

export function ArticleView({ slug }: { slug: string }) {
  const navigate = useNav((s) => s.navigate);
  const { data, isLoading, isError, isSuccess, refetch } = useQuery({ queryKey: ["article", slug], queryFn: () => fetchJson.article(slug) });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-[500px] rounded-xl" />
      </div>
    );
  }
  // Requête en échec (retries épuisés) : bloc d'erreur avec relance — jamais de « introuvable » mensonger.
  if (isError) {
    return (
      <div className="mx-auto max-w-3xl px-5 pt-12">
        <QueryError onRetry={() => refetch()} label="l'article" />
      </div>
    );
  }
  // « Introuvable » uniquement si la requête a réussi sans retourner de données.
  if (!data) {
    if (isSuccess) return <p className="p-12 text-center text-muted-foreground">Page introuvable.</p>;
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-[500px] rounded-xl" />
      </div>
    );
  }

  // L'article « aiguillage » porte l'arbre interactif : on le rend directement,
  // plutôt qu'un div vide non hydraté.
  if (slug === "cartographie-aiguillage") {
    return <CartographieView />;
  }

  const back = SECTION_BACK[data.section];

  return (
    <div className="fade-up relative">
      <Toc html={data.html} />
      <article className="mx-auto max-w-3xl px-5 py-10 pb-20">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(back?.view ?? { name: "home" })}
          className="mb-4 -ml-2 text-muted-foreground"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden /> {back?.label ?? "Retour"}
        </Button>
        <h1 className="font-titre text-2xl sm:text-3xl font-semibold leading-tight">{data.title}</h1>
        {data.lede && (
          <div
            className="prose-bt text-muted-foreground mt-2 [&_p]:m-0"
            dangerouslySetInnerHTML={{ __html: data.lede }}
          />
        )}
        <div className="mt-8">
          <Prose html={data.html} />
        </div>
      </article>
    </div>
  );
}
