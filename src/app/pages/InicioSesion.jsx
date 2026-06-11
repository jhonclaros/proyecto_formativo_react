import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Eye, EyeOff } from 'lucide-react'
import { usarAplicacion } from '../context/ContextoAplicacion'
import './InicioSesion.css'

export function InicioSesion({ onLogin }) {
  const { buscarUsuario: buscarUsuario, registrarUsuario: registrarUsuario } = usarAplicacion()
  const [pestanaActiva, definirPestanaActiva] = useState('iniciarSesion')
  const navigate = useNavigate()

  const [nombreUsuario, definirNombreUsuario] = useState('')
  const [contrasena, definirContrasena] = useState('')
  const [mostrarContrasena, definirMostrarContrasena] = useState(false)
  const [errorInicioSesion, definirErrorInicioSesion] = useState('')

  const [datosRegistro, definirDatosRegistro] = useState({
    nombre: '',
    correo: '',
    tipoDocumento: 'CC',
    numeroDocumento: '',
    contrasena: '',
    confirmarContrasena: '',
  })
  const [mostrarContrasenaRegistro, definirMostrarContrasenaRegistro] = useState(false)
  const [errorRegistro, definirErrorRegistro] = useState('')
  const [exitoRegistro, definirExitoRegistro] = useState('')

  function cambiarPestana(nuevaPestana) {
    definirPestanaActiva(nuevaPestana)
    definirErrorInicioSesion('')
    definirErrorRegistro('')
    definirExitoRegistro('')
  }

  function procesarInicioSesion(evento) {
    evento.preventDefault()
    definirErrorInicioSesion('')
    if (!nombreUsuario || !contrasena) {
      definirErrorInicioSesion('Por favor ingresa usuario y contraseña')
      return
    }
    const usuarioEncontrado = buscarUsuario(nombreUsuario, contrasena)
    if (!usuarioEncontrado) {
      definirErrorInicioSesion('Usuario o contraseña incorrectos. Intente de nuevo.')
      return
    }
    onLogin(usuarioEncontrado.rol, usuarioEncontrado.name)
    navigate(usuarioEncontrado.rol === 'instructor' ? '/instructor/dashboard' : '/coordinador/dashboard')
  }

  function procesarRegistro(evento) {
    evento.preventDefault()
    definirErrorRegistro('')
    definirExitoRegistro('')

    const {
      nombre,
      correo,
      tipoDocumento,
      numeroDocumento,
      contrasena: contrasenaTemporal,
      confirmarContrasena,
    } = datosRegistro

    if (!nombre || !correo || !numeroDocumento || !contrasenaTemporal || !confirmarContrasena) {
      definirErrorRegistro('Todos los campos son obligatorios')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      definirErrorRegistro('El correo electrónico no es válido')
      return
    }
    if (!/^\d{6,12}$/.test(numeroDocumento)) {
      definirErrorRegistro('El número de documento debe tener entre 6 y 12 dígitos')
      return
    }
    if (contrasenaTemporal.length < 6) {
      definirErrorRegistro('La contraseña debe tener al menos 6 caracteres')
      return
    }
    if (contrasenaTemporal !== confirmarContrasena) {
      definirErrorRegistro('Las contraseñas no coinciden')
      return
    }

    const errorRegistroContexto = registrarUsuario({
      username: numeroDocumento,
      password: contrasenaTemporal,
      name: nombre,
      correoElectronico: correo,
      docType: tipoDocumento,
      docNumber: numeroDocumento,
      rol: 'instructor',
    })
    if (errorRegistroContexto) {
      definirErrorRegistro('Ya existe una cuenta con ese número de documento')
      return
    }

    definirExitoRegistro('¡Cuenta creada exitosamente! Ya puedes iniciar sesión con tu número de documento.')
    definirDatosRegistro({
      nombre: '',
      correo: '',
      tipoDocumento: 'CC',
      numeroDocumento: '',
      contrasena: '',
      confirmarContrasena: '',
    })
    setTimeout(() => {
      definirPestanaActiva('iniciarSesion')
      definirExitoRegistro('')
    }, 3000)
  }

  return (
    <div className="pagina-inicio-sesion">
      <div className="contenedor-inicio-sesion">

        <div className="marca-contenedor">
          <div className="marca-emblema">
            <img src="../sena.png" alt="sena" className='logo-sena' />   
          </div>
          <h1 className="marca-titulo">STIMI</h1>
          <p className="marca-subtitulo">Sistema de Trazabilidad de Informes Mensuales</p>
          <p className="marca-subtitulo" style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            SENA - Servicio Nacional de Aprendizaje
          </p>
        </div>

        <div className="tarjeta-autenticacion">
          <div className="pestanas-autenticacion">
            <button
              className={`pestana-autenticacion ${pestanaActiva === 'iniciarSesion' ? 'activa' : ''}`}
              onClick={() => cambiarPestana('iniciarSesion')}
            >
              Iniciar Sesión
            </button>
            <button
              className={`pestana-autenticacion ${pestanaActiva === 'registrarUsuario' ? 'activa' : ''}`}
              onClick={() => cambiarPestana('registrarUsuario')}
            >
              Registrarse
            </button>
          </div>

          {/* ── LOGIN ── */}
          {pestanaActiva === 'iniciarSesion' && (
            <>
              {errorInicioSesion && <div className="caja-error">{errorInicioSesion}</div>}
              <form onSubmit={procesarInicioSesion} className="formulario-pila">
                <div>
                  <label className="etiqueta-entrada">Usuario</label>
                  <input
                    type="text"
                    value={nombreUsuario}
                    onChange={(e) => definirNombreUsuario(e.target.value)}
                    placeholder="usuario o número de documento"
                    className="campo-entrada"
                  />
                </div>
                <div>
                  <label className="etiqueta-entrada">Contraseña</label>
                  <div className="contenedor-campo">
                    <input
                      type={mostrarContrasena ? 'text' : 'password'}
                      value={contrasena}
                      onChange={(e) => definirContrasena(e.target.value)}
                      placeholder="••••••••"
                      className="campo-entrada"
                    />
                    <button
                      type="button"
                      onClick={() => definirMostrarContrasena(!mostrarContrasena)}
                      className="conmutador-visibilidad"
                    >
                      {mostrarContrasena ? <EyeOff className="icono-pequeno" /> : <Eye className="icono-pequeno" />}
                    </button>
                  </div>
                </div>
                <Link to="/forgot-password" className="enlace-atenuado">
                  ¿Olvidaste tu contraseña?
                </Link>
                <button type="submit" className="boton-primario">Ingresar</button>
              </form>
            </>
          )}

          {/* ── REGISTRO ── */}
          {pestanaActiva === 'registrarUsuario' && (
            <>
              {errorRegistro && <div className="caja-error">{errorRegistro}</div>}
              {exitoRegistro && <div className="caja-exito">{exitoRegistro}</div>}
              <form onSubmit={procesarRegistro} className="formulario-pila">

                <div>
                  <label className="etiqueta-entrada">Nombre completo</label>
                  <input
                    type="text"
                    value={datosRegistro.nombre}
                    onChange={(e) => definirDatosRegistro({ ...datosRegistro, nombre: e.target.value })}
                    placeholder="Ej: Juan Carlos Pérez López"
                    className="campo-entrada"
                  />
                </div>

                <div>
                  <label className="etiqueta-entrada">Correo electrónico</label>
                  <input
                    type="email"
                    value={datosRegistro.correo}
                    onChange={(e) => definirDatosRegistro({ ...datosRegistro, correo: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className="campo-entrada"
                  />
                </div>

                <div className="fila-entrada">
                  <div className="fila-entrada__corta">
                    <label className="etiqueta-entrada">Tipo de documento</label>
                    <select
                      value={datosRegistro.tipoDocumento}
                      onChange={(e) => definirDatosRegistro({ ...datosRegistro, tipoDocumento: e.target.value })}
                      className="campo-entrada"
                    >
                      <option value="CC">C.C.</option>
                      <option value="CE">C.E.</option>
                      <option value="TI">T.I.</option>
                      <option value="PA">Pasaporte</option>
                    </select>
                  </div>
                  <div className="fila-entrada__larga">
                    <label className="etiqueta-entrada">Número de documento</label>
                    <input
                      type="text"
                      value={datosRegistro.numeroDocumento}
                      onChange={(e) => definirDatosRegistro({ ...datosRegistro, numeroDocumento: e.target.value.replace(/\D/g, '') })}
                      placeholder="Ej: 1234567890"
                      className="campo-entrada"
                      maxLength={12}
                    />
                  </div>
                </div>

                <div>
                  <label className="etiqueta-entrada">Contraseña</label>
                  <div className="contenedor-campo">
                    <input
                      type={mostrarContrasenaRegistro ? 'text' : 'password'}
                      value={datosRegistro.contrasena}
                      onChange={(e) => definirDatosRegistro({ ...datosRegistro, contrasena: e.target.value })}
                      placeholder="mínimo 6 caracteres"
                      className="campo-entrada"
                    />
                    <button
                      type="button"
                      onClick={() => definirMostrarContrasenaRegistro(!mostrarContrasenaRegistro)}
                      className="conmutador-visibilidad"
                    >
                      {mostrarContrasenaRegistro ? <EyeOff className="icono-pequeno" /> : <Eye className="icono-pequeno" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="etiqueta-entrada">Confirmar contraseña</label>
                  <input
                    type="password"
                    value={datosRegistro.confirmarContrasena}
                    onChange={(e) => definirDatosRegistro({ ...datosRegistro, confirmarContrasena: e.target.value })}
                    placeholder="••••••••"
                    className="campo-entrada"
                  />
                </div>

                <p className="indicacion-registro">
                  Tu número de documento será tu usuario para iniciar sesión.
                </p>

                <button type="submit" className="boton-primario">Crear cuenta</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
