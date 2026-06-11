import './EtiquetaEstado.css'

const configuracionEstado = {
  pendiente:     'Pendiente',
  enviado:       'Enviado',
  aprobado:      'Aprobado',
  rechazado:     'Rechazado',
  borrador:      'Borrador',
  'no-iniciado': 'No iniciado',
}

export function EtiquetaEstado({ estado }) {
  const etiqueta = configuracionEstado[estado]
  if (!etiqueta) return null

  const nombreClase = `estado-badge estado-${estado}`
  return <span className={nombreClase}>{etiqueta}</span>
}