export function Card({ children, className = '', hover = false, interactive = false, ...props }) {
  return (
    <div
      className={`card ${hover ? 'card-hover' : ''} ${interactive ? 'card-interactive' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, action, children, className = '' }) {
  return (
    <div className={`card-header ${className}`.trim()}>
      <div className="min-w-0">
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {children}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  )
}

export function CardBody({ children, className = '', ...props }) {
  return <div className={`card-body ${className}`.trim()} {...props}>{children}</div>
}

export function CardFooter({ children, className = '' }) {
  return <div className={`card-footer ${className}`.trim()}>{children}</div>
}
