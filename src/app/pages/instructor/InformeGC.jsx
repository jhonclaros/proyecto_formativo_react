import { useState } from 'react'
import { CargaArchivo } from '../../components/CargaArchivo'
import { Save, Send, Info } from 'lucide-react'
import { toast } from 'sonner'
import './InformeGC.css'

export function InformeGC() {
  const [obligations, setObligations] = useState(
    Array.from({ length: 17 }, (_, i) => ({
      id: i + 1,
      titulo: `Obligación ${i + 1}`,
      description: '',
      archivos: [],
      notPerformed: false,
      tooltip: `Descripción de la obligación ${i + 1}. Especificar las actividades realizadas durante el mes relacionadas con esta obligación contractual.`
    }))
  )

  function handleDescriptionChange(id, value) {
    setObligations(obligations.map(o => o.id === id ? { ...o, description: value } : o))
  }

  function handleFilesChange(id, archivos) {
    setObligations(obligations.map(o => o.id === id ? { ...o, archivos } : o))
  }

  function handleNotPerformedChange(id, checked) {
    setObligations(obligations.map(o => o.id === id ? { ...o, notPerformed: checked } : o))
  }

  function validateForm() {
    const invalids = obligations.filter(o => !o.notPerformed && !o.description.trim()).map(o => o.id)
    if (invalids.length > 0) {
      toast.error('Completa todas las obligaciones antes de enviar.')
      document.getElementById(`obligation-${invalids[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return false
    }
    return true
  }

  function handleSaveDraft() {
    toast.success('Borrador guardado correctamente')
  }

  function procesarEnvio() {
    if (validateForm()) toast.success('Informe GC enviado para revisión')
  }

  return (
    <div className="informe-gc">
      <div className="report-header">
        <h2>Informe GC — Gestión Contractual</h2>
        <p>Complete las 17 obligaciones contractuales. Los campos marcados con * son obligatorios.</p>
      </div>

      <div className="report-list">
        {obligations.map((obligation) => {
          const isInvalid = !obligation.notPerformed && !obligation.description.trim()
          return (
            <div
              key={obligation.id}
              id={`obligation-${obligation.id}`}
              className={`obligation-tarjeta ${isInvalid ? 'obligation-tarjeta--invalid' : ''}`}
            >
              <div className="obligation-tarjeta__header">
                <div className={`obligation-number ${isInvalid ? 'obligation-number--invalid' : ''}`}>
                  {obligation.id}
                </div>
                <div className="obligation-titles">
                  <h3 className="obligation-titulo">{obligation.titulo}</h3>
                  <div className="obligation-tooltip">
                    <Info className="obligation-tooltip__icon" />
                    <p>{obligation.tooltip}</p>
                  </div>
                </div>
              </div>

              <div className="field-group">
                <label className="field-etiqueta">Descripción de lo realizado *</label>
                <textarea
                  value={obligation.description}
                  onChange={(e) => handleDescriptionChange(obligation.id, e.target.value)}
                  disabled={obligation.notPerformed}
                  rows={4}
                  className={`area-texto ${obligation.notPerformed ? 'area-texto--disabled' : ''} ${isInvalid && !obligation.notPerformed ? 'area-texto--invalid' : ''}`}
                  placeholder="Describe las actividades realizadas durante el mes para cumplir con esta obligación..."
                />
                {isInvalid && !obligation.notPerformed && (
                  <p className="error-message">Este campo es obligatorio o marca como "no realizada"</p>
                )}
              </div>

              {!obligation.notPerformed && (
                <div className="field-group">
                  <label className="field-etiqueta">Adjuntar evidencias (JPG, PNG, PDF, máx. 5MB)</label>
                  <CargaArchivo onFilesChange={(archivos) => handleFilesChange(obligation.id, archivos)} multiple={true} />
                </div>
              )}

              <div className="checkbox-row">
                <input
                  type="checkbox"
                  id={`not-performed-${obligation.id}`}
                  checked={obligation.notPerformed}
                  onChange={(e) => handleNotPerformedChange(obligation.id, e.target.checked)}
                />
                <label htmlFor={`not-performed-${obligation.id}`}>Actividad no realizada</label>
              </div>
            </div>
          )
        })}
      </div>

      <div className="report-actions">
        <div className="boton-row">
          <button onClick={handleSaveDraft} className="boton boton--secondary">
            <Save className="icon-small" />
            Guardar Borrador
          </button>
          <button onClick={procesarEnvio} className="boton boton--primary">
            <Send className="icon-small" />
            Enviar para Revisión
          </button>
        </div>
      </div>
    </div>
  )
}
