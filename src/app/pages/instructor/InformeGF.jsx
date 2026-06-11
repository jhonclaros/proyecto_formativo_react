import { useState } from 'react'
import { Upload, X, FileText, Save, Send } from 'lucide-react'
import { toast } from 'sonner'
import './InformeGF.css'

export function InformeGF() {
  const [file, setFile] = useState(null)
  const [observaciones, definirObservaciones] = useState('')
  const [error, definirError] = useState('')

  const currentMonth = new Date().toLocaleDateString('es-CO', { month: 'long', year: 'numeric' })

  function validateAndSetFile(selectedFile) {
    const validExtensions = ['pdf', 'jpg', 'jpeg', 'png']
    const fileExtension = selectedFile.name.split('.').pop()?.toLowerCase()
    const tamanoMaximo = 5 * 1024 * 1024

    if (!fileExtension || !validExtensions.includes(fileExtension)) {
      definirError('Formato no permitido. Solo se aceptan: PDF, JPG, PNG')
      return
    }
    if (selectedFile.size > tamanoMaximo) {
      definirError('El archivo es muy grande. Tamaño máximo: 5MB')
      return
    }
    setFile(selectedFile)
    definirError('')
  }

  function handleFileChange(e) {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) validateAndSetFile(selectedFile)
  }

  function handleDrop(e) {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) validateAndSetFile(droppedFile)
  }

  function handleSaveDraft() {
    toast.success('Borrador guardado correctamente')
  }

  function procesarEnvio() {
    if (!file) {
      definirError('Debes adjuntar el archivo del informe para enviarlo.')
      return
    }
    definirError('')
    toast.success('Informe GF enviado para revisión')
  }

  return (
    <div className="informe-gf">
      <div className="report-tarjeta">
        <h2>Informe de Gestión Financiera — {currentMonth}</h2>
        <p>Adjunta el informe financiero del mes en un único archivo. Formatos aceptados: PDF, JPG, PNG. Tamaño máximo: 5MB.</p>
      </div>

      <div className="report-tarjeta">
        <label className="field-etiqueta">Archivo del Informe *</label>

        {!file ? (
          <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} className="file-zone">
            <input type="file" id="file-upload" className="entrada-oculta" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
            <label htmlFor="file-upload" className="file-zone__label">
              <Upload className="file-zone__icon" />
              <p className="file-zone__text">Arrastra el archivo aquí o <span className="file-zone__highlight">examina</span></p>
              <p className="file-zone__hint">Formatos: PDF, JPG, PNG | Máx: 5MB</p>
            </label>
          </div>
        ) : (
          <div className="file-summary">
            <FileText className="file-summary__icon" />
            <div className="file-summary__text">
              <p className="file-summary__name">{file.name}</p>
              <p className="file-summary__meta">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
            <button onClick={() => { setFile(null); definirError('') }} className="file-summary__remove">
              <X className="icon-small" />
              Eliminar
            </button>
          </div>
        )}

        {error && <div className="error-box">{error}</div>}
      </div>

      <div className="report-tarjeta">
        <label className="field-etiqueta">Observaciones o notas adicionales (opcional)</label>
        <textarea
          value={observaciones}
          onChange={(e) => definirObservaciones(e.target.value)}
          rows={4}
          className="area-texto"
          placeholder="Ingresa cualquier observación o nota adicional sobre el informe financiero..."
        />
      </div>

      <div className="report-tarjeta">
        <div className="action-row">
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
