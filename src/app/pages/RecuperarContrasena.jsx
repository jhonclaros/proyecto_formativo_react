import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import './RecuperarContrasena.css'

export function RecuperarContrasena() {
  const [correoElectronico, definirCorreoElectronico] = useState('')
  const [enviado, definirEnviado] = useState(false)

  function procesarEnvio(e) {
    e.preventDefault()
    if (correoElectronico) definirEnviado(true)
  }

  return (
    <div className="pagina-recuperar-contrasena">
      <div className="contenedor-recuperar-contrasena">
        <div className="marca-recuperar-contrasena">
          <div className="brand-badge">
            <span>S</span>
          </div>
          <h1 className="forgot-password-titulo">STIMI</h1>
        </div>

        <div className="forgot-password-tarjeta">
          {!enviado ? (
            <>
              <h2>Recuperar Contraseña</h2>
              <p>Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.</p>
              <form onSubmit={procesarEnvio} className="form-stack">
                <div className="grupo-formulario">
                  <label>Correo electrónico</label>
                  <input
                    type="email"
                    value={correoElectronico}
                    onChange={(e) => definirCorreoElectronico(e.target.value)}
                    placeholder="ejemplo@sena.edu.co"
                    required
                    className="input"
                  />
                </div>
                <button type="submit" className="boton">Enviar Enlace</button>
              </form>
              <Link to="/iniciarSesion" className="enlace-recuperar-contrasena">
                <ArrowLeft className="icono-enlace" />
                Volver al inicio de sesión
              </Link>
            </>
          ) : (
            <div className="estado-exito">
              <CheckCircle className="icono-exito" />
              <h2>Enlace Enviado</h2>
              <p>Hemos enviado un enlace de recuperación a <strong>{correoElectronico}</strong></p>
              <p>El enlace expirará en 30 minutos.</p>
              <Link to="/iniciarSesion" className="enlace-recuperar-contrasena">
                <ArrowLeft className="icono-enlace" />
                Volver al inicio de sesión
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
