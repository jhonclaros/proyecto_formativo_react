import { createContext, useContext, useState } from 'react'

const ContextoAplicacion = createContext(undefined)

const notificacionesPorRol = {
  instructor: [
    { id: '1', message: 'Tu informe GC de Abril fue aprobado', read: false, timestamp: new Date('2026-05-13T10:30:00') },
    { id: '2', message: 'Tu informe GF fue rechazado - ver observaciones', read: false, timestamp: new Date('2026-05-13T09:00:00') },
    { id: '3', message: 'Recordatorio: el informe de Mayo vence en 3 días', read: false, timestamp: new Date('2026-05-12T15:45:00') },
    { id: '4', message: 'Bienvenido al sistema STIMI', read: true, timestamp: new Date('2026-05-10T08:00:00') },
  ],
  coordinador: [
    { id: '1', message: 'El instructor Luis Torres envió su informe GC para revisión', read: false, timestamp: new Date('2026-05-14T11:00:00') },
    { id: '2', message: 'Tienes 3 informes pendientes de revisión', read: false, timestamp: new Date('2026-05-14T09:30:00') },
    { id: '3', message: 'Recordatorio: plazo de revisión vence el 30 de Mayo', read: false, timestamp: new Date('2026-05-13T16:00:00') },
    { id: '4', message: 'El instructor María López envió su informe GF', read: true, timestamp: new Date('2026-05-13T10:15:00') },
    { id: '5', message: 'Informe de Carlos Mendoza aprobado correctamente', read: true, timestamp: new Date('2026-05-12T14:30:00') },
  ],
}

const usuariosBase = [
  { username: 'instructor01', password: 'instructor123', name: 'Juan Pérez', rol: 'instructor' },
  { username: 'coordinador01', password: 'coordinador123', name: 'María García', rol: 'coordinador' },
]

function obtenerUsuarios() {
  try {
    const stored = localStorage.getItem('stimi_users')
    const extras = stored ? JSON.parse(stored) : []
    return [...usuariosBase, ...extras]
  } catch {
    return [...usuariosBase]
  }
}

function guardarUsuario(nuevoUsuario) {
  try {
    const stored = localStorage.getItem('stimi_users')
    const extras = stored ? JSON.parse(stored) : []
    extras.push(nuevoUsuario)
    localStorage.setItem('stimi_users', JSON.stringify(extras))
    return true
  } catch {
    return false
  }
}

export function ProveedorAplicacion({ children }) {
  const [rol, definirRol] = useState(null)
  const [nombreUsuario, definirNombreUsuario] = useState('Usuario SENA')
  const [estaAutenticado, definirEstaAutenticado] = useState(false)
  const [notificaciones, definirNotificaciones] = useState([])

  function iniciarSesion(userRole, name) {
    definirRol(userRole)
    definirNombreUsuario(name)
    definirNotificaciones(notificacionesPorRol[userRole] || [])
    definirEstaAutenticado(true)
  }

  function cerrarSesion() {
    definirEstaAutenticado(false)
    definirRol(null)
    definirNombreUsuario('Usuario SENA')
    definirNotificaciones([])
  }

  function registrarUsuario({ username, password, name, rol: userRole }) {
    const usuarios = obtenerUsuarios()
    if (usuarios.find(u => u.username === username)) return 'Este nombre de usuario ya está en uso'
    guardarUsuario({ username, password, name, rol: userRole })
    return null
  }

  function buscarUsuario(username, password) {
    return obtenerUsuarios().find(u => u.username === username && u.password === password) || null
  }

  function marcarNotificacionComoLeida(id) {
    definirNotificaciones(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  function eliminarNotificacion(id) {
    definirNotificaciones(prev => prev.filter(n => n.id !== id))
  }

  function eliminarTodasLasNotificaciones() {
    definirNotificaciones([])
  }

  return (
    <ContextoAplicacion.Provider value={{
      rol, nombreUsuario, estaAutenticado,
      notificaciones, iniciarSesion, cerrarSesion, registrarUsuario, buscarUsuario,
      marcarNotificacionComoLeida, eliminarNotificacion, eliminarTodasLasNotificaciones
    }}>
      {children}
    </ContextoAplicacion.Provider>
  )
}

export function usarAplicacion() {
  const context = useContext(ContextoAplicacion)
  if (context === undefined) throw new Error('usarAplicacion must be used within ProveedorAplicacion')
  return context
}