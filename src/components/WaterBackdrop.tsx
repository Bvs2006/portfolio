import React, { useEffect, useRef } from "react";

export default function WaterBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const SEED_COUNT = 24;
    const seeds = Array.from({ length: SEED_COUNT }, (_, i) => ({
      bx: ((i * 37 + 11) % 100) / 100,
      by: ((i * 53 + 19) % 100) / 100,
      px: i * 1.4,
      py: i * 0.95,
      sx: 0.42 + (i % 5) * 0.09,
      sy: 0.34 + (i % 4) * 0.08,
    }));

    const resize = () => {
      width = Math.max(260, Math.floor(window.innerWidth / 4));
      height = Math.max(150, Math.floor(window.innerHeight / 4));
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) * 0.001;
      const img = ctx.createImageData(width, height);
      const data = img.data;

      const sxArr = new Float32Array(SEED_COUNT);
      const syArr = new Float32Array(SEED_COUNT);
      for (let i = 0; i < SEED_COUNT; i++) {
        const s = seeds[i];
        sxArr[i] = (s.bx + 0.09 * Math.sin(t * s.sx + s.px)) * width;
        syArr[i] = (s.by + 0.09 * Math.cos(t * s.sy + s.py)) * height;
      }

      const maxDist = Math.hypot(width, height) * 0.22;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let d1 = 1e9;
          let d2 = 1e9;
          for (let i = 0; i < SEED_COUNT; i++) {
            const dx = x - sxArr[i];
            const dy = y - syArr[i];
            const d = dx * dx + dy * dy;
            if (d < d1) {
              d2 = d1;
              d1 = d;
            } else if (d < d2) {
              d2 = d;
            }
          }

          const edge = (Math.sqrt(d2) - Math.sqrt(d1)) / maxDist;
          const ridge = Math.max(0, 1 - edge * 5.8);
          const glow = Math.pow(ridge, 1.85);

          const idx = (y * width + x) * 4;
          // Bright cerulean pool water + electric cyan-white caustic webs
          data[idx] = Math.min(255, 10 + glow * 150);
          data[idx + 1] = Math.min(255, 96 + glow * 155);
          data[idx + 2] = Math.min(255, 148 + glow * 107);
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(img, 0, 0);
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#064366]"
    >
      {/* Live Rippling Pool Caustics */}
      <canvas
        ref={canvasRef}
        className="h-full w-full object-cover"
        style={{ filter: "blur(0.8px) contrast(1.18)" }}
      />

      {/* 3D Perspective Pool Walls (Top, Bottom, Left, Right) */}
      <div
        className="absolute inset-x-0 top-0 h-14 sm:h-16"
        style={{
          background: "linear-gradient(180deg, #03263d 0%, rgba(6, 65, 99, 0.35) 100%)",
          clipPath: "polygon(0 0, 100% 0, 96% 100%, 4% 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-14 sm:h-16"
        style={{
          background: "linear-gradient(0deg, #021c2e 0%, rgba(6, 65, 99, 0.35) 100%)",
          clipPath: "polygon(4% 0, 96% 0, 100% 100%, 0 100%)",
        }}
      />
      <div
        className="absolute inset-y-0 left-0 w-10 sm:w-14"
        style={{
          background: "linear-gradient(90deg, #032236 0%, rgba(6, 65, 99, 0.28) 100%)",
          clipPath: "polygon(0 0, 100% 8%, 100% 92%, 0 100%)",
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-10 sm:w-14"
        style={{
          background: "linear-gradient(270deg, #032236 0%, rgba(6, 65, 99, 0.28) 100%)",
          clipPath: "polygon(0 8%, 100% 0, 100% 100%, 0 92%)",
        }}
      />

      {/* Top & Bottom Underwater Pool Spotlights */}
      <div className="absolute inset-x-0 top-2 flex justify-around px-16">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={`top-spot-${i}`}
            className="h-2.5 w-12 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(224,242,254,0.95) 0%, rgba(56,189,248,0.45) 55%, transparent 100%)",
              boxShadow: "0 8px 34px 12px rgba(125, 211, 252, 0.32)",
            }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-2 flex justify-around px-20">
        {[0, 1, 2].map((i) => (
          <div
            key={`bot-spot-${i}`}
            className="h-2.5 w-12 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(224,242,254,0.88) 0%, rgba(56,189,248,0.38) 55%, transparent 100%)",
              boxShadow: "0 -8px 30px 10px rgba(125, 211, 252, 0.25)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
