export default function Hero() {
  return (
    <div className="relative overflow-hidden min-h-[420px] flex flex-col" style={{ background: "var(--color-teal)" }}>
      {/* Animated blobs */}
      <div className="absolute inset-0 z-0" style={{ filter: "blur(10px)" }}>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>
      {/* Grain overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: "linear-gradient(180deg, rgba(24,37,37,0.12) 0%, rgba(24,37,37,0) 35%, rgba(24,37,37,0.65) 100%)" }}
      />
      <div className="relative z-[2] px-16 pt-14 pb-11 flex-1 flex flex-col justify-end max-lg:px-6">
        <p className="hero-eyebrow text-[11px] font-medium tracking-[0.16em] uppercase mb-4" style={{ color: "var(--color-green)" }}>
          Sprint Consulting &nbsp;·&nbsp; Strategiarena 2026–27
        </p>
        <h1 className="hero-title font-serif text-[58px] leading-[1.02] mb-4 max-w-[600px] max-lg:text-[40px]" style={{ color: "var(--color-mint)" }}>
          Der strategien<br /><em className="italic" style={{ color: "var(--color-green)" }}>faktisk skjer</em>
        </h1>
        <p className="text-[15px] leading-[1.7] max-w-[500px] mb-9 font-light hero-sub" style={{ color: "rgba(240,255,255,0.66)" }}>
          En lukket arena for toppledere som vil diskutere strategiproblemet — ikke bare administrere det. Fire samlinger over ett år.
        </p>
      </div>

      <style>{`
        .blob { position: absolute; border-radius: 50%; mix-blend-mode: screen; }
        .blob-1 { width: 500px; height: 500px; background: radial-gradient(circle at 30% 30%, rgba(82,235,176,0.55), rgba(82,235,176,0) 70%); top: -180px; right: -100px; animation: drift1 22s ease-in-out infinite; }
        .blob-2 { width: 420px; height: 420px; background: radial-gradient(circle at 50% 50%, rgba(120,200,255,0.26), rgba(120,200,255,0) 70%); bottom: -200px; right: 210px; animation: drift2 28s ease-in-out infinite; }
        .blob-3 { width: 340px; height: 340px; background: radial-gradient(circle at 50% 50%, rgba(208,245,232,0.24), rgba(208,245,232,0) 70%); top: 20px; left: -120px; animation: drift3 25s ease-in-out infinite; }
        .blob-4 { width: 280px; height: 280px; background: radial-gradient(circle at 50% 50%, rgba(82,235,176,0.18), rgba(82,235,176,0) 70%); bottom: 0; left: 33%; animation: drift1 30s ease-in-out infinite reverse; }
        @keyframes drift1 { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(-40px,30px) scale(1.08);} 66%{transform:translate(30px,-20px) scale(0.95);} }
        @keyframes drift2 { 0%,100%{transform:translate(0,0) scale(1);} 50%{transform:translate(-50px,-40px) scale(1.12);} }
        @keyframes drift3 { 0%,100%{transform:translate(0,0) scale(1);} 40%{transform:translate(40px,20px) scale(1.06);} 70%{transform:translate(-20px,40px) scale(0.94);} }
        @media (prefers-reduced-motion: reduce) { .blob { animation: none !important; } }
        .hero-eyebrow { opacity: 0; animation: fadeUp 0.7s ease 0.1s forwards; }
        .hero-title { opacity: 0; animation: fadeUp 0.7s ease 0.2s forwards; }
        .hero-sub { opacity: 0; animation: fadeUp 0.7s ease 0.32s forwards; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}
