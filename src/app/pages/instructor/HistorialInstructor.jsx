import { EtiquetaEstado } from '../../components/EtiquetaEstado'
import { RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import './HistorialInstructor.css'

export function HistorialInstructor() {
  const historial = [
    { month: 'Mayo', type: 'GC', date: '2026-05-10', estado: 'enviado' },
    { month: 'Abril', type: 'GF', date: '2026-04-28', estado: 'rechazado', observaciones: 'Falta evidencia documental del comprobante de pago. Por favor adjunta el documento completo y vuelve a enviar.' },
    { month: 'Abril', type: 'GC', date: '2026-04-25', estado: 'aprobado' },
    { month: 'Marzo', type: 'GF', date: '2026-03-30', estado: 'aprobado' },
    { month: 'Marzo', type: 'GC', date: '2026-03-28', estado: 'aprobado' },
  ]

  function handleResend(month, type) {
    toast.success(`Redirigiendo a formulario ${type} para reenviar`)
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <div className="historial-page">
      <div className="historial-tarjeta">
        <h2>Mi Historial</h2>
        <p>Consulta el estado de todos tus informes enviados</p>
      </div>

      <div className="historial-envoltura-tabla">
        <table className="historial-table">
          <thead>
            <tr>
              <th>Mes</th>
              <th>Tipo</th>
              <th>Fecha de Envío</th>
              <th>Estado</th>
              <th>Observaciones</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {historial.map((record, index) => (
              <tr key={index} className="historial-table__row">
                <td>{record.month}</td>
                <td>Informe {record.type}</td>
                <td>{formatDate(record.date)}</td>
                <td><EtiquetaEstado estado={record.estado} /></td>
                <td>
                  {record.observaciones
                    ? <p className="text-clamp">{record.observaciones}</p>
                    : <span className="text-muted">—</span>
                  }
                </td>
                <td>
                  {record.estado === 'rechazado' && (
                    <button onClick={() => handleResend(record.month, record.type)} className="historial-boton">
                      <RotateCcw className="icono-boton" />
                      Reenviar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="historial-mobile-list">
        {historial.map((record, index) => (
          <div key={index} className="historial-record">
            <div className="historial-record__header">
              <div>
                <h3 className="historial-record__title">{record.month} — Informe {record.type}</h3>
                <p className="historial-record__date">{formatDate(record.date)}</p>
              </div>
              <EtiquetaEstado estado={record.estado} />
            </div>
            {record.observaciones && (
              <div className="historial-record__observations">
                <p>Observaciones:</p>
                <p>{record.observaciones}</p>
              </div>
            )}
            {record.estado === 'rechazado' && (
              <button onClick={() => handleResend(record.month, record.type)} className="historial-boton">
                <RotateCcw className="icono-boton" />
                Reenviar Informe
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
