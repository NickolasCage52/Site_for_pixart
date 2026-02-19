"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useTheme } from "./ThemeProvider";

interface Candle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
  flickerSpeed: number;
  opacity: number;
}

function createCandle(width: number, height: number): Candle {
  return {
    x: Math.random() * width,
    y: height + Math.random() * 200,
    size: 8 + Math.random() * 16,
    speed: 0.15 + Math.random() * 0.35,
    drift: (Math.random() - 0.5) * 0.3,
    phase: Math.random() * Math.PI * 2,
    flickerSpeed: 0.02 + Math.random() * 0.03,
    opacity: 0.2 + Math.random() * 0.3,
  };
}

export function CandleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const candlesRef = useRef<Candle[]>([]);
  const scrollRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [motionEnabled, setMotionEnabled] = useState(true);

  const CANDLE_COUNT = 18;

  const initCandles = useCallback(
    (width: number, height: number) => {
      candlesRef.current = Array.from({ length: CANDLE_COUNT }, () => {
        const c = createCandle(width, height);
        c.y = Math.random() * height;
        return c;
      });
    },
    []
  );

  const drawCandle = useCallback(
    (ctx: CanvasRenderingContext2D, candle: Candle, time: number, isDark: boolean) => {
      const flicker = Math.sin(time * candle.flickerSpeed + candle.phase) * 0.3 + 0.7;
      const alpha = candle.opacity * flicker;

      const parallaxOffset = scrollRef.current * candle.speed * 0.15;
      const drawY = candle.y - parallaxOffset;

      ctx.save();
      ctx.translate(candle.x, drawY);

      const bodyColor = isDark ? `rgba(245, 230, 200, ${alpha * 0.6})` : `rgba(210, 180, 140, ${alpha * 0.5})`;
      const s = candle.size;

      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.roundRect(-s * 0.3, 0, s * 0.6, s * 1.5, s * 0.1);
      ctx.fill();

      const wickHeight = s * 0.3;
      ctx.strokeStyle = isDark ? `rgba(100, 80, 60, ${alpha})` : `rgba(80, 60, 40, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -wickHeight);
      ctx.stroke();

      const flameH = s * 0.5 * flicker;
      const gradient = ctx.createRadialGradient(0, -wickHeight - flameH * 0.4, 0, 0, -wickHeight - flameH * 0.4, flameH);
      if (isDark) {
        gradient.addColorStop(0, `rgba(255, 240, 180, ${alpha * 0.9})`);
        gradient.addColorStop(0.4, `rgba(255, 180, 60, ${alpha * 0.6})`);
        gradient.addColorStop(1, `rgba(255, 120, 20, 0)`);
      } else {
        gradient.addColorStop(0, `rgba(255, 220, 150, ${alpha * 0.7})`);
        gradient.addColorStop(0.4, `rgba(255, 160, 50, ${alpha * 0.4})`);
        gradient.addColorStop(1, `rgba(255, 100, 20, 0)`);
      }

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(0, -wickHeight - flameH * 0.4, s * 0.2 * flicker, flameH, 0, 0, Math.PI * 2);
      ctx.fill();

      if (isDark) {
        const glow = ctx.createRadialGradient(0, -wickHeight, 0, 0, -wickHeight, s * 2);
        glow.addColorStop(0, `rgba(251, 191, 36, ${alpha * 0.15})`);
        glow.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, -wickHeight, s * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    },
    []
  );

  useEffect(() => {
    if (reducedMotion || !motionEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      initCandles(window.innerWidth, window.innerHeight);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    let time = 0;
    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isDark = theme === "dark";

      ctx.clearRect(0, 0, w, h);
      time++;

      candlesRef.current.forEach((candle) => {
        candle.y -= candle.speed;
        candle.x += Math.sin(time * 0.01 + candle.phase) * candle.drift;

        if (candle.y < -candle.size * 3) {
          Object.assign(candle, createCandle(w, h));
        }

        drawCandle(ctx, candle, time, isDark);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [reducedMotion, motionEnabled, theme, initCandles, drawCandle]);

  if (reducedMotion && !motionEnabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        data-testid="candle-background"
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{ opacity: motionEnabled && !reducedMotion ? "var(--candle-opacity)" : 0 }}
        data-motion={motionEnabled && !reducedMotion ? "active" : "paused"}
        aria-hidden="true"
      />
      <button
        onClick={() => setMotionEnabled((p) => !p)}
        className="fixed bottom-4 left-4 z-50 px-3 py-1.5 rounded-full text-xs font-medium transition-all backdrop-blur-sm border"
        style={{
          background: "color-mix(in srgb, var(--bg) 80%, transparent)",
          borderColor: "var(--card-border)",
          color: "var(--text-secondary)",
        }}
        aria-label={motionEnabled ? "Выключить анимацию свечей" : "Включить анимацию свечей"}
        data-testid="candle-toggle"
      >
        {motionEnabled ? "🕯 Свечи вкл" : "🕯 Свечи выкл"}
      </button>
    </>
  );
}
