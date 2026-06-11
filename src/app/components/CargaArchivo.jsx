import { useRef, useState } from 'react'
import { Upload, X, FileText, Image } from 'lucide-react'
import './CargaArchivo.css'

export function CargaArchivo({
  alCambiarArchivos,
  tamanoMaximo = 5 * 1024 * 1024,
  formatosAceptados = ['.pdf', '.jpg', '.jpeg', '.png', '.docx'],
  multiple = false
}) {
  const [archivos, definirArchivos] = useState([])
  const [error, definirError] = useState('')
  const [estaArrastrando, definirEstaArrastrando] = useState(false)
  const referenciaEntrada = useRef(null)

  function validarArchivo(file) {
    const ext = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!formatosAceptados.includes(ext)) {
      definirError(`Formato no permitido. Solo se aceptan: ${formatosAceptados.join(', ')}`)
      return false
    }
    if (file.size > tamanoMaximo) {
      definirError(`El archivo es muy grande. Tamaño máximo: ${(tamanoMaximo / 1024 / 1024).toFixed(0)}MB`)
      return false
    }
    return true
  }

  function procesarArchivos(newFiles) {
    if (!newFiles) return
    const validFiles = []
    for (let i = 0; i < newFiles.length; i++) {
      if (validarArchivo(newFiles[i])) {
        validFiles.push(newFiles[i])
        definirError('')
      }
    }
    const updatedFiles = multiple ? [...archivos, ...validFiles] : validFiles
    definirArchivos(updatedFiles)
    alCambiarArchivos?.(updatedFiles)
  }

  function eliminarArchivo(index) {
    const updatedFiles = archivos.filter((_, i) => i !== index)
    definirArchivos(updatedFiles)
    alCambiarArchivos?.(updatedFiles)
  }

  function obtenerIconoArchivo(fileName) {
    const ext = fileName.split('.').pop()?.toLowerCase()
    if (['jpg', 'jpeg', 'png'].includes(ext)) return <Image className="icon-small" />
    return <FileText className="icon-small" />
  }

  return (
    <div className="carga-archivo-contenedor">
      <div
        className={`carga-archivo-zona-soltar ${estaArrastrando ? 'arrastrando' : ''}`}
        onDragOver={(e) => { e.preventDefault(); definirEstaArrastrando(true) }}
        onDragLeave={() => definirEstaArrastrando(false)}
        onDrop={(e) => { e.preventDefault(); definirEstaArrastrando(false); procesarArchivos(e.dataTransfer.files) }}
      >
        <Upload className="carga-archivo-icono-subida" />
        <p className="carga-archivo-texto">
          Arrastra archivos aquí o{' '}
          <button type="button" onClick={() => referenciaEntrada.current?.click()} className="carga-archivo-examinar">
            examina
          </button>
        </p>
        <p className="carga-archivo-ayuda">
          Formatos: {formatosAceptados.join(', ')} | Max: {(tamanoMaximo / 1024 / 1024).toFixed(0)}MB
        </p>
        <input
          ref={referenciaEntrada}
          type="file"
          className="entrada-oculta"
          accept={formatosAceptados.join(',')}
          multiple={multiple}
          onChange={(e) => procesarArchivos(e.target.files)}
        />
      </div>

      {error && (
        <div className="carga-archivo-error">{error}</div>
      )}

      {archivos.length > 0 && (
        <div className="fu-archivos">
          {archivos.map((file, index) => (
            <div key={index} className="carga-archivo-item-archivo">
              <div className="carga-archivo-item-archivo-left">
                {obtenerIconoArchivo(file.name)}
                <div>
                  <p className="carga-archivo-item-archivo-name">{file.name}</p>
                  <p className="carga-archivo-item-archivo-size">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button type="button" onClick={() => eliminarArchivo(index)} className="carga-archivo-eliminar">
                <X className="icon-small" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}