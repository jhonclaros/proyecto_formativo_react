import { FileText, CheckCircle, Clock, XCircle } from 'lucide-react'
import { EtiquetaEstado } from '../../components/EtiquetaEstado'
import { Link } from 'react-router'
import './PanelCoordinador.css'

export function PanelCoordinador() {
  const stats = [
    { etiqueta: 'Informes Recibidos este Mes', value: '28', icon: FileText, colorClass: 'blue' },
    { etiqueta: 'Revisiones Completas', value: '12', icon: CheckCircle, colorClass: 'green' },
    { etiqueta: 'Pendientes de Revisión', value: '8', icon: Clock, colorClass: 'yellow' },
    { etiqueta: 'Rechazados este Mes', value: '3', icon: XCircle, colorClass: 'red' },
  ]

  const instructorReports = [
    { instructor: 'Carlos Mendoza', estadoGC: 'aprobado', estadoGF: 'aprobado', estadoGeneral: 'aprobado' },
    { instructor: 'Ana Rodríguez', estadoGC: 'aprobado', estadoGF: 'rechazado', estadoGeneral: 'rechazado' },
    { instructor: 'Luis Torres', estadoGC: 'enviado', estadoGF: 'no-iniciado', estadoGeneral: 'enviado' },
    { instructor: 'María Gómez', estadoGC: 'no-iniciado', estadoGF: 'no-iniciado', estadoGeneral: 'no-iniciado' },
  ]

  function getStatusBadge(estado) {
    if (estado === 'aprobado') return 'aprobado'
    if (estado === 'rechazado') return 'rechazado'
    if (estado === 'enviado' || estado === 'en-revision') return 'enviado'
    return 'no-iniciado'
  }

  return (
    <div className="pagina-coordinador">
      <div className="cabecera-pagina">
        <h2 className="page-titulo">Panel de Control — Coordinador</h2>
        <p className="subtitulo-pagina">Vista general de revisión y aprobación</p>
      </div>

      {/* Tarjetas estadísticas */}
      <div className="cuadricula-estadisticas">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.etiqueta} className="tarjeta-estadistica">
              <div className="stat-top">
                <div className={`icono-estadistica ${stat.colorClass}`}>
                  <Icon className="icon-large icon-white" />
                </div>
              </div>
              <p className="valor-estadistica">{stat.value}</p>
              <p className="stat-etiqueta">{stat.etiqueta}</p>
            </div>
          )
        })}
      </div>

      {/* Tabla de revisión */}
      <div className="tarjeta">
        <div className="tarjeta-header">
          <h3 className="tarjeta-titulo">Revisión de Informes del Mes</h3>
          <Link to="/coordinador/informes" className="enlace-primario">
            Ver todos →
          </Link>
        </div>
        <div className="envoltura-tabla">
          <table className="tabla-panel">
            <thead className="tabla-panel__head">
              <tr>
                <th>Instructor</th>
                <th>GC</th>
                <th>GF</th>
                <th>Estado General</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {instructorReports.map((report, index) => (
                <tr key={index} className="tabla-panel__row">
                  <td>{report.instructor}</td>
                  <td><EtiquetaEstado estado={getStatusBadge(report.estadoGC)} /></td>
                  <td><EtiquetaEstado estado={getStatusBadge(report.estadoGF)} /></td>
                  <td><EtiquetaEstado estado={getStatusBadge(report.estadoGeneral)} /></td>
                  <td>
                    <Link to="/coordinador/informes" className="enlace-pequeno">
                      Revisar
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}