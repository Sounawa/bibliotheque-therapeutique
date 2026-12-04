"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { AppShell } from "@/components/librairie/app-shell";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 2 * 60 * 1000,
      // résilience : 3 essais espacés + refetch au retour sur l'onglet / à la reconnexion,
      // pour qu'un chargement raté ne laisse jamais une vue vide sans relance.
      retry: 3,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 4000),
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
  },
});

export default function Page() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppShell />
    </QueryClientProvider>
  );
}
