import type { Participant, Company } from "@/lib/types"

const avatarColors: Record<string, { bg: string; color: string }> = {
  "av-a": { bg: "#D8F4F4", color: "#085041" },
  "av-b": { bg: "#E1F5EE", color: "#0F6E56" },
  "av-c": { bg: "#D8E8F4", color: "#083d6b" },
  "av-d": { bg: "#F4EDD8", color: "#5c3d08" },
  "av-e": { bg: "#EDD8F4", color: "#4d0873" },
  "av-f": { bg: "#F4D8D8", color: "#6b0808" },
  "av-g": { bg: "#D8F4E8", color: "#085030" },
  "av-h": { bg: "#F4F4D8", color: "#5c5c08" },
}

interface Props {
  participants: Participant[]
  companies: Company[]
}

export default function DeltakerePanel({ participants, companies }: Props) {
  return (
    <div
      className="opacity-0 translate-y-2"
      style={{ animation: "panelIn 0.35s ease forwards" }}
    >
      <div className="px-16 py-12 max-w-[1240px] max-lg:px-6">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase mb-1" style={{ color: "var(--color-green-deep)" }}>
          Strategiarena 2026–27
        </p>
        <h2 className="font-serif text-[38px] mb-2" style={{ color: "var(--color-ink)" }}>
          Deltakere
        </h2>
        <p className="text-sm leading-[1.7] max-w-[545px] mb-9 font-light" style={{ color: "var(--color-ink-3)" }}>
          Arenaen samler toppledere fra ulike bransjer med felles interesse for strategirealisering. Disse er bekreftet for 2026–27.
        </p>

        {/* Companies */}
        <p className="text-[11px] font-medium tracking-[0.13em] uppercase mb-4" style={{ color: "var(--color-ink-3)" }}>
          Representerte selskaper
        </p>
        <div className="flex flex-wrap gap-2 mb-10">
          {companies.map((co) => (
            <div
              key={co.name}
              className="flex items-center gap-2 px-4 py-2 rounded-full border transition-transform duration-200 hover:-translate-y-0.5 text-[13px] font-medium"
              style={{
                background: "#fff",
                borderColor: "rgba(41,61,61,0.08)",
                boxShadow: "var(--shadow-sm)",
                color: "var(--color-ink)",
              }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[8px] font-medium shrink-0"
                style={{ background: "var(--color-teal)", color: "var(--color-green)" }}
              >
                {co.initials}
              </div>
              {co.name}
              <span className="text-[11px] font-normal" style={{ color: "var(--color-ink-3)" }}>{co.sector}</span>
            </div>
          ))}
        </div>

        <hr className="border-t my-10" style={{ borderColor: "rgba(41,61,61,0.08)" }} />

        {/* Person grid */}
        <p className="text-[11px] font-medium tracking-[0.13em] uppercase mb-4" style={{ color: "var(--color-ink-3)" }}>
          Bekreftede deltakere
        </p>
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))" }}>
          {participants.map((p) => {
            const colors = avatarColors[p.avatarClass] ?? avatarColors["av-a"]
            return (
              <div
                key={p.name}
                className="rounded-2xl overflow-hidden border transition-all duration-200 hover:-translate-y-1"
                style={{
                  background: "#fff",
                  borderColor: "rgba(41,61,61,0.08)",
                  boxShadow: "var(--shadow-sm)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(82,235,176,0.45)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(41,61,61,0.08)")}
              >
                <div className="flex flex-col items-start gap-3 p-[1.35rem] pb-[0.85rem]">
                  <div
                    className="w-14 h-14 rounded-[14px] flex items-center justify-center text-[17px] font-medium shrink-0"
                    style={{ background: colors.bg, color: colors.color }}
                  >
                    {p.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-snug mb-0.5" style={{ color: "var(--color-ink)" }}>{p.name}</p>
                    <p className="text-xs leading-snug font-light mb-2" style={{ color: "var(--color-ink-3)" }}>{p.title}</p>
                    <span
                      className="text-[11px] font-medium px-3 py-1 rounded-full"
                      style={{ background: "var(--color-green-pale)", color: "var(--color-green-deep)" }}
                    >
                      {p.company}
                    </span>
                  </div>
                </div>
                {p.bio && (
                  <p className="text-xs leading-[1.6] font-light px-[1.35rem] pb-[1.15rem]" style={{ color: "var(--color-ink-2)" }}>
                    {p.bio}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
