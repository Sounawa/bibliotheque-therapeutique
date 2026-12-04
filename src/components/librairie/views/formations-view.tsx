"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import { fetchJson } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import { useNav } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function FormationsView() {
  const navigate = useNav((s) => s.navigate);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["bootstrap"], queryFn: fetchJson.bootstrap });

  return (
    <div className="fade-up mx-auto max-w-6xl px-5 py-12">
      <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">Les formations</p>
      <h1 className="font-titre text-3xl sm:text-4xl font-semibold mt-2">
        {data ? `Dix formations, ${data.stats.formationEpisodes} épisodes rédigés` : "Dix formations"}
      </h1>
      <p className="text-muted-foreground text-sm mt-3 max-w-2xl leading-relaxed">
        La méditation coranique déclinée pour chaque public : musulmans, professionnels, parents,
        enfants — chaque formation en trois niveaux avec jalons mesurés.
      </p>

      {isError && <QueryError onRetry={() => refetch()} label="les formations" />}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {!isError && isLoading
          ? Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)
          : data?.formations.map((f, i) => (
              <motion.div key={f.code} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.3) }}>
                <Card
                  className="h-full hover:border-[#c9a227]/50 transition-all cursor-pointer"
                  onClick={() => navigate({ name: "formation", code: f.code })}
                >
                  <CardContent className="p-5 h-full flex flex-col">
                    <div className="flex items-center justify-between">
                      <GraduationCap className="h-5 w-5 text-[#c9a227]/70" aria-hidden />
                      <Badge variant="outline" className="border-[#66bb6a]/50 text-[#8fd494] text-[10px]">
                        {f.episodeCount} ép.
                      </Badge>
                    </div>
                    <h2 className="font-titre text-lg font-semibold mt-3 leading-snug">{f.name}</h2>
                    <p className="text-xs text-muted-foreground mt-1">{f.audience}</p>
                    <p className="text-xs text-muted-foreground/90 mt-2.5 leading-relaxed flex-1 line-clamp-3">
                      {f.promise}
                    </p>
                    <p className="text-xs text-[#d9b356] mt-3 inline-flex items-center gap-1 font-medium">
                      Ouvrir <ArrowRight className="h-3 w-3" aria-hidden />
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
      </div>
    </div>
  );
}
