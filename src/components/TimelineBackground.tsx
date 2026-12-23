import { useEffect, useRef, type RefObject } from "react";

export interface TimelineChapter {
  id: string;
  label: string;
  short: string;
  fallback: number;
}

export interface TimelineActiveChapter {
  id: string;
  label: string;
  short: string;
}

interface TimelineBackgroundProps {
  intensity?: number;
  chapters?: TimelineChapter[];
  timecodeElRef?: RefObject<HTMLElement>;
  onActiveChapterChange?: (chapter: TimelineActiveChapter) => void;
}

const PAL = {
  bg: "#080d10",
  primaryRgb: "45, 212, 191", // Teal #2dd4bf
  secondaryRgb: "245, 158, 11", // Warm Amber #f59e0b
  inkRgb: "241, 245, 249",
};

const H_TRACKS = ["V3", "V2", "V1", "FX", "A1", "A2"] as const;
const V_TRACKS = [
  { label: "V1", xFrac: 0.24, wFrac: 0.19, parallax: 0.34, drift: 0.005 },
  { label: "FX", xFrac: 0.52, wFrac: 0.17, parallax: 0.52, drift: 0.003 },
  { label: "A1", xFrac: 0.78, wFrac: 0.16, parallax: 0.26, drift: 0.004 },
] as const;

export const DEFAULT_TIMELINE_CHAPTERS: TimelineChapter[] = [
  { id: "home", label: "01 HERO", short: "HERO", fallback: 0.0 },
  { id: "about", label: "02 ABOUT", short: "ABOUT", fallback: 0.3 },
  { id: "work", label: "03 WORK", short: "WORK", fallback: 0.58 },
  { id: "skills", label: "04 SKILLS", short: "SKILLS", fallback: 0.85 },
];

interface HClip {
  track: number;
  start: number;
  width: number;
  alt: boolean;
  hasKf: boolean;
  kfRatio: number;
  parallax: number;
  drift: number;
}

interface VClip {
  track: number;
  start: number;
  h: number;
  alt: boolean;
  hasKf: boolean;
  kfRatio: number;
}

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildHorizontalClips(): HClip[] {
  const rand = seeded(4201);
  const clips: HClip[] = [];
  for (let t = 0; t < H_TRACKS.length; t++) {
    let cursor = -0.35 + rand() * 0.14;
    const parallax = 0.22 + (t % 3) * 0.14;
    const drift = 0.004 + (t % 2 === 0 ? 0.003 : 0.0015);
    while (cursor < 2.2) {
      const w = 0.08 + rand() * 0.15;
      const gap = 0.05 + rand() * 0.11;
      clips.push({
        track: t,
        start: cursor,
        width: w,
        alt: rand() > 0.62,
        hasKf: rand() > 0.38,
        kfRatio: 0.25 + rand() * 0.5,
        parallax,
        drift,
      });
      cursor += w + gap;
    }
  }
  return clips;
}

function buildVerticalClips(): VClip[] {
  const rand = seeded(8817);
  const clips: VClip[] = [];
  V_TRACKS.forEach((_, ti) => {
    let cursor = -0.2 + rand() * 0.12;
    while (cursor < 1.9) {
      const h = 0.09 + rand() * 0.14;
      const gap = 0.07 + rand() * 0.12;
      clips.push({
        track: ti,
        start: cursor,
        h,
        alt: rand() > 0.58,
        hasKf: rand() > 0.42,
        kfRatio: 0.2 + rand() * 0.6,
      });
      cursor += h + gap;
    }
  });
  return clips;
}

const H_CLIPS = buildHorizontalClips();
const V_CLIPS = buildVerticalClips();

