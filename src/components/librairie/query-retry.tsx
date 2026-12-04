"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

/**
 * État de chargement en erreur avec bouton de relance.
 * Utilisé par toutes les vues de liste : un fetch raté ne laisse
 * plus jamais la page vide sans issue — l'utilisateur relance d'un clic.
 */
export function QueryError({ onRetry, label }: { onRetry: () => void; label?: string }) {
  return (
    <div className="mt-10 rounded-xl border border-[#d97e5e]/50 bg-[#d97e5e]/10 p-6 text-center" role="alert">
      <p className="flex items-center justify-center gap-2 text-sm font-semibold text-[#e8a184]">
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />
        Impossible de charger {label ?? "le contenu"} — la connexion a échoué.
      </p>
      <p className="text-xs text-muted-foreground mt-1.5">
        Vérifiez votre connexion puis relancez : le contenu est bien présent, c&apos;est le chargement qui a échoué.
      </p>
      <button
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#c9a227] bg-[#c9a227]/15 px-4 py-2 text-xs font-semibold text-[#d9b356] transition-colors hover:bg-[#c9a227]/25"
      >
        <RefreshCw className="h-3.5 w-3.5" aria-hidden />
        Réessayer
      </button>
    </div>
  );
}
