import { useEffect, useState } from "react";
import restaurantLogo from "./assets/restaurant-logo.png";

const SPLASH_DURATION_MS = 3400;
const FADE_OUT_MS = 700;
const SESSION_KEY = "pos:splashShown";

const BRAND_LETTERS = ["A", "S", "R", "A", "R"];
const BRAND_LETTERS_2 = ["A", "L", "T", "A", "H", "I"];

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    const t1 = window.setTimeout(() => setPhase("out"), SPLASH_DURATION_MS);
    const t2 = window.setTimeout(
      () => onDone(),
      SPLASH_DURATION_MS + FADE_OUT_MS,
    );
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading Asrar Altahi Almomaiz Restaurant POS"
      tabIndex={-1}
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-3 sm:gap-5 py-3 sm:py-6 overflow-hidden transition-opacity duration-[700ms] ease-out ${
        phase === "out" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, #1a3a2a 0%, #0d2418 40%, #061410 75%, #020806 100%)",
      }}
      data-testid="splash-screen"
    >
      <div className="splash-aurora splash-aurora-1" />
      <div className="splash-aurora splash-aurora-2" />
      <div className="splash-aurora splash-aurora-3" />

      <div className="absolute inset-0 splash-grid" />
      <div className="absolute inset-0 splash-stars" />
      <div className="absolute inset-0 splash-vignette" />

      <div className="relative z-10 flex flex-col items-center px-6 min-h-0">
        <div className="splash-logo-wrap">
          <div className="splash-logo-glow" />
          <div className="splash-logo-ring" />
          <div className="splash-logo-ring splash-logo-ring-2" />
          <div className="splash-logo-ring splash-logo-ring-3" />
          <img
            src={restaurantLogo}
            alt="Asrar Altahi Almomaiz Restaurant"
            className="splash-logo relative z-10 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 object-contain"
            draggable={false}
          />
        </div>

        <div className="mt-2 sm:mt-5 flex flex-col items-center">
          <p className="splash-eyebrow text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-[0.5em] uppercase text-amber-300 mb-2 sm:mb-3">
            Welcome to
          </p>

          <h1 className="splash-brand text-xl sm:text-2xl md:text-4xl font-black tracking-[0.18em] flex flex-wrap justify-center gap-x-1">
            {BRAND_LETTERS.map((ch, i) => (
              <span
                key={`a-${i}`}
                className="splash-letter inline-block text-amber-300"
                style={{ animationDelay: `${0.45 + i * 0.05}s` }}
              >
                {ch}
              </span>
            ))}
            <span className="inline-block w-3" />
            {BRAND_LETTERS_2.map((ch, i) => (
              <span
                key={`b-${i}`}
                className="splash-letter inline-block text-white"
                style={{ animationDelay: `${0.7 + i * 0.05}s` }}
              >
                {ch}
              </span>
            ))}
          </h1>

          <p
            className="splash-arabic mt-1 sm:mt-2 text-lg sm:text-xl md:text-2xl font-bold text-white/95"
            dir="rtl"
            style={{ fontFamily: "'Noto Naskh Arabic', 'Tajawal', serif" }}
          >
            أسرار التاهي المميز
          </p>

          <div className="splash-divider mt-2 sm:mt-3 mb-1 sm:mb-2" />

          <p className="splash-tagline text-[10px] sm:text-xs md:text-sm text-emerald-100/80 tracking-[0.28em] font-semibold uppercase">
            Restaurant · Saudi Arabia
          </p>
        </div>

        <div className="mt-3 sm:mt-5 w-44 sm:w-56 splash-loader-wrap">
          <div className="relative h-[2px] w-full rounded-full bg-amber-300/15 overflow-hidden">
            <div className="splash-loader absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-transparent via-amber-300 to-transparent" />
          </div>
          <div className="mt-2 sm:mt-3 flex items-center justify-center gap-1.5">
            <span className="splash-dot" style={{ animationDelay: "0s" }} />
            <span className="splash-dot" style={{ animationDelay: "0.18s" }} />
            <span className="splash-dot" style={{ animationDelay: "0.36s" }} />
          </div>
        </div>
      </div>

      <div className="splash-footer relative z-10 flex-shrink-0 flex flex-col items-center gap-1.5 px-4">
        <div className="splash-footer-divider" />
        <div className="splash-footer-pill">
          <span className="text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-amber-200/80 font-bold">
            Powered by
          </span>
          <span className="splash-isol-text text-sm sm:text-base md:text-lg font-black tracking-[0.18em]">
            <span className="text-amber-300">I</span>
            <span className="text-white/95">-SOLUTIONS</span>
          </span>
        </div>
      </div>

      <style>{`
        @keyframes splash-logo-in {
          0%   { opacity: 0; transform: scale(0.4) rotateY(-90deg); filter: blur(20px); }
          50%  { opacity: 1; transform: scale(1.08) rotateY(0); filter: blur(0); }
          100% { opacity: 1; transform: scale(1) rotateY(0); filter: blur(0); }
        }
        @keyframes splash-logo-float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes splash-glow-pulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50%      { opacity: 0.95; transform: scale(1.18); }
        }
        @keyframes splash-ring-spin   { to { transform: rotate(360deg); } }
        @keyframes splash-letter-up {
          0%   { opacity: 0; transform: translateY(36px) rotateX(-90deg); filter: blur(8px); }
          60%  { opacity: 1; transform: translateY(-4px) rotateX(0); filter: blur(0); }
          100% { opacity: 1; transform: translateY(0) rotateX(0); filter: blur(0); }
        }
        @keyframes splash-fade-up {
          0%   { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes splash-divider-grow {
          0%   { opacity: 0; transform: scaleX(0); }
          100% { opacity: 1; transform: scaleX(1); }
        }
        @keyframes splash-loader-slide {
          0%   { width: 0%; left: 0; }
          50%  { width: 75%; left: 12%; }
          100% { width: 0%; left: 100%; }
        }
        @keyframes splash-dot-bounce {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.7); }
          40%           { opacity: 1;   transform: scale(1.2); }
        }
        @keyframes splash-aurora-drift {
          0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
          33%      { transform: translate(60px, -40px) scale(1.15) rotate(8deg); }
          66%      { transform: translate(-40px, 30px) scale(0.9) rotate(-6deg); }
        }
        @keyframes splash-stars-twinkle {
          0%, 100% { opacity: 0.4; }
          50%      { opacity: 1; }
        }

        .splash-logo-wrap {
          position: relative;
          display: grid;
          place-items: center;
          width: 150px;
          height: 150px;
          animation: splash-logo-float 4s ease-in-out 1.2s infinite;
        }
        @media (min-width: 640px) {
          .splash-logo-wrap { width: 220px; height: 220px; }
        }
        @media (min-width: 768px) {
          .splash-logo-wrap { width: 260px; height: 260px; }
        }
        .splash-logo {
          animation: splash-logo-in 1.3s cubic-bezier(0.22, 1, 0.36, 1) both;
          filter: drop-shadow(0 18px 40px rgba(251, 191, 36, 0.35))
                  drop-shadow(0 6px 18px rgba(0, 0, 0, 0.55));
        }
        .splash-logo-glow {
          position: absolute;
          inset: 12%;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(251, 191, 36, 0.55), transparent 70%);
          filter: blur(45px);
          animation: splash-glow-pulse 2.8s ease-in-out infinite;
        }
        .splash-logo-ring {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 1.5px dashed rgba(251, 191, 36, 0.45);
          animation: splash-ring-spin 22s linear infinite;
        }
        .splash-logo-ring-2 {
          inset: 14px;
          border-style: dotted;
          border-color: rgba(180, 220, 150, 0.4);
          animation: splash-ring-spin 28s linear reverse infinite;
        }
        .splash-logo-ring-3 {
          inset: -18px;
          border: 1px solid rgba(251, 191, 36, 0.18);
          animation: splash-ring-spin 40s linear infinite;
        }

        .splash-eyebrow {
          animation: splash-fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both;
          text-shadow: 0 0 20px rgba(251, 191, 36, 0.5);
        }
        .splash-brand {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          perspective: 600px;
        }
        .splash-letter {
          opacity: 0;
          animation: splash-letter-up 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
          text-shadow:
            0 0 30px rgba(251, 191, 36, 0.45),
            0 4px 20px rgba(0, 0, 0, 0.65);
        }
        .splash-arabic {
          opacity: 0;
          animation: splash-fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) 1s both;
          text-shadow: 0 2px 18px rgba(0, 0, 0, 0.6),
                       0 0 24px rgba(251, 191, 36, 0.25);
        }
        .splash-divider {
          width: 90px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.7), transparent);
          transform-origin: center;
          animation: splash-divider-grow 0.7s cubic-bezier(0.22, 1, 0.36, 1) 1.25s both;
        }
        .splash-tagline {
          animation: splash-fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) 1.4s both;
        }
        .splash-loader-wrap {
          animation: splash-fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) 1.6s both;
        }
        .splash-loader {
          height: 100%;
          animation: splash-loader-slide 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
          box-shadow: 0 0 12px rgba(251, 220, 100, 0.7);
        }
        .splash-dot {
          width: 5px;
          height: 5px;
          border-radius: 9999px;
          background: rgb(251, 220, 100);
          box-shadow: 0 0 10px rgba(251, 220, 100, 0.7);
          animation: splash-dot-bounce 1.2s ease-in-out infinite;
        }
        .splash-footer {
          animation: splash-fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) 1.9s both;
        }
        .splash-footer-divider {
          width: 160px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.55), transparent);
        }
        .splash-footer-pill {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 6px 18px;
          border-radius: 9999px;
          background: rgba(251, 191, 36, 0.06);
          border: 1px solid rgba(251, 191, 36, 0.22);
          backdrop-filter: blur(6px);
          box-shadow: 0 0 24px rgba(251, 191, 36, 0.12);
        }
        .splash-isol-text {
          text-shadow: 0 0 18px rgba(251, 191, 36, 0.4),
                       0 2px 8px rgba(0, 0, 0, 0.6);
        }

        .splash-grid {
          background-image:
            linear-gradient(rgba(180, 220, 150, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180, 220, 150, 0.08) 1px, transparent 1px);
          background-size: 44px 44px;
          mask-image: radial-gradient(ellipse at center, black 25%, transparent 70%);
        }
        .splash-stars {
          background-image:
            radial-gradient(1px 1px at 20% 30%, rgba(255,235,180,0.85), transparent),
            radial-gradient(1.5px 1.5px at 70% 60%, rgba(255,255,255,0.7), transparent),
            radial-gradient(1px 1px at 40% 80%, rgba(255,235,180,0.8), transparent),
            radial-gradient(1px 1px at 85% 25%, rgba(180,220,150,0.85), transparent),
            radial-gradient(1.2px 1.2px at 12% 65%, rgba(255,235,180,0.7), transparent),
            radial-gradient(1px 1px at 55% 15%, rgba(255,255,255,0.6), transparent),
            radial-gradient(1px 1px at 90% 85%, rgba(180,220,150,0.7), transparent),
            radial-gradient(1.3px 1.3px at 30% 50%, rgba(255,235,180,0.6), transparent);
          animation: splash-stars-twinkle 3.5s ease-in-out infinite;
        }
        .splash-vignette {
          background: radial-gradient(ellipse at center, transparent 50%, rgba(2,8,6,0.7) 100%);
          pointer-events: none;
        }
        .splash-aurora {
          position: absolute;
          border-radius: 9999px;
          filter: blur(80px);
          opacity: 0.5;
          animation: splash-aurora-drift 16s ease-in-out infinite;
        }
        .splash-aurora-1 {
          width: 460px; height: 460px;
          top: -120px; left: -100px;
          background: radial-gradient(circle, rgba(251, 191, 36, 0.55), transparent 65%);
        }
        .splash-aurora-2 {
          width: 520px; height: 520px;
          bottom: -160px; right: -120px;
          background: radial-gradient(circle, rgba(56, 142, 90, 0.55), transparent 65%);
          animation-delay: -5s;
        }
        .splash-aurora-3 {
          width: 340px; height: 340px;
          top: 50%; right: 18%;
          background: radial-gradient(circle, rgba(220, 130, 60, 0.4), transparent 65%);
          animation-delay: -10s;
        }

        @media (prefers-reduced-motion: reduce) {
          .splash-logo-wrap, .splash-logo, .splash-logo-glow,
          .splash-logo-ring, .splash-logo-ring-2, .splash-logo-ring-3,
          .splash-eyebrow, .splash-letter, .splash-arabic, .splash-divider,
          .splash-tagline, .splash-loader, .splash-loader-wrap, .splash-dot,
          .splash-footer, .splash-aurora, .splash-stars {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export function shouldShowSplash(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}