function formatTimecode(secs: number): string {
  const fps = 24;
  const frames = Math.floor(Math.max(0, secs) * fps);
  const ff = frames % fps;
  const ss = Math.floor(frames / fps) % 60;
  const mm = Math.floor(frames / (fps * 60)) % 60;
  const hh = Math.floor(frames / (fps * 3600));
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(hh)}:${p(mm)}:${p(ss)}:${p(ff)}`;
}

function roundRectPath(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.lineTo(x + w - rr, y);
  c.quadraticCurveTo(x + w, y, x + w, y + rr);
  c.lineTo(x + w, y + h - rr);
  c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  c.lineTo(x + rr, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - rr);
  c.lineTo(x, y + rr);
  c.quadraticCurveTo(x, y, x + rr, y);
  c.closePath();
}

function drawDiamond(c: CanvasRenderingContext2D, cx: number, cy: number, sz: number) {
  c.beginPath();
  c.moveTo(cx, cy - sz);
  c.lineTo(cx + sz, cy);
  c.lineTo(cx, cy + sz);
  c.lineTo(cx - sz, cy);
  c.closePath();
}

const TimelineBackground = ({
  intensity = 0.82,
  chapters = DEFAULT_TIMELINE_CHAPTERS,
  timecodeElRef,
  onActiveChapterChange,
}: TimelineBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onChapterChangeRef = useRef(onActiveChapterChange);
  const timecodeRefHolder = useRef(timecodeElRef);

  onChapterChangeRef.current = onActiveChapterChange;
  timecodeRefHolder.current = timecodeElRef;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    let prefersReduced = motionQuery ? motionQuery.matches : false;
    let width = Math.max(1, window.innerWidth);
    let height = Math.max(1, window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isMobileAxis = width < 768;
    let axisBlend = isMobileAxis ? 1 : 0; // 0 = Horizontal (Laptop L->R), 1 = Vertical (Mobile T->B)
    let simTime = 0;
    let lastTs = 0;
    let targetScroll = 0;
    let smoothScroll = 0;
    let prevSmooth = 0;
    let scrollVel = 0;
    let mx = 0.5;
    let tx = 0.5;
    let rafId: number | null = null;
    let lastTimecode = "";
    let lastChapterId = "";

    let chapterStops = chapters.map((ch) => ({
      id: ch.id,
      label: ch.label,
      short: ch.short,
      pct: ch.fallback,
    }));

    const measureChapterStops = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      chapterStops = chapters.map((ch) => {
        const el = document.getElementById(ch.id);
        if (!el) {
          return { id: ch.id, label: ch.label, short: ch.short, pct: ch.fallback };
        }
        const rect = el.getBoundingClientRect();
        const docTop = Math.max(0, rect.top + window.scrollY - 96);
        return {
          id: ch.id,
          label: ch.label,
          short: ch.short,
          pct: Math.max(0, Math.min(1, docTop / maxScroll)),
        };
      });
    };

    const getActiveChapter = (progress: number) => {
      let act = chapterStops[0];
      for (let i = 0; i < chapterStops.length; i++) {
        if (progress + 0.04 >= chapterStops[i].pct) {
          act = chapterStops[i];
        }
      }
      return act;
    };

    const syncSize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      isMobileAxis = width < 768;
      measureChapterStops();
      updateScrollTarget();
    };

    const updateScrollTarget = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (width > 0) {
        tx = Math.max(0, Math.min(1, e.clientX / width));
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
    };

    const renderHorizontal = (
      w: number,
      h: number,
      progress: number,
      t: number,
      vel: number,
      alphaWeight: number
    ) => {
      ctx.save();
      ctx.globalAlpha = alphaWeight;

      const phRatio = Math.max(0.06, Math.min(0.94, 0.08 + progress * 0.84 + (mx - 0.5) * 0.05));
      const phX = Math.round(phRatio * w) + 0.5;
      const rulerY = 82;
      const topTrackY = Math.max(rulerY + 34, h * 0.19);
      const trackSpan = (h - 36 - topTrackY) / H_TRACKS.length;
      const clipH = Math.min(36, Math.max(20, trackSpan * 0.54));

      // Ambient radial key light tracking horizontal playhead
      const glow = ctx.createRadialGradient(
        phX,
        h * 0.38,
        12,
        phX,
        h * 0.45,
        Math.max(w, h) * 0.72
      );
      glow.addColorStop(0, `rgba(${PAL.primaryRgb}, ${(0.11 + vel * 0.06) * intensity})`);
      glow.addColorStop(0.55, `rgba(${PAL.secondaryRgb}, ${0.03 * intensity})`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Top ruler hairline & ticks
      ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.12 * intensity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, rulerY + 0.5);
      ctx.lineTo(w, rulerY + 0.5);
      ctx.stroke();

      const majorGap = 132;
      const shiftPx = progress * w * 1.1 + t * 5;
      const offset = shiftPx % majorGap;
      const baseIdx = Math.floor(shiftPx / majorGap);
      ctx.font = "12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";

      let localIdx = -1;
      for (let x = -offset; x < w + majorGap; x += majorGap) {
        localIdx++;
        const txPos = Math.round(x) + 0.5;
        ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.18 * intensity})`;
        ctx.beginPath();
        ctx.moveTo(txPos, rulerY - 9);
        ctx.lineTo(txPos, rulerY);
        ctx.stroke();

        const sec = Math.max(0, (baseIdx + localIdx) * 3) % 90;
        ctx.fillStyle = `rgba(${PAL.inkRgb}, ${0.24 * intensity})`;
        ctx.fillText(formatTimecode(sec).slice(0, 8), txPos + 5, rulerY - 10);

        ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.08 * intensity})`;
        for (let m = 1; m < 4; m++) {
          const subX = Math.round(x + (majorGap / 4) * m) + 0.5;
          ctx.beginPath();
          ctx.moveTo(subX, rulerY - 4);
          ctx.lineTo(subX, rulerY);
          ctx.stroke();
        }
      }

      // Chapter markers along top ruler
      const activeChapter = getActiveChapter(progress);
      for (let i = 0; i < chapterStops.length; i++) {
        const ch = chapterStops[i];
        const cx = Math.round((0.08 + ch.pct * 0.84) * w) + 0.5;
        const isAct = activeChapter && ch.id === activeChapter.id;
        ctx.fillStyle = isAct
          ? `rgba(${PAL.secondaryRgb}, ${0.9 * intensity})`
          : `rgba(${PAL.inkRgb}, ${0.24 * intensity})`;
        drawDiamond(ctx, cx, rulerY + 12, isAct ? 3.8 : 2.6);
        ctx.fill();
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(ch.short, cx, rulerY + 19);
      }

      // Horizontal track lanes & labels
      for (let tr = 0; tr < H_TRACKS.length; tr++) {
        const cy = topTrackY + tr * trackSpan + trackSpan * 0.5;
        ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.06 * intensity})`;
        ctx.beginPath();
        ctx.moveTo(0, Math.round(cy) + 0.5);
        ctx.lineTo(w, Math.round(cy) + 0.5);
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillStyle = `rgba(${PAL.inkRgb}, ${0.22 * intensity})`;
        ctx.fillText(H_TRACKS[tr], 14, cy);
      }

      // Clips gliding Left -> Right parallax
      const spanW = 1.65;
      for (let i = 0; i < H_CLIPS.length; i++) {
        const c = H_CLIPS[i];
        const cy = topTrackY + c.track * trackSpan + trackSpan * 0.5;
        const y = cy - clipH * 0.5;
        const travel = progress * c.parallax * 1.15 + t * c.drift;
        const normX = (((c.start - travel) % spanW) + spanW) % spanW - 0.32;
        const x = normX * w;
        const cw = c.width * w;
        if (x + cw < -12 || x > w + 12) continue;

        const active = phX >= x && phX <= x + cw;
        const rgb = c.alt ? PAL.secondaryRgb : PAL.primaryRgb;

        roundRectPath(ctx, x, y, cw, clipH, 6);
        ctx.fillStyle = `rgba(${rgb}, ${(active ? 0.2 : 0.065) * intensity})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${rgb}, ${(active ? 0.58 : 0.24) * intensity})`;
        ctx.lineWidth = active ? 1.25 : 1;
        ctx.stroke();

        if (c.hasKf) {
          const kx = x + cw * c.kfRatio;
          const glint = Math.max(0, 1 - Math.abs(phX - kx) / 44);
          drawDiamond(ctx, kx, cy, 3 + glint * 2.2);
          ctx.fillStyle = `rgba(${rgb}, ${(0.24 + glint * 0.72) * intensity})`;
          ctx.fill();
          if (glint > 0.1) {
            ctx.beginPath();
            ctx.arc(kx, cy, 7 + glint * 6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${glint * 0.18 * intensity})`;
            ctx.fill();
          }
        }
      }

      // Playhead vertical glow halo & crisp line
      const haloW = 28 + vel * 22;
      const phGlow = ctx.createLinearGradient(phX - haloW, 0, phX + haloW, 0);
      phGlow.addColorStop(0, `rgba(${PAL.primaryRgb}, 0)`);
      phGlow.addColorStop(0.5, `rgba(${PAL.primaryRgb}, ${(0.2 + vel * 0.12) * intensity})`);
      phGlow.addColorStop(1, `rgba(${PAL.primaryRgb}, 0)`);
      ctx.fillStyle = phGlow;
      ctx.fillRect(phX - haloW, rulerY, haloW * 2, h - rulerY);

      ctx.strokeStyle = `rgba(${PAL.primaryRgb}, ${(0.85 + vel * 0.15) * intensity})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(phX, rulerY);
      ctx.lineTo(phX, h);
      ctx.stroke();

      // Downward cap on top ruler
      ctx.fillStyle = `rgba(${PAL.primaryRgb}, ${0.95 * intensity})`;
      ctx.beginPath();
      ctx.moveTo(phX - 5.5, rulerY - 7);
      ctx.lineTo(phX + 5.5, rulerY - 7);
      ctx.lineTo(phX + 5.5, rulerY - 2);
      ctx.lineTo(phX, rulerY + 3.5);
      ctx.lineTo(phX - 5.5, rulerY - 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const renderVertical = (
      w: number,
      h: number,
      progress: number,
      t: number,
      vel: number,
      alphaWeight: number
    ) => {
      ctx.save();
      ctx.globalAlpha = alphaWeight;

      const railX = 22;
      const phY = Math.round((0.14 + progress * 0.7) * h) + 0.5;

      // Ambient radial key light tracking vertical playhead
      const glow = ctx.createRadialGradient(
        w * 0.5,
        phY,
        10,
        w * 0.5,
        phY,
        Math.max(w, h) * 0.72
      );
      glow.addColorStop(0, `rgba(${PAL.primaryRgb}, ${(0.12 + vel * 0.06) * intensity})`);
      glow.addColorStop(0.55, `rgba(${PAL.secondaryRgb}, ${0.03 * intensity})`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Vertical column guides
      for (let ti = 0; ti < V_TRACKS.length; ti++) {
        const cx = Math.round(V_TRACKS[ti].xFrac * w) + 0.5;
        ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.05 * intensity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, h);
        ctx.stroke();
      }

      // Floating vertical clips
      const spanY = 1.6;
      for (let i = 0; i < V_CLIPS.length; i++) {
        const c = V_CLIPS[i];
        const tr = V_TRACKS[c.track];
        const travel = progress * tr.parallax * 1.1 + t * tr.drift;
        const normY = (((c.start - travel) % spanY) + spanY) % spanY - 0.25;
        const y = normY * h;
        const ch = c.h * h;
        if (y + ch < -12 || y > h + 12) continue;

        const cw = Math.max(26, Math.min(82, tr.wFrac * w));
        const x = tr.xFrac * w - cw * 0.5;
        const active = phY >= y && phY <= y + ch;
        const rgb = c.alt ? PAL.secondaryRgb : PAL.primaryRgb;

        roundRectPath(ctx, x, y, cw, ch, 6);
        ctx.fillStyle = `rgba(${rgb}, ${(active ? 0.2 : 0.065) * intensity})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${rgb}, ${(active ? 0.58 : 0.24) * intensity})`;
        ctx.lineWidth = active ? 1.25 : 1;
        ctx.stroke();

        if (c.hasKf) {
          const ky = y + ch * c.kfRatio;
          const kx = x + cw * 0.5;
          const glint = Math.max(0, 1 - Math.abs(phY - ky) / 46);
          drawDiamond(ctx, kx, ky, 2.8 + glint * 2.1);
          ctx.fillStyle = `rgba(${rgb}, ${(0.24 + glint * 0.72) * intensity})`;
          ctx.fill();
          if (glint > 0.12) {
            ctx.beginPath();
            ctx.arc(kx, ky, 7 + glint * 5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${glint * 0.18 * intensity})`;
            ctx.fill();
          }
        }
      }

      // Left-edge vertical timecode rail & ticks
      ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.12 * intensity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(railX + 0.5, 0);
      ctx.lineTo(railX + 0.5, h);
      ctx.stroke();

      const tickGap = 76;
      const railShift = (progress * h * 1.4 + t * 6) % tickGap;
      const baseIdx = Math.floor((progress * h * 1.4 + t * 6) / tickGap);
      ctx.font = "12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";

      let localIdx = -1;
      for (let y = -railShift; y < h + tickGap; y += tickGap) {
        localIdx++;
        const ty = Math.round(y) + 0.5;
        ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.18 * intensity})`;
        ctx.beginPath();
        ctx.moveTo(railX - 7, ty);
        ctx.lineTo(railX, ty);
        ctx.stroke();

        if ((baseIdx + localIdx) % 2 === 0 && y > 76 && y < h - 90) {
          const sec = (Math.abs(baseIdx + localIdx) * 3) % 90;
          ctx.fillStyle = `rgba(${PAL.inkRgb}, ${0.22 * intensity})`;
          ctx.fillText(String(sec).padStart(2, "0"), 3, ty - 10);
        }

        ctx.strokeStyle = `rgba(${PAL.inkRgb}, ${0.08 * intensity})`;
        for (let m = 1; m < 4; m++) {
          const sy = Math.round(y + (tickGap / 4) * m) + 0.5;
          ctx.beginPath();
          ctx.moveTo(railX - 3.5, sy);
          ctx.lineTo(railX, sy);
          ctx.stroke();
        }
      }

      // Playhead horizontal glow & crisp scanline
      const glowH = 26 + vel * 22;
      const phGlow = ctx.createLinearGradient(0, phY - glowH, 0, phY + glowH);
      phGlow.addColorStop(0, `rgba(${PAL.primaryRgb}, 0)`);
      phGlow.addColorStop(0.5, `rgba(${PAL.primaryRgb}, ${(0.2 + vel * 0.12) * intensity})`);
      phGlow.addColorStop(1, `rgba(${PAL.primaryRgb}, 0)`);
      ctx.fillStyle = phGlow;
      ctx.fillRect(railX, phY - glowH, w - railX, glowH * 2);

      ctx.strokeStyle = `rgba(${PAL.primaryRgb}, ${(0.85 + vel * 0.15) * intensity})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(railX, phY);
      ctx.lineTo(w, phY);
      ctx.stroke();

      // Right-pointing cap docked on left rail
      ctx.fillStyle = `rgba(${PAL.primaryRgb}, ${0.95 * intensity})`;
      ctx.beginPath();
      ctx.moveTo(railX - 6, phY - 5);
      ctx.lineTo(railX - 1, phY - 5);
      ctx.lineTo(railX + 5, phY);
      ctx.lineTo(railX - 1, phY + 5);
      ctx.lineTo(railX - 6, phY + 5);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const frame = (ts: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;

      simTime += dt * (prefersReduced ? 0.12 : 1.0);
      prevSmooth = smoothScroll;
      smoothScroll += (targetScroll - smoothScroll) * Math.min(1, dt * 7.8);
      scrollVel = Math.min(1, (Math.abs(smoothScroll - prevSmooth) / Math.max(0.001, dt)) * 1.4);
      mx += (tx - mx) * Math.min(1, dt * 5.0);

      // Smooth axis crossfade between Laptop (0) & Mobile (1)
      const targetBlend = isMobileAxis ? 1 : 0;
      axisBlend += (targetBlend - axisBlend) * Math.min(1, dt * 9.0);
      if (Math.abs(targetBlend - axisBlend) < 0.004) axisBlend = targetBlend;

      // Update live SMPTE timecode via DOM ref (zero React re-renders at 60fps)
      const tcEl = timecodeRefHolder.current?.current;
      if (tcEl) {
        const tc = formatTimecode(smoothScroll * 90);
        if (tc !== lastTimecode) {
          lastTimecode = tc;
          tcEl.textContent = tc;
        }
      }

      // Notify parent only when the active chapter changes
      const activeChapter = getActiveChapter(smoothScroll);
      if (activeChapter && activeChapter.id !== lastChapterId) {
        lastChapterId = activeChapter.id;
        onChapterChangeRef.current?.({
          id: activeChapter.id,
          label: activeChapter.label,
          short: activeChapter.short,
        });
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = PAL.bg;
      ctx.fillRect(0, 0, width, height);

      const hAlpha = 1 - axisBlend;
      const vAlpha = axisBlend;
      if (hAlpha > 0.01) {
        renderHorizontal(width, height, smoothScroll, simTime, scrollVel, hAlpha);
      }
      if (vAlpha > 0.01) {
        renderVertical(width, height, smoothScroll, simTime, scrollVel, vAlpha);
      }

      ctx.restore();
      rafId = requestAnimationFrame(frame);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        lastTs = 0;
        if (rafId === null) {
          rafId = requestAnimationFrame(frame);
        }
      }
    };

    syncSize();
    smoothScroll = targetScroll;

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            measureChapterStops();
            updateScrollTarget();
          })
        : null;
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    window.addEventListener("resize", syncSize);
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery?.addEventListener?.("change", onMotionChange);

    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, [intensity, chapters]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none block"
    />
  );
};

export default TimelineBackground;
