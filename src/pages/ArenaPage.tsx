import { useState } from "react"
import Hero from "@/components/Hero"
import SessionNav from "@/components/SessionNav"
import SessionPanel from "@/components/SessionPanel"
import DeltakerePanel from "@/components/DeltakerePanel"
import RegistrationModal from "@/components/RegistrationModal"
import Footer from "@/components/Footer"
import { sessions, participants, companies } from "@/lib/arenaData"

export default function ArenaPage() {
  const [activePanel, setActivePanel] = useState("s1")
  const [modalOpen, setModalOpen] = useState(false)
  const [preselected, setPreselected] = useState<string | undefined>()

  const openRegister = (sessionTitle?: string) => {
    setPreselected(sessionTitle)
    setModalOpen(true)
  }

  const activeSession = sessions.find((s) => s.id === activePanel)

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--color-pale)" }}>
      <Hero />
      <SessionNav
        sessions={sessions}
        activePanel={activePanel}
        onSelect={setActivePanel}
        onRegister={() => openRegister()}
      />

      <main className="flex-1">
        {activePanel === "deltakere" ? (
          <DeltakerePanel participants={participants} companies={companies} />
        ) : activeSession ? (
          <SessionPanel
            key={activeSession.id}
            session={activeSession}
            onRegister={(title) => openRegister(title)}
          />
        ) : null}
      </main>

      <Footer />

      <RegistrationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedSession={preselected}
      />
    </div>
  )
}
