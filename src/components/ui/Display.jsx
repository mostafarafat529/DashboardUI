import { useState } from 'react'
import { Bell, CheckCheck, Clock3, CreditCard, ShoppingBag, Star, Trash2, UserPlus } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { Button } from './Button'

export function Tooltip({ label, children, placement = 'top' }) {
  return (
    <span className="tooltip-wrap" tabIndex={0} aria-label={label}>
      {children}
      <span className={`tooltip ${placement === 'bottom' ? 'tooltip-bottom' : ''}`} role="tooltip">{label}</span>
    </span>
  )
}

export function Accordion({ items = [], allowMultiple = false, defaultOpen = 0 }) {
  const [open, setOpen] = useState(() => (defaultOpen == null ? [] : [defaultOpen]))
  const toggle = (index) => setOpen((current) => {
    if (current.includes(index)) return current.filter((i) => i !== index)
    return allowMultiple ? [...current, index] : [index]
  })

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div key={item.title} className={`accordion-item ${open.includes(index) ? 'open' : ''}`}>
          <button type="button" className="accordion-trigger" aria-expanded={open.includes(index)} onClick={() => toggle(index)}>
            <span className="inline-flex items-center gap-3">
              {item.icon}
              {item.title}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          {open.includes(index) && <div className="accordion-panel">{item.content}</div>}
        </div>
      ))}
    </div>
  )
}

export function Timeline({ items = [] }) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <div className="timeline-item" key={item.id ?? index}>
          <span className={`timeline-dot ${item.variant || ''}`} />
          <div className="timeline-time">{item.time}</div>
          <div className="timeline-title">{item.title}</div>
          {item.description && <div className="timeline-desc">{item.description}</div>}
        </div>
      ))}
    </div>
  )
}

export function Rating({ value = 0, onChange, max = 5, readOnly = false, size = 18 }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="rating" role="group" aria-label={`Rating: ${value} out of ${max}`}>
      {Array.from({ length: max }).map((_, index) => {
        const star = index + 1
        const filled = star <= (hover || value)
        const content = <Star size={size} fill={filled ? 'currentColor' : 'none'} className={filled ? '' : 'star-off'} />
        return readOnly ? (
          <span key={star}>{content}</span>
        ) : (
          <button
            key={star}
            type="button"
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onFocus={() => setHover(star)}
            onBlur={() => setHover(0)}
            onClick={() => onChange?.(star)}
          >
            {content}
          </button>
        )
      })}
    </div>
  )
}

const NOTIF_ICONS = { order: ShoppingBag, payment: CreditCard, user: UserPlus, system: Bell }

export function NotificationList({ limit, showActions = true, onItemClick }) {
  const { notifications, unreadCount, markRead, markAllRead, removeNotification } = useUI()
  const items = limit ? notifications.slice(0, limit) : notifications

  return (
    <div>
      {showActions && (
        <div className="notif-head">
          <div>
            <strong style={{ fontSize: 14 }}>Notifications</strong>
            {unreadCount > 0 && <span className="badge badge-primary ml-2">{unreadCount} new</span>}
          </div>
          <Button variant="ghost" size="sm" icon={<CheckCheck size={15} />} onClick={markAllRead} disabled={!unreadCount}>
            Mark all read
          </Button>
        </div>
      )}
      {items.length === 0 ? (
        <div className="empty-state" style={{ padding: 36 }}>
          <span className="empty-icon"><Bell size={22} /></span>
          <h3>You're all caught up</h3>
          <p>New notifications will appear here.</p>
        </div>
      ) : (
        <div className="notif-list">
          {items.map((item) => {
            const Icon = NOTIF_ICONS[item.type] || Bell
            return (
              <div key={item.id} className={`notification-item ${item.unread ? 'unread' : ''}`}>
                <span className="notification-dot" style={{ background: item.unread ? 'var(--primary)' : 'transparent' }} />
                <span className="avatar avatar-sm" style={{ background: 'var(--surface-3)', color: 'var(--primary)' }}><Icon size={16} /></span>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    className="notification-title text-left"
                    style={{ display: 'block', width: '100%' }}
                    onClick={() => { markRead(item.id); onItemClick?.(item) }}
                  >
                    {item.title}
                  </button>
                  <div className="notification-text">{item.message}</div>
                  <div className="notification-time inline-flex items-center gap-1 mt-1"><Clock3 size={11} />{item.time}</div>
                </div>
                <Button variant="ghost" size="sm" shape="icon" aria-label="Delete notification" onClick={() => removeNotification(item.id)}>
                  <Trash2 size={14} />
                </Button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
