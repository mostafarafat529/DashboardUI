import { Breadcrumbs } from '../ui'

export function PageHeader({ eyebrow, title, description, actions, breadcrumbs }) {
  return (
    <div className="page-header">
      <div className="min-w-0">
        {breadcrumbs && <div className="mb-2"><Breadcrumbs items={breadcrumbs} /></div>}
        {eyebrow && <div className="page-eyebrow">{eyebrow}</div>}
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-desc">{description}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  )
}
