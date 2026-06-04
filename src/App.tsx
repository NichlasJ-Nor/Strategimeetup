import { Routes, Route } from "react-router-dom"
import ArenaPage from "@/pages/ArenaPage"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ArenaPage />} />
      <Route path="/arena/strategiarena-2026" element={<ArenaPage />} />
    </Routes>
  )
}
