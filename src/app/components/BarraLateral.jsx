import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import './BarraLateral.css'
import { LayoutDashboard, FileText, CheckSquare, User, Menu, X, LogOut, UserCircle, Bell } from 'lucide-react'

const etiquetasRol = {
  coordinador: 'Coordinador Académico',
  instructor: 'Instructor',
}

const elementosMenu = {
  coordinador: [
    { etiqueta: 'Inicio', icon: LayoutDashboard, path: '/coordinador/dashboard' },
    { etiqueta: 'Revisión de Informes', icon: FileText, path: '/coordinador/informes' },
    { etiqueta: 'Reportes Históricos', icon: CheckSquare, path: '/coordinador/reportes' },
    { etiqueta: 'Notificaciones', icon: Bell, path: '/coordinador/notificaciones' },
    { etiqueta: 'Perfil', icon: UserCircle, path: '/coordinador/perfil' },
  ],
  instructor: [
    { etiqueta: 'Inicio', icon: LayoutDashboard, path: '/instructor/dashboard' },
    { etiqueta: 'Informe GC', icon: FileText, path: '/instructor/informe-gc' },
    { etiqueta: 'Informe GF', icon: FileText, path: '/instructor/informe-gf' },
    { etiqueta: 'Mi Historial', icon: CheckSquare, path: '/instructor/historial' },
    { etiqueta: 'Notificaciones', icon: Bell, path: '/instructor/notificaciones' },
    { etiqueta: 'Perfil', icon: UserCircle, path: '/instructor/perfil' },
  ],
}

export function BarraLateral({ rol, nombreUsuario, alCerrarSesion, escritorioColapsado, alColapsarEscritorio }) {
  const [movilAbierto, definirMovilAbierto] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  function procesarCerrarSesion() {
    alCerrarSesion()
    navigate('/iniciarSesion')
  }

  return (
    <>
      {/* Botón móvil */}
      <button
        onClick={() => definirMovilAbierto(!movilAbierto)}
        className="conmutador-barra-lateral"
        aria-label="Abrir menú"
      >
        {movilAbierto ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay móvil */}
      {movilAbierto && (
        <div className="capa-superpuesta" onClick={() => definirMovilAbierto(false)} />
      )}

      <aside className={[
        'barra-lateral',
        movilAbierto ? 'movil-abierto' : '',
        escritorioColapsado ? 'escritorio-colapsado' : 'escritorio-expandido',
      ].join(' ')}>

        {/* Logo + botón colapsar desktop */}
        <div className="barra-lateral__logo">
          <div className={`barra-lateral__logo-inner ${escritorioColapsado ? 'centro-colapsado' : ''}`}>
            <div className="emblema-logo">
              <span className="barra-lateral-logo-symbol">S</span>
            </div>
            {!escritorioColapsado && (
              <div>
                <h1 className="logo-titulo">STIMI</h1>
                <p className="subtitulo-logo">Sistema SENA</p>
              </div>
            )}
          </div>
          <button
            className="barra-lateral__collapse-btn"
            onClick={() => alColapsarEscritorio(!escritorioColapsado)}
            aria-label="Colapsar barra-lateral"
          >
            {escritorioColapsado ? <Menu size={16} /> : <X size={16} />}
          </button>
        </div>

        {/* Menú */}
        <nav className="barra-lateral__menu">
          {elementosMenu[rol]?.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => definirMovilAbierto(false)}
                className={[
                  'enlace-menu',
                  isActive ? 'active' : '',
                  escritorioColapsado ? 'centro-colapsado' : '',
                ].join(' ')}
                titulo={escritorioColapsado ? item.etiqueta : ''}
              >
                <Icon className="icono-menu" />
                {!escritorioColapsado && <span className="menu-etiqueta">{item.etiqueta}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Usuario */}
        <div className="barra-lateral__user">
          <div className={`fila-usuario ${escritorioColapsado ? 'centro-colapsado' : ''}`}>
            <div className="avatar-usuario">
              <User size={18} color="#fff" />
            </div>
            {!escritorioColapsado && (
              <div className="contenido-usuario">
                <p className="nombre-usuario">{nombreUsuario}</p>
                <span className="rol-badge">{etiquetasRol[rol]}</span>
              </div>
            )}
          </div>
          <button
            onClick={procesarCerrarSesion}
            className={`cerrarSesion-btn ${escritorioColapsado ? 'centro-colapsado' : ''}`}
          >
            <LogOut size={16} color="rgba(209,250,229,1)" />
            {!escritorioColapsado && <span className="cerrarSesion-text">Cerrar Sesión</span>}
          </button>
        </div>
      </aside>
    </>
  )
}