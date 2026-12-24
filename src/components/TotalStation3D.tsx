import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildTotalStation, setupStudio } from "./ts07/buildTS07";

/**
 * Real-time 3D Leica FlexLine TS07 total station (procedural three.js, see ./ts07/buildTS07.ts).
 * - The alidade (standard + keyboards + telescope) turns around its vertical axis with page scroll,
 *   smoothed with damping, plus a very slow idle turn and a subtle float.
 * - Telescope tilts slightly with scroll.
 * - Transparent canvas, DPR capped at 2, rendering pauses when off-screen / tab hidden.
 * - prefers-reduced-motion: renders one static, nicely angled pose.
 */

type Props = {
  className?: string;
  reducedMotion?: boolean;
  /** Fires once the first frame has been drawn to the canvas. */
  onReady?: () => void;
  /** Fires when WebGL could not be started (the caller keeps its static poster). */
  onFailed?: () => void;
};

export default function TotalStation3D({ className = "", reducedMotion = false, onReady, onFailed }: Props) {
  const onReadyRef = useRef(onReady);
  const onFailedRef = useRef(onFailed);
  onReadyRef.current = onReady;
  onFailedRef.current = onFailed;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      onFailedRef.current?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.pointerEvents = "none";
    renderer.domElement.setAttribute("aria-hidden", "true");
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const disposeStudio = setupStudio(renderer, scene);

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 2.3, 12.2);
    camera.lookAt(0, 0.1, 0);

    const ts = buildTotalStation();
    const stage = new THREE.Group();
    stage.add(ts.root);
    scene.add(stage);

    // sizing
    let w = 1;
    let h = 1;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole instrument in frame on narrow/tall canvases
      const fitFov = camera.aspect < 0.85 ? 30 / Math.max(0.62, camera.aspect / 0.85) : 30;
      camera.fov = fitFov;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) renderer.render(scene, camera);
    });
    ro.observe(wrap);

    const BASE_ANGLE = -0.62; // pleasant 3/4 view showing the front display
    const RAD_PER_PX = (Math.PI * 2) / 900; // one full turn per ~900px of scroll
    let current = BASE_ANGLE + window.scrollY * RAD_PER_PX;
    let idle = 0;
    let tilt = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;
    let visible = true;
    let firstFrame = true;

    const pose = (angle: number, tiltX: number, floatY: number) => {
      ts.alidade.rotation.y = angle;
      ts.telescope.rotation.x = tiltX;
      stage.position.y = floatY;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      idle += dt * 0.12; // very slow idle turn (rad/s)
      const target = BASE_ANGLE + window.scrollY * RAD_PER_PX + idle;
      const k = 1 - Math.exp(-dt * 5); // frame-rate independent damping
      current += (target - current) * k;
      const tiltTarget = -0.08 + Math.sin(window.scrollY / 520) * 0.16;
      tilt += (tiltTarget - tilt) * k;
      pose(current, tilt, Math.sin(now / 1400) * 0.05);
      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        setReady(true);
        onReadyRef.current?.();
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    if (reducedMotion) {
      pose(BASE_ANGLE, -0.06, 0);
      renderer.render(scene, camera);
      setReady(true);
      onReadyRef.current?.();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !document.hidden) start();
        else stop();
      },
      { rootMargin: "120px" },
    );
    io.observe(wrap);
    const onVis = () => (document.hidden ? stop() : visible && start());
    document.addEventListener("visibilitychange", onVis);

    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
      setReady(false);
      onFailedRef.current?.();
    };
    renderer.domElement.addEventListener("webglcontextlost", onLost);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      ts.dispose();
      disposeStudio();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
      data-ts-ready={ready ? "1" : "0"}
      data-ts-failed={failed ? "1" : "0"}
    />
  );
}
