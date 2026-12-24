import React, { useEffect, useState } from "react";

/**
 * Hero instrument: a lightweight static poster of the TS07 (rendered from the same three.js
 * model at the hero pose, /ts07-poster.webp, ~28 KB) shows immediately. The live 3D chunk is
 * loaded once the browser is idle and crossfades in after its first frame has been drawn.
 * On Save-Data, 2g/3g connections, or when WebGL is unavailable, only the poster is shown and
 * the three.js chunk is never downloaded.
 */

const TotalStation3D = React.lazy(() => import("./TotalStation3D"));

const POSTER_SRC = "/ts07-poster.webp";

type HeroState = "poster" | "loading" | "live" | "poster-only";

type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

function shouldUsePosterOnly(): boolean {
  if (typeof window === "undefined") return true;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && ["slow-2g", "2g", "3g"].includes(conn.effectiveType)) return true;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    return true;
  }
  return false;
}

/** Keeps the poster on screen if the 3D chunk fails to download or throws. */
class Live3DBoundary extends React.Component<{ onError: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroTotalStation({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [state, setState] = useState<HeroState>("poster");

  useEffect(() => {
    if (shouldUsePosterOnly()) {
      setState("poster-only");
      return;
    }
    // Let the poster and the rest of the page settle before pulling the 3D chunk.
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const begin = () => setState((s) => (s === "poster" ? "loading" : s));
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(begin, { timeout: 1200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(begin, 300);
    return () => window.clearTimeout(t);
  }, []);

  const live = state === "live";
  const mount3D = state === "loading" || state === "live";

  return (
    <div
      className="absolute inset-0"
      data-hero-3d={state}
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 96%)",
        maskImage: "linear-gradient(to bottom, #000 62%, transparent 96%)",
      }}
    >
      <img
        src={POSTER_SRC}
        alt=""
        aria-hidden="true"
        width={840}
        height={1026}
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      {mount3D && (
        <Live3DBoundary onError={() => setState("poster-only")}>
          <React.Suspense fallback={null}>
            <TotalStation3D
              reducedMotion={reducedMotion}
              onReady={() => setState((s) => (s === "poster-only" ? s : "live"))}
              onFailed={() => setState("poster-only")}
            />
          </React.Suspense>
        </Live3DBoundary>
      )}
    </div>
  );
}
