import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AlertTriangle, X } from 'lucide-react'
import { useClickOutside } from '../../hooks/useClickOutside'
import { Button } from './Button'

function useOverlay(open, onClose) {
  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => { if (event.key === 'Escape') onClose?.() }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])
}

export function Modal({ open, onClose, title, subtitle, icon, children, footer, size = 'md', className = '' }) {
  useOverlay(open, onClose)
  if (!open) return null

  return createPortal(
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.() }}>
      <div className={`modal ${size !== 'md' ? `modal-${size}` : ''} ${className}`.trim()} role="dialog" aria-modal="true" aria-label={title}>
        {(title || icon) && (
          <div className="modal-header">
            <div className="flex items-start gap-3 min-w-0">
              {icon}
              <div className="min-w-0">
                {title && <h2 className="card-title">{title}</h2>}
                {subtitle && <p className="card-subtitle">{subtitle}</p>}
              </div>
            </div>
            <Button variant="ghost" shape="icon" size="sm" aria-label="Close dialog" onClick={onClose}><X size={18} /></Button>
          </div>
        )}
        {children && <div className="modal-body">{children}</div>}
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body
  )
}

export function ConfirmDialog({
  open, onClose, onConfirm,
  title = 'Are you sure?', message = 'This action cannot be undone.',
  confirmLabel = 'Confirm', cancelLabel = 'Cancel', variant = 'danger', loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      icon={variant === 'danger' ? <span className="modal-icon"><AlertTriangle size={20} /></span> : undefined}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>{cancelLabel}</Button>
          <Button variant={variant} loading={loading} onClick={onConfirm}>{confirmLabel}</Button>
        </>
      }
    >
      <p style={{ fontSize: 13.5, lineHeight: 1.7 }}>{message}</p>
    </Modal>
  )
}

export function Drawer({ open, onClose, title, subtitle, children, footer, side = 'right' }) {
  useOverlay(open, onClose)
  if (!open) return null
  return createPortal(
    <>
      <div className="drawer-overlay" onMouseDown={onClose} />
      <aside className={`drawer ${side === 'left' ? 'drawer-left' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="drawer-header">
          <div className="min-w-0">
            {title && <h2 className="card-title">{title}</h2>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          <Button variant="ghost" shape="icon" size="sm" aria-label="Close panel" onClick={onClose}><X size={18} /></Button>
        </div>
        <div className="drawer-body">{children}</div>
        {footer && <div className="drawer-footer">{footer}</div>}
      </aside>
    </>,
    document.body
  )
}

export function Dropdown({ trigger, children, align = 'right', className = '' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, close, open)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => { if (event.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  return (
    <div className={`dropdown ${className}`.trim()} ref={ref}>
      {typeof trigger === 'function' ? trigger({ open, toggle: () => setOpen((v) => !v), close }) : (
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>{trigger}</button>
      )}
      {open && (
        <div className={`dropdown-menu ${align === 'left' ? 'left' : ''}`} role="menu">
          {typeof children === 'function' ? children({ close }) : children}
        </div>
      )}
    </div>
  )
}
