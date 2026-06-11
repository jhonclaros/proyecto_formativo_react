import { useState } from 'react'
import { Search, Download } from 'lucide-react'
import { EtiquetaEstado } from '../../components/EtiquetaEstado'
import { toast } from 'sonner'
import './ReportesHistoricos.css'

const mockResults = [
  { instructor: 'Juan Pérez', ficha: '2758431', type: 'GC', month: 'Mayo', estado: 'enviado', date: '2026-05-10' },
  { instructor: 'Juan Pérez', ficha: '2758431', type: 'GF', month: 'Abril', estado: 'aprobado', date: '2026-04-28' },
  { instructor: 'María López', ficha: '2758431', type: 'GC', month: 'Mayo', estado: 'aprobado', date: '2026-05-08' },
  { instructor: 'Carlos Ruiz', ficha: '2645789', type: 'GF', month: 'Abril', estado: 'rechazado', date: '2026-04-25' },
  { instructor: 'Ana Martínez', ficha: '2645789', type: 'GC', month: 'Marzo', estado: 'aprobado', date: '2026-03-30' },
]

export function ReportesHistoricos() {
  const [filters, setFilters] = useState({ instructor: '', ficha: '', month: '', anio: '2026' })
  const [results, setResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)

  function handleSearch() {
    setResults(mockResults)
    setHasSearched(true)
    toast.success('Consulta realizada')
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  return (
    <div className="reportes-page">
      <div className="tarjeta">
        <div className="tarjeta-body">
          <h2 className="tarjeta-titulo">Reportes Históricos</h2>
          <p className="tarjeta-subtitle">Consulta y exporta informes históricos con filtros personalizados</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="tarjeta">
        <div className="tarjeta-body">
          <h3 className="tarjeta-titulo">Filtros de Búsqueda</h3>
          <div className="cuadricula-filtros">
            <div>
              <label className="form-etiqueta">Instructor</label>
              <select value={filters.instructor} onChange={(e) => setFilters({ ...filters, instructor: e.target.value })}
                className="seleccion-formulario">
                <option value="">Todos</option>
                <option value="Juan Pérez">Juan Pérez</option>
                <option value="María López">María López</option>
                <option value="Carlos Ruiz">Carlos Ruiz</option>
              </select>
            </div>
            <div>
              <label className="form-etiqueta">Ficha</label>
              <select value={filters.ficha} onChange={(e) => setFilters({ ...filters, ficha: e.target.value })}
                className="seleccion-formulario">
                <option value="">Todas</option>
                <option value="2758431">2758431</option>
                <option value="2645789">2645789</option>
                <option value="2589674">2589674</option>
              </select>
            </div>
            <div>
              <label className="form-etiqueta">Mes</label>
              <select value={filters.month} onChange={(e) => setFilters({ ...filters, month: e.target.value })}
                className="seleccion-formulario">
                <option value="">Todos</option>
                {['Enero','Febrero','Marzo','Abril','Mayo'].map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="form-etiqueta">Año</label>
              <select value={filters.anio} onChange={(e) => setFilters({ ...filters, anio: e.target.value })}
                className="seleccion-formulario">
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
            </div>
          </div>
          <div className="search-actions">
            <button onClick={handleSearch} className="btn btn-primary">
              <Search className="icon-small" /> Consultar
            </button>
          </div>
        </div>
      </div>

      {/* Resultados */}
      {hasSearched && (
        <div className="results-panel">
            <div className="results-header">
              <h3 className="results-titulo">Resultados ({results.length})</h3>
              <div className="export-group">
                <button onClick={() => toast.success('Exportando a PDF...')} className="btn btn-outline">
                  <Download className="icon-small" /><span className="export-text">PDF</span>
                </button>
                <button onClick={() => toast.success('Exportando a Excel...')} className="btn btn-outline">
                  <Download className="icon-small" /><span className="export-text">Excel</span>
                </button>
              </div>
            </div>

          {/* Tabla desktop */}
          <div className="envoltura-tabla desktop-only">
            <table className="reportes-table">
              <thead className="reportes-table__head">
                <tr>
                  {['Instructor','Ficha','Tipo','Mes','Estado','Fecha'].map(h => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i}>
                    <td>{r.instructor}</td>
                    <td>{r.ficha}</td>
                    <td>Informe {r.type}</td>
                    <td>{r.month}</td>
                    <td><EtiquetaEstado estado={r.estado} /></td>
                    <td>{formatDate(r.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tarjetas móvil */}
          <div className="mobile-tarjetas mobile-only">
            {results.map((r, i) => (
              <div key={i} className="mobile-tarjeta">
                <div className="mobile-tarjeta-header">
                  <div>
                    <h4 className="mobile-instructor">{r.instructor}</h4>
                    <p className="mobile-ficha">Ficha: {r.ficha}</p>
                  </div>
                  <EtiquetaEstado estado={r.estado} />
                </div>
                <div className="mobile-grid">
                  <div><span className="text-muted">Tipo:</span> <span className="mobile-strong">Informe {r.type}</span></div>
                  <div><span className="text-muted">Mes:</span> <span className="mobile-strong">{r.month}</span></div>
                  <div className="col-span-2"><span className="text-muted">Fecha:</span> <span className="mobile-strong">{formatDate(r.date)}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}