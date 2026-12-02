import { Badge, Breadcrumbs } from '../ui'

export function ManagementHeader({
  eyebrow, title, description, icon: Icon, count, breadcrumb, actions,
}) {
  return (
    <div className="mgmt-header">
      <div className="mgmt-header-main">
        {breadcrumb && (
          <div className="mb-3">
            <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: breadcrumb }]} />
          </div>
        )}
        <div className="mgmt-eyebrow">
          {Icon && (
            <span className="mgmt-icon">
              <Icon size={17} />
            </span>
          )}
          {eyebrow}
        </div>
        <h1 className="mgmt-title">{title}</h1>
        <p className="mgmt-desc">{description}</p>
      </div>
      <div className="mgmt-header-side">
        {count !== undefined && <Badge variant="primary">{count} total</Badge>}
        {actions && <div className="mgmt-actions">{actions}</div>}
      </div>
    </div>
  )
}
