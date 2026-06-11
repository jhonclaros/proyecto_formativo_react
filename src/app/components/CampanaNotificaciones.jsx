import { useState } from 'react'
import { Bell, X } from 'lucide-react'
import './CampanaNotificaciones.css'

export function CampanaNotificaciones({ notificaciones, alMarcarComoLeida }) {
  const [isOpen, setIsOpen] = useState(false)
  const unreadCount = notificaciones.filter(n => !n.read).length

  return (
    <div className="notif-root">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="notif-boton"
      >
        <Bell className="notif-icon" />
        {unreadCount > 0 && (
          <span className="notif-badge">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="notif-capa-superpuesta" onClick={() => setIsOpen(false)} />
          <div className="notif-panel">
            <div className="notif-header">
              <h3 className="notif-titulo">Notificaciones</h3>
              <button onClick={() => setIsOpen(false)} className="notif-close-boton">
                <X className="icon-small" />
              </button>
            </div>

            {notificaciones.length === 0 ? (
              <div className="notif-empty-state">
                <Bell className="icon-large" />
                <p>No hay notificaciones</p>
              </div>
            ) : (
              <div className="notif-list">
                {notificaciones.map((notification) => (
                  <div
                    key={notification.id}
                    className={`notif-item ${!notification.read ? 'notif-item--unread' : ''}`}
                    onClick={() => alMarcarComoLeida(notification.id)}
                  >
                    <p className="notif-message">{notification.message}</p>
                    <p className="notif-ts">
                      {notification.timestamp.toLocaleDateString('es-CO', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}