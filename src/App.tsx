import { Navigate, Route, Routes } from 'react-router-dom'
import { AppHeader } from './components/AppHeader'
import { ScrollToTop } from './components/ScrollToTop'
import { CalendarioPage } from './pages/CalendarioPage'
import { CuponesPage } from './pages/CuponesPage'
import { InicioPage } from './pages/InicioPage'
import { MusicLibraryPage } from './pages/MusicLibraryPage'
import { PassesPage } from './pages/PassesPage'
import { RegaloPage } from './pages/RegaloPage'

function App() {
  return (
    <div className="min-h-screen bg-canvas shadow-xl sm:mx-auto sm:max-w-md sm:rounded-[2.5rem]">
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/inicio" replace />} />
            <Route path="/inicio" element={<InicioPage />} />
            <Route path="/calendario" element={<CalendarioPage />} />
            <Route path="/cupones" element={<CuponesPage />} />
            <Route path="/pases" element={<PassesPage />} />
            <Route path="/biblioteca-musical" element={<MusicLibraryPage />} />
            <Route path="/regalo/:id" element={<RegaloPage />} />
            <Route path="*" element={<Navigate to="/inicio" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
