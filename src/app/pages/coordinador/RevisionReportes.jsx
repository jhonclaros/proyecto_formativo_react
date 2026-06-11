import { useState } from 'react'
import { Eye, CheckCircle, XCircle, X, FileText, AlertCircle } from 'lucide-react'
import { EtiquetaEstado } from '../../components/EtiquetaEstado'
import './RevisionReportes.css'

export function RevisionReportes() {
  const [reportes, definirReportes] = useState([
    { id: '1', instructor: 'Carlos Mendoza', estadoGC: 'aprobado', estadoGF: 'aprobado', contenidoGC: 'Contenido del informe GC de Carlos...', contenidoGF: 'Contenido del informe GF de Carlos...' },
    { id: '2', instructor: 'Ana Rodríguez', estadoGC: 'aprobado', estadoGF: 'rechazado', contenidoGC: 'Contenido del informe GC de Ana...', contenidoGF: 'Contenido del informe GF de Ana...', observacionesGF: 'El archivo adjunto está ilegible, por favor reenvíe.' },
    { id: '3', instructor: 'Luis Torres', estadoGC: 'enviado', estadoGF: 'no-iniciado', contenidoGC: 'Contenido del informe GC de Luis...' },
    { id: '4', instructor: 'María Gómez', estadoGC: 'no-iniciado', estadoGF: 'no-iniciado' },
  ])

  const [reporteSeleccionado, definirReporteSeleccionado] = useState(null)
  const [observacionesGC, definirObservacionesGC] = useState('')
  const [observacionesGF, definirObservacionesGF] = useState('')

  function actualizarReporte(id, changes) {
    definirReportes(reportes.map(r => r.id === id ? { ...r, ...changes } : r))
    definirReporteSeleccionado(prev => prev?.id === id ? { ...prev, ...changes } : prev)
  }

  function procesarAprobacionGC() {
    if (!reporteSeleccionado) return
    actualizarReporte(reporteSeleccionado.id, { estadoGC: 'aprobado' })
  }

  function procesarRechazoGC() {
    if (!reporteSeleccionado || !observacionesGC.trim()) {
      alert('Las observaciones son obligatorias al rechazar')
      return
    }
    actualizarReporte(reporteSeleccionado.id, { estadoGC: 'rechazado', observacionesGC })
    definirObservacionesGC('')
  }

  function procesarAprobacionGF() {
    if (!reporteSeleccionado) return
    actualizarReporte(reporteSeleccionado.id, { estadoGF: 'aprobado' })
  }

  function procesarRechazoGF() {
    if (!reporteSeleccionado || !observacionesGF.trim()) {
      alert('Las observaciones son obligatorias al rechazar')
      return
    }
    actualizarReporte(reporteSeleccionado.id, { estadoGF: 'rechazado', observacionesGF })
    definirObservacionesGF('')
  }

  function procesarCerrarModal() {
    if (reporteSeleccionado) {
      const pending = []
      if (reporteSeleccionado.estadoGC === 'enviado') pending.push('GC')
      if (reporteSeleccionado.estadoGF === 'enviado') pending.push('GF')
      if (pending.length > 0) {
        if (!window.confirm(`La revisión no está completa. Faltan: ${pending.join(', ')}. ¿Desea cerrar de todas formas?`)) return
      }
    }
    definirReporteSeleccionado(null)
    definirObservacionesGC('')
    definirObservacionesGF('')
  }

  function obtenerEstadoGeneral(report) {
    if (report.estadoGC === 'aprobado' && report.estadoGF === 'aprobado') return 'aprobado'
    if (report.estadoGC === 'rechazado' || report.estadoGF === 'rechazado') return 'rechazado'
    if (report.estadoGC === 'enviado' || report.estadoGF === 'enviado') return 'enviado'
    return 'no-iniciado'
  }

  function esRevisionCompleta(report) {
    return report.estadoGC === 'aprobado' && report.estadoGF === 'aprobado'
  }

  return (
    <div className="revision-reportes">
      <div className="cabecera-revision">
        <h2>Revisión de Informes</h2>
        <p>Aprobar o rechazar informes GC y GF de instructores</p>
      </div>

      <div className="review-envoltura-tabla">
        <table className="tabla-revision">
          <thead>
            <tr>
              <th>Instructor</th>
              <th>GC</th>
              <th>GF</th>
              <th>Estado General</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {reportes.map((report) => (
              <tr key={report.id} className="tabla-revision__row">
                <td>{report.instructor}</td>
                <td><EtiquetaEstado estado={report.estadoGC} /></td>
                <td><EtiquetaEstado estado={report.estadoGF} /></td>
                <td><EtiquetaEstado estado={obtenerEstadoGeneral(report)} /></td>
                <td>
                  <button
                    onClick={() => { definirReporteSeleccionado(report); definirObservacionesGC(report.observacionesGC || ''); definirObservacionesGF(report.observacionesGF || '') }}
                    className="boton-enlace"
                  >
                    <Eye className="icono-boton" />
                    Revisar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {reporteSeleccionado && (
        <div className="telon-modal-revision">
          <div className="modal-revision">
            <div className="modal-revision__header">
              <div>
                <h3>Revisión — {reporteSeleccionado.instructor}</h3>
                <div className="modal-revision__status">
                  {esRevisionCompleta(reporteSeleccionado) ? (
                    <>
                      <CheckCircle className="icono-boton" />
                      Revisión completa: GC ✓ — GF ✓
                    </>
                  ) : (
                    <>
                      <AlertCircle className="icono-boton" />
                      {reporteSeleccionado.estadoGC === 'aprobado' ? 'GC ✓' : 'GC pendiente'} — {reporteSeleccionado.estadoGF === 'aprobado' ? 'GF ✓' : 'GF pendiente'}
                    </>
                  )}
                </div>
              </div>
              <button onClick={procesarCerrarModal} className="boton-enlace">
                <X className="icono-boton" />
              </button>
            </div>

            <div className="modal-revision__content">
              <section className="seccion-revision">
                <div className="seccion-revision__header">
                  <h4>INFORME GC</h4>
                  <EtiquetaEstado estado={reporteSeleccionado.estadoGC} />
                </div>
                {reporteSeleccionado.estadoGC !== 'no-iniciado' ? (
                  <>
                    <div className="seccion-revision__panel">
                      <p>{reporteSeleccionado.contenidoGC || 'Sin contenido'}</p>
                    </div>
                    <div className="seccion-revision__files">
                      <FileText className="seccion-revision__file-icon" />
                      <div className="seccion-revision__file-details">
                        <p className="seccion-revision__file-name">evidencia_gc_1.pdf</p>
                        <p className="seccion-revision__file-meta">245 KB</p>
                      </div>
                      <button className="boton-enlace">Ver</button>
                    </div>
                    {reporteSeleccionado.estadoGC === 'enviado' && (
                      <>
                        <textarea
                          value={observacionesGC}
                          onChange={(e) => definirObservacionesGC(e.target.value)}
                          rows={3}
                          className="area-texto"
                          placeholder="Ingresa observaciones si rechazas el informe..."
                        />
                        <div className="grupo-acciones">
                          <button onClick={procesarRechazoGC} className="boton boton--danger">
                            <XCircle className="icono-boton" />
                            Rechazar
                          </button>
                          <button onClick={procesarAprobacionGC} className="boton boton--primary">
                            <CheckCircle className="icono-boton" />
                            Aprobar
                          </button>
                        </div>
                      </>
                    )}
                    {reporteSeleccionado.observacionesGC && reporteSeleccionado.estadoGC === 'rechazado' && (
                      <div className="seccion-revision__panel seccion-revision__panel--warning">
                        <p><strong>Observaciones:</strong></p>
                        <p>{reporteSeleccionado.observacionesGC}</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="seccion-revision__panel">
                    <FileText className="seccion-revision__file-icon" />
                    <p>El instructor aún no ha enviado el informe GC</p>
                  </div>
                )}
              </section>

              <section className="seccion-revision">
                <div className="seccion-revision__header">
                  <h4>INFORME GF</h4>
                  <EtiquetaEstado estado={reporteSeleccionado.estadoGF} />
                </div>
                {reporteSeleccionado.estadoGF !== 'no-iniciado' ? (
                  <>
                    <div className="seccion-revision__panel">
                      <p>{reporteSeleccionado.contenidoGF || 'Sin contenido'}</p>
                    </div>
                    <div className="seccion-revision__files">
                      <FileText className="seccion-revision__file-icon" />
                      <div className="seccion-revision__file-details">
                        <p className="seccion-revision__file-name">evidencia_gf_1.pdf</p>
                        <p className="seccion-revision__file-meta">312 KB</p>
                      </div>
                      <button className="boton-enlace">Ver</button>
                    </div>
                    {reporteSeleccionado.estadoGF === 'enviado' && (
                      <>
                        <textarea
                          value={observacionesGF}
                          onChange={(e) => definirObservacionesGF(e.target.value)}
                          rows={3}
                          className="area-texto"
                          placeholder="Ingresa observaciones si rechazas el informe..."
                        />
                        <div className="grupo-acciones">
                          <button onClick={procesarRechazoGF} className="boton boton--danger">
                            <XCircle className="icono-boton" />
                            Rechazar
                          </button>
                          <button onClick={procesarAprobacionGF} className="boton boton--primary">
                            <CheckCircle className="icono-boton" />
                            Aprobar
                          </button>
                        </div>
                      </>
                    )}
                    {reporteSeleccionado.observacionesGF && reporteSeleccionado.estadoGF === 'rechazado' && (
                      <div className="seccion-revision__panel seccion-revision__panel--warning">
                        <p><strong>Observaciones:</strong></p>
                        <p>{reporteSeleccionado.observacionesGF}</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="seccion-revision__panel">
                    <FileText className="seccion-revision__file-icon" />
                    <p>El instructor aún no ha enviado el informe GF</p>
                  </div>
                )}
              </section>
            </div>

            <div className="modal-revision__footer">
              <button onClick={procesarCerrarModal} className="boton boton--secondary">Cerrar</button>
              {esRevisionCompleta(reporteSeleccionado) && (
                <button onClick={procesarCerrarModal} className="boton boton--primary">
                  <CheckCircle className="icono-boton" />
                  Finalizar Revisión
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
