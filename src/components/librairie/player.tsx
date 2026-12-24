"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Gauge, Loader2, Pause, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { usePlayer } from "@/lib/store";
import { STATIC } from "@/lib/api";

/**
 * Global bottom player — synthesizes the episode script chunk-by-chunk
 * and plays the queue seamlessly.
 * Serveur : POST /api/tts (≤1000 chars par requête, cache disque).
 * Statique (GitHub Pages) : SpeechSynthesis du navigateur — aucun serveur.
 */
export function Player() {
  const p = usePlayer();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [chunkIndex, setChunkIndex] = useState(0);
  const objectUrlRef = useRef<string | null>(null);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  /** Mode statique : lit un chunk via SpeechSynthesis, enchaîne au onend. */
  const speakChunk = useCallback((idx: number, speed: number) => {
    const { chunks } = usePlayer.getState();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      usePlayer.setState({ loading: false, error: "Synthèse vocale non supportée par ce navigateur." });
      usePlayer.getState().pause();
      return;
    }
    if (idx >= chunks.length) {
      usePlayer.getState().pause();
      usePlayer.setState({ current: 0 });
      setChunkIndex(0);
      return;
    }
    setChunkIndex(idx);
    usePlayer.setState({ current: idx, loading: false });
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(chunks[idx]);
    u.lang = "fr-FR";
    u.rate = Math.max(0.5, Math.min(2, speed / 0.9));
    u.onend = () => {
      const st = usePlayer.getState();
      if (!st.playing) return; // pause ou stop pendant la lecture
      if (idx + 1 < st.chunks.length) st.next();
      else {
        st.pause();
        usePlayer.setState({ current: 0 });
        setChunkIndex(0);
      }
    };
    u.onerror = () => {
      usePlayer.setState({ loading: false, error: "Synthèse vocale interrompue — réessayez." });
      usePlayer.getState().pause();
    };
    window.speechSynthesis.speak(u);
  }, []);

  const loadAndPlay = useCallback(
    async (idx: number) => {
      const { chunks, speed } = usePlayer.getState();
      if (idx >= chunks.length) {
        usePlayer.getState().pause();
        setChunkIndex(0);
        usePlayer.setState({ current: 0 });
        return;
      }
      if (STATIC) {
        speakChunk(idx, speed);
        return;
      }
      setChunkIndex(idx);
      usePlayer.setState({ current: idx, loading: true });
      stopAudio();
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: chunks[idx], speed }),
        });
        if (!res.ok) throw new Error(`tts ${res.status}`);
        const buf = await res.arrayBuffer();
        const url = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
        objectUrlRef.current = url;
        const audio = audioRef.current;
        if (!audio) return;
        audio.src = url;
        usePlayer.setState({ loading: false });
        try {
          await audio.play();
        } catch {
          /* autoplay refusal — user must press play */
        }
      } catch (e) {
        console.error(e);
        usePlayer.setState({ loading: false, error: "Synthèse vocale indisponible — réessayez." });
        usePlayer.getState().pause();
      }
    },
    [stopAudio]
  );

  // main playback driver
  useEffect(() => {
    if (!p.playing || p.chunks.length === 0) return;
    void loadAndPlay(p.current);
  }, [p.playing, p.current, p.chunks.length]);

  // speed change → reload current chunk
  useEffect(() => {
    const audio = audioRef.current;
    if (STATIC) {
      // SpeechSynthesis : on relit le chunk courant à la nouvelle vitesse
      if (p.playing && usePlayer.getState().chunks.length > 0) {
        speakChunk(usePlayer.getState().current, p.speed);
      }
      return;
    }
    if (!audio || !p.playing || audio.paused === false) {
      if (audio && !audio.paused) {
        audio.playbackRate = Math.max(0.5, Math.min(2, p.speed / 0.9));
      }
    }
  }, [p.speed, speakChunk]);

  if (!p.episodeId) return null;

  const total = p.chunks.length;
  const pct = total > 0 ? Math.round((p.current / total) * 100) : 0;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 border-t border-[#907521]/50 bg-[#0d1424]/97 backdrop-blur-md"
      role="region"
      aria-label="Lecteur audio de l'épisode"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <audio
        ref={audioRef}
        onEnded={() => {
          if (chunkIndex + 1 < p.chunks.length) {
            usePlayer.getState().next();
          } else {
            usePlayer.getState().pause();
            usePlayer.setState({ current: 0 });
            setChunkIndex(0);
          }
        }}
        className="hidden"
      />
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3 sm:gap-4">
        {/* play / pause */}
        <Button
          size="icon"
          onClick={() => {
            const st = usePlayer.getState();
            if (st.playing) {
              stopAudio();
              st.pause();
            } else {
              if (st.current >= st.chunks.length) usePlayer.setState({ current: 0 });
              st.play();
            }
          }}
          className="shrink-0 rounded-full bg-[#c9a227] text-[#0a0f1c] hover:bg-[#d9b356] h-10 w-10"
          aria-label={p.playing ? "Pause" : "Lecture"}
        >
          {p.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : p.playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>

        {/* infos */}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-[#efe0b0] truncate">{p.title}</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="h-1 flex-1 rounded-full bg-[#22304a] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#907521] to-[#d9b356] transition-all duration-500"
                style={{ width: `${Math.max(4, pct)}%` }}
              />
            </div>
            <span className="text-[10px] text-muted-foreground shrink-0 tabular-nums">
              {p.current + 1}/{total}
            </span>
          </div>
          {p.error && <p className="text-[10px] text-[#e08b7e] mt-1">{p.error}</p>}
          {p.truncated && !p.error && (
            <p className="text-[10px] text-[#cbb98a] mt-1">
              Lecture limitée à l&apos;essentiel du script — le texte intégral reste lisible dans la page.
            </p>
          )}
        </div>

        {/* speed */}
        <div className="hidden sm:flex items-center gap-2 shrink-0 w-36" aria-label="Vitesse de lecture">
          <Gauge className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <Slider
            value={[p.speed]}
            min={0.5}
            max={2}
            step={0.1}
            onValueChange={(v) => usePlayer.setState({ speed: v[0] })}
            className="flex-1"
            aria-label="Vitesse de lecture"
          />
          <span className="text-[10px] text-muted-foreground tabular-nums w-8">{p.speed.toFixed(1)}×</span>
        </div>

        {/* stop */}
        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            stopAudio();
            usePlayer.getState().close();
          }}
          className="shrink-0 text-muted-foreground hover:text-foreground"
          aria-label="Fermer le lecteur"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
