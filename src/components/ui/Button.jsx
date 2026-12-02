import { createElement } from 'react'

export function Spinner({ size = 'md', className = '' }) {
  return (
    <span
      className={`spinner ${size !== 'md' ? `spinner-${size}` : ''} ${className}`.trim()}
      role="status"
      aria-label="Loading"
    />
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  shape,
  loading = false,
  disabled = false,
  icon,
  iconRight,
  children,
  className = '',
  as = 'button',
  type = 'button',
  ...props
}) {
  const classes = [
    'btn',
    `btn-${variant}`,
    size !== 'md' && `btn-${size}`,
    shape && `btn-${shape}`,
    loading && 'btn-loading',
    className,
  ].filter(Boolean).join(' ')

  const elementProps = as === 'button'
    ? { type, disabled: disabled || loading, ...props }
    : { ...props }

  return createElement(
    as,
    { className: classes, ...elementProps },
    loading && <Spinner size="sm" />,
    icon ? <span className="inline-flex">{icon}</span> : null,
    children,
    iconRight ? <span className="inline-flex">{iconRight}</span> : null
  )
}

export function IconButton({ label, icon, variant = 'ghost', size = 'md', className = '', ...props }) {
  return (
    <Button
      variant={variant}
      size={size}
      shape="icon"
      aria-label={label}
      title={label}
      className={className}
      {...props}
    >
      {icon}
    </Button>
  )
}
