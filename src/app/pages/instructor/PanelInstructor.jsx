import { FileText, AlertCircle, CheckCircle, Clock, Calendar, TrendingUp } from 'lucide-react'
import { Link } from 'react-router'
import { EtiquetaEstado } from '../../components/EtiquetaEstado'
import './PanelInstructor.css'

export function PanelInstructor() {
  const currentMonth = new Date().toLocaleDateString('es-CO', { month: 'long', year: 'numeric' })

  const reportStatus = {
    gc: 'aprobado',
    gf: 'rechazado',
  }

  const gcObservation = null
  const gfObservation = 'El archivo adjunto está ilegible, por favor reenvíe con mejor calidad.'

  const notificaciones = [
    { id: 1, message: 'Tu informe GC de Abril fue aprobado', icon: CheckCircle },
    { id: 2, message: 'Tu informe GF fue rechazado - ver observaciones', icon: AlertCircle },
    { id: 3, message: 'Recordatorio: el informe de Mayo vence en 3 días', icon: Clock },
  ]

  const mensajeEstado = (estado) => {
    if (estado === 'aprobado') return 'Tu informe ha sido aprobado por el coordinador.'
    if (estado === 'rechazado') return 'Tu informe fue rechazado. Revisa las observaciones y reenvía.'
    if (estado === 'enviado') return 'Tu informe está en revisión por el coordinador.'
    if (estado === 'borrador') return 'Tienes un borrador guardado. Complétalo y envíalo.'
    return ''
  }

  const gcButtonClass = reportStatus.gc === 'rechazado' ? 'boton boton--danger' : 'boton boton--link'
  const gfButtonClass = reportStatus.gf === 'rechazado' ? 'boton boton--danger' : 'boton boton--link'

  return (
    <div className="instructor-dashboard">
      <div className="dashboard-hero">
        <h2 className="dashboard-hero__title">Bienvenido, Juan Pérez</h2>
        <p className="dashboard-hero__subtitle">Área de Formación: Tecnologías de la Información</p>
        <p className="dashboard-hero__subtitle">Mes actual: {currentMonth}</p>
      </div>

      <div className="dashboard-tarjeta-grid">
        <div className="dashboard-tarjeta">
          <div className="dashboard-tarjeta__header">
            <div className="dashboard-tarjeta__icon dashboard-tarjeta__icon--success">
              <FileText className="dashboard-tarjeta__icon-svg" />
            </div>
            <div>
              <h3 className="dashboard-tarjeta__title">Informe GC — {currentMonth}</h3>
              <p className="dashboard-tarjeta__meta">Gestión Contractual</p>
            </div>
            <EtiquetaEstado estado={reportStatus.gc} />
          </div>
          <p className="dashboard-tarjeta__info">{mensajeEstado(reportStatus.gc)}</p>
          {gcObservation && (
            <div className="dashboard-alert">
              <p className="dashboard-alert__title">Observación del coordinador:</p>
              <p>{gcObservation}</p>
            </div>
          )}
          <Link to="/instructor/informe-gc" className={gcButtonClass}>
            {reportStatus.gc === 'rechazado' ? 'Corregir y reenviar' : 'Ver detalles →'}
          </Link>
        </div>

        <div className="dashboard-tarjeta">
          <div className="dashboard-tarjeta__header">
            <div className="dashboard-tarjeta__icon dashboard-tarjeta__icon--info">
              <FileText className="dashboard-tarjeta__icon-svg" />
            </div>
            <div>
              <h3 className="dashboard-tarjeta__title">Informe GF — {currentMonth}</h3>
              <p className="dashboard-tarjeta__meta">Gestión Financiera</p>
            </div>
            <EtiquetaEstado estado={reportStatus.gf} />
          </div>
          <p className="dashboard-tarjeta__info">{mensajeEstado(reportStatus.gf)}</p>
          {gfObservation && (
            <div className="dashboard-alert">
              <p className="dashboard-alert__title">Observación del coordinador:</p>
              <p>{gfObservation}</p>
            </div>
          )}
          <Link to="/instructor/informe-gf" className={gfButtonClass}>
            {reportStatus.gf === 'rechazado' ? 'Corregir y reenviar' : 'Ver detalles →'}
          </Link>
        </div>
      </div>

      <div className="dashboard-notificaciones">
        <div className="dashboard-notifications__header">
          <h3>Notificaciones Recientes</h3>
        </div>
        <div className="dashboard-notifications__list">
          {notificaciones.map((notification) => {
            const Icon = notification.icon
            return (
              <div key={notification.id} className="dashboard-notification">
                <Icon className="dashboard-notification__icon" />
                <p className="dashboard-notification__message">{notification.message}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="dashboard-info-grid">
        <div className="info-tarjeta">
          <div className="info-tarjeta__header">
            <div className="info-tarjeta__icon info-tarjeta__icon--green">
              <Calendar className="dashboard-tarjeta__icon-svg" />
            </div>
            <h4 className="info-tarjeta__title">Último Informe Aprobado</h4>
          </div>
          <p className="info-tarjeta__value">Abril 2026</p>
          <p className="info-tarjeta__meta">GC y GF completos</p>
        </div>

        <div className="info-tarjeta">
          <div className="info-tarjeta__header">
            <div className="info-tarjeta__icon info-tarjeta__icon--blue">
              <TrendingUp className="dashboard-tarjeta__icon-svg" />
            </div>
            <h4 className="info-tarjeta__title">Informes Enviados este Año</h4>
          </div>
          <p className="info-tarjeta__value">8 de 10</p>
          <p className="info-tarjeta__meta">80% de cumplimiento</p>
        </div>

        <Link to="/instructor/historial" className="info-tarjeta info-tarjeta--link">
          <div className="info-tarjeta__header">
            <div className="info-tarjeta__icon info-tarjeta__icon--purple">
              <CheckCircle className="dashboard-tarjeta__icon-svg" />
            </div>
            <h4 className="info-tarjeta__title">Mi Historial</h4>
          </div>
          <p className="info-tarjeta__meta">Revisa todos tus informes anteriores →</p>
        </Link>
      </div>
    </div>
  )
}
