import { useState } from 'react'
import { Save, Lock } from 'lucide-react'
import { toast } from 'sonner'
import './PerfilInstructor.css'

export function PerfilInstructor() {
  const [profileData, setProfileData] = useState({
    name: 'Juan Pérez',
    correoElectronico: 'instructor@sena.edu.co',
    area: 'Tecnologías de la Información',
    center: 'Centro de Servicios y Gestión Empresarial',
    phone: '3001234567'
  })

  const [passwordData, setPasswordData] = useState({
    current: '', new: '', confirm: ''
  })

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
      <div className="profile-tarjeta">
        <h2>Mi Perfil</h2>
        <p>Administra tu información personal y configuración de cuenta</p>
      </div>

      <div className="profile-tarjeta">
        <h3>Información Personal</h3>
        <div className="cuadricula-perfil">
          <div className="profile-field">
            <label>Nombre Completo</label>
            <input type="text" value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              className="input"
            />
          </div>
          <div className="profile-field">
            <label>Correo Electrónico</label>
            <input type="correoElectronico" value={profileData.correoElectronico} readOnly
              className="input input--readonly"
            />
            <p className="input-hint">El correo no se puede modificar</p>
          </div>
          <div className="profile-field">
            <label>Área de Formación</label>
            <input type="text" value={profileData.area}
              onChange={(e) => setProfileData({ ...profileData, area: e.target.value })}
              className="input"
            />
          </div>
          <div className="profile-field">
            <label>Centro de Formación</label>
            <input type="text" value={profileData.center}
              onChange={(e) => setProfileData({ ...profileData, center: e.target.value })}
              className="input"
            />
          </div>
          <div className="profile-field profile-field--full">
            <label>Teléfono</label>
            <input type="tel" value={profileData.phone}
              onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
              className="input"
            />
          </div>
        </div>
        <div className="profile-actions">
          <button onClick={handleProfileSave} className="boton">
            <Save className="icono-boton" />
            Guardar Cambios
          </button>
        </div>
      </div>

      <div className="profile-tarjeta password-tarjeta">
        <div className="password-header">
          <Lock className="password-icon" />
          <h3>Cambiar Contraseña</h3>
        </div>
        <div className="password-row">
          <div className="profile-field">
            <label>Contraseña Actual</label>
            <input type="password" value={passwordData.current}
              onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
              placeholder="••••••••"
              className="input"
            />
          </div>
          <div className="profile-field">
            <label>Nueva Contraseña</label>
            <input type="password" value={passwordData.new}
              onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
              placeholder="••••••••"
              className="input"
            />
          </div>
          <div className="profile-field">
            <label>Confirmar Nueva Contraseña</label>
            <input type="password" value={passwordData.confirm}
              onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
              placeholder="••••••••"
              className="input"
            />
          </div>
        </div>
        <div className="password-actions">
          <button onClick={handlePasswordChange} className="boton">
            <Lock className="icono-boton" />
            Actualizar Contraseña
          </button>
        </div>
      </div>
    </div>
  )
}
