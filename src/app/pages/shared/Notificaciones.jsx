import { useState } from 'react'
import { Bell, Trash2, Check, CheckCheck } from 'lucide-react'
import { usarAplicacion } from '../../context/ContextoAplicacion'
import './Notificaciones.css'

export function Notificaciones() {
  const { notificaciones, marcarNotificacionComoLeida, eliminarNotificacion, eliminarTodasLasNotificaciones } = usarAplicacion()
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false)

  const unreadCount = notificaciones.filter(n => !n.read).length

  function handleMarkAllAsRead() {
    notificaciones.forEach(n => { if (!n.read) marcarNotificacionComoLeida(n.id) })
  }

  function handleDeleteAll() {
    eliminarTodasLasNotificaciones()
    setConfirmDeleteAll(false)
  }

  const sortedNotifications = [...notificaciones].sort((a, b) =>
    b.timestamp.getTime() - a.timestamp.getTime()
  )

  return (
    <div className="notificaciones-page">
      <div className="notificaciones-header">
        <div>
          <h2 className="notificaciones-header__title">Notificaciones</h2>
          <p className="notificaciones-header__subtitle">
            {unreadCount > 0
              ? `Tienes ${unreadCount} notificación${unreadCount !== 1 ? 'es' : ''} sin leer`
              : 'No tienes notificaciones sin leer'}
          </p>
        </div>
        <div className="acciones-notificacion">
          {unreadCount > 0 && (
            <button onClick={handleMarkAllAsRead} className="notification-boton notification-boton--secondary">
              <CheckCheck className="icono-boton" />
              Marcar todas como leídas
            </button>
          )}
          {notificaciones.length > 0 && (
            <button onClick={() => setConfirmDeleteAll(true)} className="notification-boton notification-boton--danger">
              <Trash2 className="icono-boton" />
              Eliminar todas
            </button>
          )}
        </div>
      </div>

      {notificaciones.length === 0 ? (
        <div className="notification-empty">
          <Bell />
          <h3>No hay notificaciones</h3>
          <p>Cuando recibas notificaciones, aparecerán aquí</p>
        </div>
      ) : (
        <div className="notification-tarjeta">
          {sortedNotifications.map((notification) => (
            <div key={notification.id} className={`item-notificacion ${!notification.read ? 'item-notificacion--unread' : ''}`}>
              <div className="item-notificacion__content">
                <p className="item-notificacion__message">{notification.message}</p>
                <p className="item-notificacion__timestamp">
                  {notification.timestamp.toLocaleDateString('es-CO', {
                    day: 'numeric', month: 'long', year: 'numeric',
                    hour: '2-digit', minute: '2-digit'
                  })}
                </p>
              </div>
              <div className="item-notificacion__actions">
                {!notification.read && (
                  <button onClick={() => marcarNotificacionComoLeida(notification.id)} className="notification-action" titulo="Marcar como leída">
                    <Check className="icono-boton" />
                  </button>
                )}
                <button onClick={() => eliminarNotificacion(notification.id)} className="notification-action" titulo="Eliminar">
                  <Trash2 className="icono-boton" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmDeleteAll && (
        <div className="modal-backdrop">
          <div className="confirm-modal">
            <div className="confirm-modal__header">
              <Trash2 className="icono-boton" />
              <h3 className="confirm-modal__title">Eliminar todas las notificaciones</h3>
            </div>
            <p className="confirm-modal__text">¿Estás seguro? Esta acción no se puede deshacer.</p>
            <div className="confirm-modal__actions">
              <button onClick={() => setConfirmDeleteAll(false)} className="btn btn--secondary">Cancelar</button>
              <button onClick={handleDeleteAll} className="btn btn--danger">Eliminar todas</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
