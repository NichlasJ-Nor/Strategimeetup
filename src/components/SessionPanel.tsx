import { Calendar, Clock, MapPin, Users, Pencil } from "lucide-react"
import type { SessionData } from "@/lib/types"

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
  session: SessionData
  onRegister: (sessionTitle: string, date: string) => void
}

export default function SessionPanel({ session, onRegister }: Props) {
  const isFull = session.registeredCount >= session.capacity

  return (
    <div
      className="opacity-0 translate-y-2"
      style={{ animation: "panelIn 0.35s ease forwards" }}
    >
      <style>{`@keyframes panelIn { to { opacity: 1; transform: translateY(0); } }`}</style>

      <div className="grid gap-11 px-16 py-12 max-w-[1240px] max-lg:grid-cols-1 max-lg:px-6" style={{ gridTemplateColumns: "1fr 304px" }}>
        {/* Main column */}
        <div>
          {/* Status + session number */}
          <div className="flex items-center gap-3 mb-4">
            <span
              className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] px-3 py-[5px] rounded-full"
              style={{ background: "var(--color-green-pale)", color: "var(--color-green-deep)" }}
            >
              <span className="w-[6px] h-[6px] rounded-full" style={{ background: "var(--color-green-deep)" }} />
              Åpen for påmelding
            </span>
          </div>
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase mb-1" style={{ color: "var(--color-ink-3)" }}>
            Sesjon {session.number} av {session.total}
          </p>
          <h2 className="font-serif text-[42px] leading-[1.08] mb-4 max-lg:text-[32px]" style={{ color: "var(--color-ink)" }}>
            {session.title}
          </h2>
          <p
            className="text-[15px] leading-[1.8] mb-9 pl-5 font-light border-l-2"
            style={{ color: "var(--color-ink-2)", borderLeftColor: "var(--color-green)" }}
          >
            {session.ingress}
          </p>

          {/* Speakers */}
          <div className="mb-9">
            <p className="text-[11px] font-medium tracking-[0.13em] uppercase mb-4" style={{ color: "var(--color-ink-3)" }}>
              Innledere denne sesjonen
            </p>
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(228px, 1fr))" }}>
              {session.speakers.map((speaker) => {
                const colors = avatarColors[speaker.avatarClass] ?? avatarColors["av-a"]
                return (
                  <div
                    key={speaker.name}
                    className="flex gap-3 items-center p-[1.15rem] rounded-2xl border transition-transform duration-200 hover:-translate-y-1"
                    style={{
                      background: "var(--color-white, #fff)",
                      borderColor: "rgba(41,61,61,0.08)",
                      boxShadow: "var(--shadow-sm)",
                    }}
                  >
                    <div
                      className="w-[50px] h-[50px] rounded-[13px] flex items-center justify-center text-[15px] font-medium shrink-0"
                      style={{ background: colors.bg, color: colors.color }}
                    >
                      {speaker.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-tight mb-0.5" style={{ color: "var(--color-ink)" }}>{speaker.name}</p>
                      <p className="text-xs mb-2 leading-snug" style={{ color: "var(--color-ink-3)" }}>{speaker.role}</p>
                      <span
                        className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                        style={{ background: "var(--color-green-pale)", color: "var(--color-green-deep)" }}
                      >
                        {speaker.contribution}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Preparation */}
          <div
            className="grid gap-3 p-[1.15rem] rounded-2xl border mb-9"
            style={{
              gridTemplateColumns: "auto 1fr",
              background: "linear-gradient(135deg, #e9f7f1, #ffffff 60%)",
              borderColor: "var(--color-green-pale)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div
              className="w-[26px] h-[26px] rounded-lg flex items-center justify-center text-white shrink-0 mt-0.5"
              style={{ background: "var(--color-green-deep)" }}
            >
              <Pencil size={13} />
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.08em] uppercase mb-1.5" style={{ color: "var(--color-green-deep)" }}>
                Forberedelse
              </p>
              <p className="text-[13px] leading-[1.68] font-light" style={{ color: "var(--color-ink-2)" }}>
                {session.preparation}
              </p>
            </div>
          </div>

          {/* Program */}
          <p className="text-[11px] font-medium tracking-[0.13em] uppercase mb-4" style={{ color: "var(--color-ink-3)" }}>
            Program · ca. 2 timer pluss lunsj
          </p>
          <div
            className="rounded-2xl overflow-hidden border"
            style={{
              background: "#fff",
              borderColor: "rgba(41,61,61,0.08)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            {session.program.map((item, i) => (
              <div
                key={i}
                className="grid hover:bg-[#fafdfc] transition-colors"
                style={{ gridTemplateColumns: "86px 1fr", borderBottom: i < session.program.length - 1 ? "1px solid rgba(41,61,61,0.08)" : "none" }}
              >
                <div
                  className="flex items-start justify-center pt-[1.05rem] relative"
                  style={{ background: "linear-gradient(180deg, #f3f9f8, #eef5f4)" }}
                >
                  <div className="absolute right-0 top-0 bottom-0 w-px" style={{ background: "rgba(41,61,61,0.08)" }} />
                  <span className="text-xs font-medium tracking-[0.02em]" style={{ color: "var(--color-ink-2)" }}>
                    {item.time}
                  </span>
                </div>
                <div className="p-[1.05rem] pl-5">
                  <p
                    className="text-[10px] font-medium tracking-[0.1em] uppercase mb-0.5"
                    style={{ color: item.isBreak ? "var(--color-green-deep)" : "var(--color-ink-3)" }}
                  >
                    {item.type}
                  </p>
                  <p className="text-sm font-medium leading-snug mb-0.5" style={{ color: "var(--color-ink)" }}>
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="text-xs leading-[1.55] font-light" style={{ color: "var(--color-ink-3)" }}>
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6 sticky top-[92px]">
          {/* Register CTA */}
          <button
            onClick={() => onRegister(`Sesjon ${session.number}: ${session.title}`, session.date)}
            className="flex flex-col gap-1 items-start w-full rounded-[15px] px-5 py-[1.05rem] text-left transition-transform duration-150 hover:-translate-y-0.5"
            style={{
              background: "var(--color-green)",
              color: "#08382c",
              boxShadow: "0 6px 20px rgba(82,235,176,0.35)",
              fontFamily: "var(--font-sans)",
            }}
          >
            <span className="flex items-center gap-2 text-[15px] font-medium">
              <Users size={17} /> Meld deg på
            </span>
            <span className="text-xs" style={{ color: "#1d5847" }}>
              {session.date} · {session.location}
            </span>
          </button>

          {/* Practical info */}
          <div
            className="rounded-2xl overflow-hidden border"
            style={{ background: "#fff", borderColor: "rgba(41,61,61,0.08)", boxShadow: "var(--shadow-md)" }}
          >
            <div className="flex items-center gap-2 px-5 py-[1.05rem] border-b" style={{ borderBottomColor: "rgba(41,61,61,0.08)" }}>
              <span className="w-[6px] h-[6px] rounded-full" style={{ background: "var(--color-green)" }} />
              <span className="text-[11px] font-medium tracking-[0.1em] uppercase" style={{ color: "var(--color-ink)" }}>Praktisk info</span>
            </div>
            <div className="flex flex-col gap-3 px-5 py-[1.15rem]">
              {[
                { icon: <Calendar size={17} />, label: "Dato", value: session.date },
                { icon: <Clock size={17} />, label: "Tid", value: session.time },
                { icon: <MapPin size={17} />, label: "Sted", value: session.location },
                { icon: <Users size={17} />, label: "Deltakere", value: `${session.capacity} ledere` },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center shrink-0"
                    style={{ background: "var(--color-pale)", color: "var(--color-green-deep)" }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-[11px] mb-0.5" style={{ color: "var(--color-ink-3)" }}>{label}</p>
                    <p className="text-[13px] font-medium" style={{ color: "var(--color-ink)" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enrolled */}
          <div
            className="rounded-2xl overflow-hidden border"
            style={{ background: "#fff", borderColor: "rgba(41,61,61,0.08)", boxShadow: "var(--shadow-md)" }}
          >
            <div className="flex items-center gap-2 px-5 py-[1.05rem] border-b" style={{ borderBottomColor: "rgba(41,61,61,0.08)" }}>
              <span className="w-[6px] h-[6px] rounded-full" style={{ background: "var(--color-green)" }} />
              <span className="text-[11px] font-medium tracking-[0.1em] uppercase" style={{ color: "var(--color-ink)" }}>
                Påmeldte · {session.registeredCount} av {session.capacity}
              </span>
            </div>
            <div className="px-5 py-[1.15rem]">
              <div className="mb-2">
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: "rgba(41,61,61,0.08)" }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(session.registeredCount / session.capacity) * 100}%`,
                      background: isFull ? "var(--color-green)" : "var(--color-green)",
                    }}
                  />
                </div>
              </div>
              <p className="text-xs font-light" style={{ color: "var(--color-ink-3)" }}>
                {isFull ? "Alle plasser bekreftet" : `${session.capacity - session.registeredCount} plasser gjenstår`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
