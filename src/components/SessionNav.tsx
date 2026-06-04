import { Users, Plus } from "lucide-react"
import type { SessionData } from "@/lib/types"

interface Props {
  sessions: SessionData[]
  activePanel: string
  onSelect: (id: string) => void
  onRegister: () => void
}

export default function SessionNav({ sessions, activePanel, onSelect, onRegister }: Props) {
  return (
    <div className="sticky top-0 z-[100]" style={{ background: "var(--color-teal-deep)", boxShadow: "0 6px 24px rgba(24,37,37,0.3)" }}>
      <div className="flex items-stretch px-16 max-lg:px-3">
        <div className="flex flex-1 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelect(s.id)}
              className="flex flex-col items-start gap-1 px-6 pt-[1.15rem] pb-4 border-b-2 min-w-[142px] whitespace-nowrap transition-colors duration-200 font-medium text-sm"
              style={{
                fontFamily: "var(--font-sans)",
                background: activePanel === s.id ? "rgba(82,235,176,0.045)" : "transparent",
                borderBottomColor: activePanel === s.id ? "var(--color-green)" : "transparent",
                color: activePanel === s.id ? "var(--color-green)" : "rgba(240,255,255,0.42)",
              }}
            >
              <span className="flex items-center gap-2">
                <span
                  className="w-[7px] h-[7px] rounded-full shrink-0"
                  style={{
                    background: s.status === "open" ? "var(--color-green)" : "rgba(240,255,255,0.22)",
                    boxShadow: s.status === "open" ? "0 0 0 3px rgba(82,235,176,0.18)" : "none",
                  }}
                />
                Sesjon {s.number}
              </span>
              <span
                className="text-[11px] font-normal"
                style={{ color: activePanel === s.id ? "rgba(82,235,176,0.78)" : "rgba(82,235,176,0.42)" }}
              >
                {s.date}
              </span>
            </button>
          ))}
        </div>

        <div className="w-px my-[0.9rem]" style={{ background: "rgba(255,255,255,0.07)" }} />

        <button
          onClick={() => onSelect("deltakere")}
          className="flex items-center gap-2 px-6 border-b-2 transition-colors duration-200 font-medium text-sm whitespace-nowrap"
          style={{
            fontFamily: "var(--font-sans)",
            borderBottomColor: activePanel === "deltakere" ? "var(--color-green)" : "transparent",
            color: activePanel === "deltakere" ? "var(--color-green)" : "rgba(240,255,255,0.62)",
          }}
        >
          <Users size={17} />
          Deltakere
        </button>

        <button
          onClick={onRegister}
          className="ml-4 self-center flex items-center gap-2 px-[18px] py-[9px] rounded-full text-[13px] font-medium whitespace-nowrap transition-transform duration-150 hover:-translate-y-px"
          style={{
            fontFamily: "var(--font-sans)",
            background: "var(--color-green)",
            color: "#08382c",
            boxShadow: "0 4px 14px rgba(82,235,176,0.28)",
          }}
        >
          <Plus size={15} />
          Meld deg på
        </button>
      </div>
    </div>
  )
}
