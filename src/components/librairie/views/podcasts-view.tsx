"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Mic2 } from "lucide-react";
import { fetchJson } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import { useNav } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PRODUCTS } from "@/components/librairie/meta";

export function PodcastsView() {
  const navigate = useNav((s) => s.navigate);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["bootstrap"], queryFn: fetchJson.bootstrap });

  return (
    <div className="fade-up mx-auto max-w-6xl px-5 py-12">
      <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">Les podcasts</p>
      <h1 className="font-titre text-3xl sm:text-4xl font-semibold mt-2">
        {data ? `${data.stats.podcastEpisodes} épisodes, ${data.shows.length} voix, un chemin` : "Un chemin, plusieurs voix"}
      </h1>
      <p className="text-muted-foreground text-sm mt-3 max-w-2xl leading-relaxed">
        Scripts intégraux prêts à enregistrer : bible du podcast, identité sonore, structure minutée,
        pratiques dites deux fois. Chaque épisode peut être écouté en synthèse vocale ou lu tel qu&apos;il
        doit être dit.
      </p>

      {isError && <QueryError onRetry={() => refetch()} label="les podcasts" />}
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {!isError && isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)
          : data?.shows.map((s, i) => {
              const prod = PRODUCTS[s.product];
              if (!prod) return null;
              const Icon = prod.icon;
              return (
                <motion.div key={s.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <Card
                    className="overflow-hidden hover:border-[#c9a227]/50 transition-all cursor-pointer h-full"
                    onClick={() => navigate({ name: "podcast-show", slug: s.slug })}
                  >
                    <CardContent className="p-0 flex flex-col sm:flex-row">
                      <div className="relative sm:w-40 h-44 sm:h-auto aspect-square sm:aspect-auto shrink-0">
                        <Image src={s.cover} alt={`Pochette ${s.title}`} fill sizes="160px" className="object-cover" />
                      </div>
                      <div className="p-5 flex-1">
                        <Badge variant="outline" className={prod.badge}>
                          <Icon className="h-3 w-3 mr-1" aria-hidden />
                          {prod.short}
                        </Badge>
                        <h2 className="font-titre text-xl font-semibold mt-2.5 leading-snug">{s.title}</h2>
                        {s.arabic && <p dir="rtl" className="font-arabic text-lg text-[#d9b356]/80 mt-0.5">{s.arabic}</p>}
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{s.format}</p>
                        <p className="text-sm text-[#d9b356] mt-3 inline-flex items-center gap-1.5 font-medium">
                          <Mic2 className="h-3.5 w-3.5" aria-hidden />
                          {s.episodeCount} épisodes <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
      </div>
    </div>
  );
}
