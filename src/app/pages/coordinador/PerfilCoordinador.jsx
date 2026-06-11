import { useState } from 'react'
import { Save, Lock } from 'lucide-react'
import { toast } from 'sonner'
import './PerfilCoordinador.css'

export function PerfilCoordinador() {
  const [profileData, setProfileData] = useState({
    name: 'María García',
    correoElectronico: 'coordinador@sena.edu.co',
    area: 'Coordinación Académica',
    center: 'Centro de Servicios y Gestión Empresarial',
    phone: '3009876543'
  })

  const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' })

  function handleProfileSave() {
    toast.success('Perfil actualizado correctamente')
  }

  function handlePasswordChange() {
    if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
      toast.error('Todos los campos de contraseña son obligatorios')
      return
    }
    if (passwordData.new !== passwordData.confirm) {
      toast.error('Las contraseñas nuevas no coinciden')
      return
    }
    if (passwordData.new.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres')
      return
    }
    toast.success('Contraseña actualizada correctamente')
    setPasswordData({ current: '', new: '', confirm: '' })
  }

  return (
    <div className="pagina-perfil">
      <div className="tarjeta">
        <h2 className="tarjeta-titulo">Mi Perfil</h2>
        <p className="tarjeta-subtitle">Administra tu información personal y configuración de cuenta</p>
      </div>

      <div className="tarjeta">
        <h3 className="tarjeta-titulo">Información Personal</h3>
        <div className="cuadricula-formulario">
          <div className="grupo-formulario">
            <label>Nombre Completo</label>
            <input type="text" value={profileData.name} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              className="entrada-formulario" />
          </div>
          <div className="grupo-formulario">
            <label>Correo Electrónico</label>
            <input type="correoElectronico" value={profileData.correoElectronico} readOnly className="entrada-formulario" />
            <p className="carga-archivo-ayuda">El correo no se puede modificar</p>
          </div>
          <div className="grupo-formulario">
            <label>Área</label>
            <input type="text" value={profileData.area} onChange={(e) => setProfileData({ ...profileData, area: e.target.value })}
              className="entrada-formulario" />
          </div>
          <div className="grupo-formulario">
            <label>Centro de Formación</label>
            <input type="text" value={profileData.center} onChange={(e) => setProfileData({ ...profileData, center: e.target.value })}
              className="entrada-formulario" />
          </div>
          <div className="grupo-formulario full-width">
            <label>Teléfono</label>
            <input type="tel" value={profileData.phone} onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
              className="entrada-formulario" />
          </div>
        </div>
        <div className="acciones-formulario">
          <button onClick={handleProfileSave} className="btn btn-primary">
            <Save className="icon-small" /> Guardar Cambios
          </button>
        </div>
      </div>

      <div className="tarjeta">
        <div className="password-row">
          <Lock className="icon-small icon-muted" />
          <h3 className="tarjeta-titulo">Cambiar Contraseña</h3>
        </div>
        <div className="form-stack">
          {[['current','Contraseña Actual'],['new','Nueva Contraseña'],['confirm','Confirmar Nueva Contraseña']].map(([key, etiqueta]) => (
            <div key={key} className="grupo-formulario">
              <label>{etiqueta}</label>
              <input type="password" value={passwordData[key]} onChange={(e) => setPasswordData({ ...passwordData, [key]: e.target.value })}
                placeholder="••••••••"
                className="entrada-formulario" />
            </div>
          ))}
        </div>
        <div className="acciones-formulario">
          <button onClick={handlePasswordChange} className="btn btn-secondary">
            <Lock className="icon-small" /> Actualizar Contraseña
          </button>
        </div>
      </div>
    </div>
  )
}