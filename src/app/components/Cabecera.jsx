import { ChevronRight } from 'lucide-react'
import { CampanaNotificaciones } from './CampanaNotificaciones'
import './Cabecera.css'

export function Cabecera({ titulo, migasPan, notificaciones, alMarcarNotificacionComoLeida }) {
  return (
    <header className="cabecera-aplicacion">
      <div className="fila-cabecera">
        <div className="izquierda-cabecera">
          {migasPan && migasPan.length > 0 && (
            <div className="migasPan">
              {migasPan.map((crumb, index) => (
                <span key={index} className="item-miga">
                  <span className="truncado-miga">{crumb}</span>
                  {index < migasPan.length - 1 && (
                    <ChevronRight className="icono-miga" />
                  )}
                </span>
              ))}
            </div>
          )}
          <h1 className="page-titulo">{titulo}</h1>
        </div>
        <div className="acciones-cabecera">
          <CampanaNotificaciones
            notificaciones={notificaciones}
            onMarkAsRead={alMarcarNotificacionComoLeida}
          />
        </div>
      </div>
    </header>
  )
}