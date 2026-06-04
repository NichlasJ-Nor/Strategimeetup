import { useState } from "react"
import { X, CheckCircle } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { sessions } from "@/lib/arenaData"

interface Props {
  open: boolean
  onClose: () => void
  preselectedSession?: string
}

type FormState = {
  navn: string
  tittel: string
  selskap: string
  epost: string
  kommentar: string
  sesjoner: string[]
}

export default function RegistrationModal({ open, onClose, preselectedSession }: Props) {
  const [form, setForm] = useState<FormState>({
    navn: "", tittel: "", selskap: "", epost: "", kommentar: "",
    sesjoner: preselectedSession ? [preselectedSession] : [],
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const toggleSession = (label: string) => {
    setForm((prev) => ({
      ...prev,
      sesjoner: prev.sesjoner.includes(label)
        ? prev.sesjoner.filter((s) => s !== label)
        : [...prev.sesjoner, label],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // TODO: replace with Supabase insert once connected
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    setForm({ navn: "", tittel: "", selskap: "", epost: "", kommentar: "", sesjoner: [] })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="p-0 overflow-hidden max-w-[470px] rounded-[22px] border-0" style={{ boxShadow: "var(--shadow-lg)" }}>
        {/* Header */}
        <div className="px-7 pt-6 pb-5 relative" style={{ background: "var(--color-teal)" }}>
          <p className="text-[11px] font-medium tracking-[0.12em] uppercase mb-1" style={{ color: "var(--color-green)" }}>
            Sprint Strategiarena 2026–27
          </p>
          <h2 className="font-serif text-[22px] leading-tight" style={{ color: "var(--color-mint)" }}>
            Meld deg på
          </h2>
          <button
            onClick={handleClose}
            className="absolute top-5 right-5 w-[30px] h-[30px] rounded-[9px] flex items-center justify-center transition-colors"
            style={{ background: "rgba(255,255,255,0.08)", color: "rgba(240,255,255,0.7)" }}
          >
            <X size={16} />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="px-7 py-6">
            {/* Session picker */}
            <div className="mb-4">
              <p className="text-xs font-medium mb-2" style={{ color: "var(--color-ink-2)" }}>Velg sesjoner</p>
              <div className="flex flex-col gap-1.5">
                {sessions.map((s) => {
                  const label = `Sesjon ${s.number}: ${s.title}`
                  const checked = form.sesjoner.includes(label)
                  return (
                    <label
                      key={s.id}
                      className="flex items-center gap-3 px-[0.85rem] py-[0.7rem] rounded-[10px] cursor-pointer transition-colors"
                      style={{
                        background: checked ? "#e8f5f2" : "var(--color-pale)",
                        border: `1px solid ${checked ? "var(--color-green)" : "rgba(41,61,61,0.08)"}`,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSession(label)}
                        className="w-[18px] h-[18px] shrink-0 cursor-pointer accent-green-deep"
                      />
                      <div className="flex-1">
                        <p className="text-[13px] font-medium" style={{ color: "var(--color-ink)" }}>{s.title}</p>
                        <p className="text-[11px]" style={{ color: "var(--color-ink-3)" }}>{s.date}</p>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>

            {/* Name + title */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-ink-2)" }}>Navn *</label>
                <input
                  required
                  value={form.navn}
                  onChange={(e) => handleChange("navn", e.target.value)}
                  className="w-full px-[0.85rem] py-[0.7rem] rounded-[10px] text-sm border focus:outline-none transition-shadow"
                  style={{ border: "1px solid rgba(41,61,61,0.15)", fontFamily: "var(--font-sans)", color: "var(--color-ink)" }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-ink-2)" }}>Tittel</label>
                <input
                  value={form.tittel}
                  onChange={(e) => handleChange("tittel", e.target.value)}
                  className="w-full px-[0.85rem] py-[0.7rem] rounded-[10px] text-sm border focus:outline-none"
                  style={{ border: "1px solid rgba(41,61,61,0.15)", fontFamily: "var(--font-sans)", color: "var(--color-ink)" }}
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-ink-2)" }}>Selskap *</label>
              <input
                required
                value={form.selskap}
                onChange={(e) => handleChange("selskap", e.target.value)}
                className="w-full px-[0.85rem] py-[0.7rem] rounded-[10px] text-sm border focus:outline-none"
                style={{ border: "1px solid rgba(41,61,61,0.15)", fontFamily: "var(--font-sans)", color: "var(--color-ink)" }}
              />
            </div>
            <div className="mb-3">
              <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-ink-2)" }}>E-post *</label>
              <input
                required
                type="email"
                value={form.epost}
                onChange={(e) => handleChange("epost", e.target.value)}
                className="w-full px-[0.85rem] py-[0.7rem] rounded-[10px] text-sm border focus:outline-none"
                style={{ border: "1px solid rgba(41,61,61,0.15)", fontFamily: "var(--font-sans)", color: "var(--color-ink)" }}
              />
            </div>
            <div className="mb-4">
              <label className="block text-xs font-medium mb-1" style={{ color: "var(--color-ink-2)" }}>Kommentar</label>
              <textarea
                value={form.kommentar}
                onChange={(e) => handleChange("kommentar", e.target.value)}
                rows={2}
                className="w-full px-[0.85rem] py-[0.7rem] rounded-[10px] text-sm border focus:outline-none resize-y"
                style={{ border: "1px solid rgba(41,61,61,0.15)", fontFamily: "var(--font-sans)", color: "var(--color-ink)", minHeight: 64 }}
              />
            </div>

            <button
              type="submit"
              disabled={loading || form.sesjoner.length === 0}
              className="w-full py-[0.85rem] rounded-[11px] text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-wait"
              style={{ background: "var(--color-teal)", color: "var(--color-green)", fontFamily: "var(--font-sans)" }}
            >
              {loading ? "Sender…" : "Send påmelding"}
            </button>
            <p className="text-[11px] text-center mt-3 leading-[1.5]" style={{ color: "var(--color-ink-3)" }}>
              Vi bekrefter per e-post. Spørsmål? marius@sprint.no
            </p>
          </form>
        ) : (
          <div className="px-7 py-10 text-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "var(--color-green-pale)", color: "var(--color-green-deep)" }}
            >
              <CheckCircle size={26} />
            </div>
            <h3 className="font-serif text-[22px] mb-2" style={{ color: "var(--color-ink)" }}>Takk for påmeldingen</h3>
            <p className="text-sm leading-[1.6] font-light max-w-[320px] mx-auto mb-6" style={{ color: "var(--color-ink-2)" }}>
              Du hører fra oss på e-post. Nærmere informasjon om agenda, sted og praktisk sendes i god tid.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-[0.7rem] rounded-[10px] text-[13px] font-medium border transition-colors hover:bg-[#e4eeed]"
              style={{ background: "var(--color-pale)", borderColor: "rgba(41,61,61,0.15)", color: "var(--color-ink)", fontFamily: "var(--font-sans)" }}
            >
              Lukk
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
