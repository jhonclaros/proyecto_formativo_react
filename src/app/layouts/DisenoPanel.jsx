import { useState } from 'react'
import { Outlet, Navigate } from 'react-router'
import { BarraLateral } from '../components/BarraLateral'
import { Cabecera } from '../components/Cabecera'
import { usarAplicacion } from '../context/ContextoAplicacion'
import './DisenoPanel.css'

export function DisenoPanel() {
  const { rol, nombreUsuario, notificaciones, marcarNotificacionComoLeida, estaAutenticado, cerrarSesion } = usarAplicacion()
  const [escritorioColapsado, definirEscritorioColapsado] = useState(false)

  if (!estaAutenticado) {
    return <Navigate to="/iniciarSesion" replace />
  }

  return (
    <div className={`diseno-panel ${escritorioColapsado ? 'barra-lateral-collapsed' : 'barra-lateral-expanded'}`}>
      <BarraLateral
        rol={rol}
        nombreUsuario={nombreUsuario}
        alCerrarSesion={cerrarSesion}
        escritorioColapsado={escritorioColapsado}
        alColapsarEscritorio={definirEscritorioColapsado}
      />
      <div className="diseno-panel__main">
        <Cabecera
          titulo="STIMI"
          migasPan={['Sistema SENA']}
          notificaciones={notificaciones || []}
          onMarkNotificationAsRead={marcarNotificacionComoLeida}
        />
        <main className="diseno-panel__content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}