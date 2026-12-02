import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, ChevronRight as Crumb, MoreHorizontal } from 'lucide-react'

export function Tabs({ items = [], value, onChange, variant = 'line', className = '' }) {
  const [internal, setInternal] = useState(items[0]?.value)
  const active = value ?? internal
  const select = (next) => {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }
  const activeItem = items.find((item) => item.value === active)

  return (
    <div className={className}>
      <div className={`tabs ${variant === 'pill' ? 'tabs-pill' : ''}`} role="tablist">
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active === item.value}
            className={`tab ${active === item.value ? 'active' : ''}`}
            onClick={() => select(item.value)}
          >
            {item.icon}
            {item.label}
            {item.count !== undefined && <span className="badge badge-neutral">{item.count}</span>}
          </button>
        ))}
      </div>
      {activeItem?.content != null && (
        <div role="tabpanel" style={{ paddingTop: 18 }}>{activeItem.content}</div>
      )}
    </div>
  )
}

function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = new Set([1, total, current - 1, current, current + 1])
  if (current <= 3) [2, 3, 4].forEach((p) => pages.add(p))
  if (current >= total - 2) [total - 1, total - 2, total - 3].forEach((p) => pages.add(p))
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const out = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(`gap-${i}`)
    out.push(p)
  })
  return out
}

export function Pagination({ page = 1, pageSize = 10, total = 0, onPageChange, showInfo = true }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(total, page * pageSize)
  const go = (next) => {
    if (next < 1 || next > pages || next === page) return
    onPageChange(next)
  }

  return (
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <div className="pagination">
        <button type="button" aria-label="Previous page" onClick={() => go(page - 1)} disabled={page <= 1}><ChevronLeft size={16} /></button>
        {pageList(page, pages).map((item) => typeof item === 'number' ? (
          <button key={item} type="button" className={item === page ? 'active' : ''} aria-current={item === page ? 'page' : undefined} onClick={() => go(item)}>{item}</button>
        ) : <span key={item} className="pagination-ellipsis"><MoreHorizontal size={15} /></span>)}
        <button type="button" aria-label="Next page" onClick={() => go(page + 1)} disabled={page >= pages}><ChevronRight size={16} /></button>
      </div>
      {showInfo && <span className="text-xs text-muted">Showing {from}–{to} of {total}</span>}
    </div>
  )
}

export function Breadcrumbs({ items = [] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
          {index > 0 && <Crumb size={13} />}
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span className="current" aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  )
}

export function Stepper({ steps = [], current = 0, onStepClick }) {
  return (
    <div className="stepper" aria-label="Progress">
      {steps.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'active' : ''
        return (
          <div key={step.label} className={`stepper-step ${state}`}>
            <button
              type="button"
              className="stepper-circle"
              onClick={() => onStepClick?.(index)}
              aria-current={index === current ? 'step' : undefined}
              aria-label={step.label}
            >
              {index < current ? <Check size={16} /> : index + 1}
            </button>
            <span className="stepper-label">{step.label}</span>
            {step.description && <span className="field-hint">{step.description}</span>}
          </div>
        )
      })}
    </div>
  )
}
