export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between flex-wrap gap-4 px-16 py-7 max-lg:px-6"
      style={{ background: "var(--color-teal-deep)" }}
    >
      <span className="text-[13px] font-medium tracking-[0.08em]" style={{ color: "var(--color-green)" }}>
        Sprint Consulting
      </span>
      <span className="text-xs font-light" style={{ color: "rgba(240,255,255,0.35)" }}>
        Strategiarena 2026–27 · Privat plattform
      </span>
    </footer>
  )
}
