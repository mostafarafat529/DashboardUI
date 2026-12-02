import { useId, useState } from 'react'
import { Check, ChevronDown, Eye, EyeOff, Search, UploadCloud, X } from 'lucide-react'

export function Field({ label, hint, error, required, htmlFor, children, className = '' }) {
  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label className="field-label" htmlFor={htmlFor}>
          {label}{required && <span style={{ color: 'var(--danger)' }}> *</span>}
        </label>
      )}
      {children}
      {error ? <span className="field-error" role="alert">{error}</span> : hint ? <span className="field-hint">{hint}</span> : null}
    </div>
  )
}

export function Input({ icon, suffix, error, className = '', ...props }) {
  const id = useId()
  return (
    <div className={`input-wrap ${icon ? 'has-icon' : ''} ${suffix ? 'has-suffix' : ''}`}>
      {icon && <span aria-hidden="true">{icon}</span>}
      <input id={props.id || id} className={`input ${error ? 'input-error' : ''} ${className}`.trim()} {...props} />
      {suffix && <span className="input-suffix">{suffix}</span>}
    </div>
  )
}

export function Textarea({ error, className = '', ...props }) {
  return <textarea className={`textarea ${error ? 'input-error' : ''} ${className}`.trim()} {...props} />
}

export function Select({ options = [], placeholder, className = '', ...props }) {
  const normalized = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
  return (
    <div className="select-wrap">
      <select className={`select ${className}`.trim()} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {normalized.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      <ChevronDown size={16} aria-hidden="true" />
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Search…', onClear, className = '', ...props }) {
  return (
    <div className={`input-wrap has-icon ${className}`.trim()}>
      <Search size={16} aria-hidden="true" />
      <input
        className="input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        {...props}
      />
      {onClear && value && (
        <span className="input-suffix">
          <button type="button" className="btn btn-icon btn-sm" aria-label="Clear search" onClick={onClear}>
            <X size={15} />
          </button>
        </span>
      )}
    </div>
  )
}

export function PasswordInput({ className = '', ...props }) {
  const [visible, setVisible] = useState(false)
  return (
    <div className={`input-wrap has-suffix ${className}`.trim()}>
      <input className="input" type={visible ? 'text' : 'password'} {...props} />
      <span className="input-suffix">
        <button
          type="button"
          className="btn btn-icon btn-sm"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </span>
    </div>
  )
}

export function Checkbox({ label, className = '', ...props }) {
  const id = useId()
  return (
    <label className={`checkbox ${className}`.trim()} htmlFor={props.id || id}>
      <input id={props.id || id} type="checkbox" {...props} />
      <span className="control"><Check size={13} strokeWidth={3} /></span>
      {label && <span>{label}</span>}
    </label>
  )
}

export function Radio({ label, className = '', ...props }) {
  const id = useId()
  return (
    <label className={`radio ${className}`.trim()} htmlFor={props.id || id}>
      <input id={props.id || id} type="radio" {...props} />
      <span className="control" />
      {label && <span>{label}</span>}
    </label>
  )
}

export function Switch({ label, description, className = '', ...props }) {
  const id = useId()
  return (
    <label className={`switch ${className}`.trim()} htmlFor={props.id || id}>
      <input id={props.id || id} type="checkbox" role="switch" {...props} />
      <span className="track" />
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>}
          {description && <span className="field-hint">{description}</span>}
        </span>
      )}
    </label>
  )
}

export function FileUpload({ onFiles, accept, multiple = false, title = 'Drop files here or click to browse', hint = 'PNG, JPG or PDF up to 10 MB' }) {
  const [dragging, setDragging] = useState(false)
  const handle = (files) => {
    if (!files?.length) return
    onFiles?.(multiple ? Array.from(files) : [files[0]])
  }
  return (
    <div
      className={`file-upload ${dragging ? 'dragging' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files) }}
    >
      <UploadCloud size={26} />
      <div style={{ fontWeight: 600, fontSize: 13 }}>{title}</div>
      <div className="field-hint">{hint}</div>
      <input type="file" accept={accept} multiple={multiple} onChange={(e) => handle(e.target.files)} aria-label={title} />
    </div>
  )
}

export function Segmented({ options = [], value, onChange, size = 'md' }) {
  const normalized = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
  return (
    <div className="segmented" role="group" aria-label="Segmented control">
      {normalized.map((option) => (
        <button
          key={option.value}
          type="button"
          className={value === option.value ? 'active' : ''}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          style={size === 'sm' ? { padding: '5px 10px', fontSize: 12 } : undefined}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
