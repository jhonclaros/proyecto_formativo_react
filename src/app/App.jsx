import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { Toaster } from 'sonner'
import { ProveedorAplicacion, usarAplicacion } from './context/ContextoAplicacion'
import { DisenoPanel } from './layouts/DisenoPanel'
import { InicioSesion } from './pages/InicioSesion'
import { PanelInstructor } from './pages/instructor/PanelInstructor'
import { InformeGC } from './pages/instructor/InformeGC'
import { InformeGF } from './pages/instructor/InformeGF'
import { HistorialInstructor } from './pages/instructor/HistorialInstructor'
import { PerfilInstructor } from './pages/instructor/PerfilInstructor'
import { PanelCoordinador } from './pages/coordinador/PanelCoordinador'
import { RevisionReportes } from './pages/coordinador/RevisionReportes'
import { ReportesHistoricos } from './pages/coordinador/ReportesHistoricos'
import { PerfilCoordinador } from './pages/coordinador/PerfilCoordinador'
import { Notificaciones } from './pages/shared/Notificaciones'
import { RecuperarContrasena } from './pages/RecuperarContrasena'

function Placeholder({ titulo }) {
  return (
    <div className="placeholder-tarjeta">
      <h2 className="placeholder-tarjeta__title">{titulo}</h2>
      <p className="placeholder-tarjeta__description">Esta página está en desarrollo</p>
    </div>
  )
}

function AppRoutes() {
  const { estaAutenticado, iniciarSesion, rol } = usarAplicacion()

  const inicio = {
    instructor: '/instructor/dashboard',
    coordinador: '/coordinador/dashboard',
  }

  if (!estaAutenticado) {
    return (
      <Routes>
        <Route path="/iniciarSesion" element={<InicioSesion onLogin={iniciarSesion} />} />
        <Route path="/forgot-password" element={<RecuperarContrasena />} />
        <Route path="*" element={<Navigate to="/iniciarSesion" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route element={<DisenoPanel />}>
        <Route index element={<Navigate to={inicio[rol]} replace />} />
        <Route path="/iniciarSesion" element={<Navigate to={inicio[rol]} replace />} />

        <Route path="/coordinador/dashboard" element={<PanelCoordinador />} />
        <Route path="/coordinador/informes" element={<RevisionReportes />} />
        <Route path="/coordinador/reportes" element={<ReportesHistoricos />} />
        <Route path="/coordinador/perfil" element={<PerfilCoordinador />} />
        <Route path="/coordinador/notificaciones" element={<Notificaciones />} />
        <Route path="/instructor/notificaciones" element={<Notificaciones />} />

        <Route path="/instructor/dashboard" element={<PanelInstructor />} />
        <Route path="/instructor/informe-gc" element={<InformeGC />} />
        <Route path="/instructor/informe-gf" element={<InformeGF />} />
        <Route path="/instructor/historial" element={<HistorialInstructor />} />
        <Route path="/instructor/notificaciones" element={<Notificaciones />} />
        <Route path="/instructor/perfil" element={<PerfilInstructor />} />

        <Route path="*" element={<Navigate to={inicio[rol]} replace />} />
      </Route>
    </Routes>
  )
}

export default function Aplicacion() {
  return (
    <ProveedorAplicacion>
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="bottom-right" richColors />
      </BrowserRouter>
    </ProveedorAplicacion>
  )
}
