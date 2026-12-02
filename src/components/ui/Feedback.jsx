import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react'
import { useUI } from '../../context/UIContext'

const ALERT_ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

export function Alert({ variant = 'info', title, children, dismissible = false, onDismiss, className = '' }) {
  const Icon = ALERT_ICONS[variant] || Info
  return (
    <div className={`alert alert-${variant} ${className}`.trim()} role={variant === 'error' ? 'alert' : 'status'}>
      <Icon size={18} />
      <div className="alert-content">
        {title && <div className="alert-title">{title}</div>}
        {children}
      </div>
      {dismissible && (
        <button type="button" className="btn btn-icon" aria-label="Dismiss alert" onClick={onDismiss}>
          <X size={16} />
        </button>
      )}
    </div>
  )
}

export function Progress({ value = 0, variant = 'primary', showLabel = false }) {
  const safe = Math.max(0, Math.min(100, value))
  return (
    <div className="flex flex-col gap-2">
      {showLabel && (
        <div className="flex justify-between text-xs text-muted">
          <span>Progress</span><span className="fw-600">{safe}%</span>
        </div>
      )}
      <div className={`progress ${variant !== 'primary' ? `progress-${variant}` : ''}`} role="progressbar" aria-valuenow={safe} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar" style={{ width: `${safe}%` }} />
      </div>
    </div>
  )
}

export function Skeleton({ width, height = 14, radius, className = '' }) {
  return (
    <span
      className={`skeleton ${className}`.trim()}
      style={{ width: width || '100%', height, borderRadius: radius, display: 'block' }}
      aria-hidden="true"
    />
  )
}

export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="card" style={{ padding: 20 }}>
      <Skeleton width="45%" height={18} />
      <div className="flex flex-col gap-2 mt-3">
        {Array.from({ length: lines }).map((_, i) => <Skeleton key={i} width={i === lines - 1 ? '65%' : '100%'} />)}
      </div>
    </div>
  )
}

export function EmptyState({ icon: Icon, title = 'Nothing here yet', description, action, onAction }) {
  return (
    <div className="empty-state">
      {Icon && <span className="empty-icon"><Icon size={26} /></span>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action && <button type="button" className="btn btn-primary btn-sm" onClick={onAction}>{action}</button>}
    </div>
  )
}

export function ToastStack() {
  const { toasts, removeToast } = useUI()
  if (!toasts.length) return null
  return (
    <div className="toast-stack" aria-live="polite" aria-label="Notifications">
      {toasts.map((item) => {
        const Icon = ALERT_ICONS[item.type] || CheckCircle2
        return (
          <div key={item.id} className={`toast toast-${item.type}`} role="status">
            <Icon size={18} color={`var(--${item.type === 'error' ? 'danger' : item.type === 'warning' ? 'warning' : item.type === 'info' ? 'info' : 'success'})`} />
            <div className="flex-1 min-w-0">
              {item.title && <div className="toast-title">{item.title}</div>}
              <div className="toast-message">{item.message}</div>
            </div>
            <button type="button" className="btn btn-icon btn-sm" aria-label="Dismiss notification" onClick={() => removeToast(item.id)}>
              <X size={15} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
