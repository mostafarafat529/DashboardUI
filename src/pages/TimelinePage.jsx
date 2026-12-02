import { useMemo, useState } from 'react'
import { Bell, CreditCard, History, Package, Settings2, UserRound } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader, Segmented, Timeline } from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { activities, timelineItems } from '../data/mockData'

const FILTERS = [
  { value: 'all', label: 'All events' },
  { value: 'order', label: 'Orders' },
  { value: 'payment', label: 'Payments' },
  { value: 'user', label: 'Users' },
  { value: 'system', label: 'System' },
]

const ICONS = { package: Package, payment: CreditCard, edit: Settings2, user: UserRound, alert: Bell, report: History }

export function TimelinePage() {
  const [filter, setFilter] = useState('all')
  const filtered = useMemo(() => {
    if (filter === 'all') return timelineItems
    const typeMap = { order: 'package', payment: 'payment', user: 'user', system: 'report' }
    return timelineItems.filter((item) => item.icon === typeMap[filter])
  }, [filter])

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="Insights" title="Timeline" icon={History}
        description="A chronological view of orders, payments and system events."
        breadcrumb="Timeline" count={timelineItems.length}
        actions={<Segmented size="sm" value={filter} onChange={setFilter} options={FILTERS} />}
      />

      <div className="grid grid-main">
        <Card>
          <CardHeader title="Activity timeline" subtitle={`${filtered.length} event${filtered.length === 1 ? '' : 's'} in this view`} />
          <CardBody>
            {filtered.length > 0 ? <Timeline items={filtered} /> : (
              <div className="empty-state" style={{ padding: 48 }}>
                <h3>No events in this category</h3>
                <p>Choose another filter to see more activity.</p>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Event summary" subtitle="Activity by type" />
          <CardBody className="flex flex-col gap-4">
            {[
              { label: 'Orders', count: activities.filter((a) => a.type === 'order').length, color: 'var(--primary)' },
              { label: 'Payments', count: activities.filter((a) => a.type === 'payment').length, color: 'var(--success)' },
              { label: 'Users', count: activities.filter((a) => a.type === 'user').length, color: 'var(--info)' },
              { label: 'System', count: activities.filter((a) => a.type === 'system' || a.type === 'warning' || a.type === 'error').length, color: 'var(--warning)' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="legend-swatch" style={{ background: item.color }} />
                <span className="flex-1 text-sm">{item.label}</span>
                <Badge variant="neutral">{item.count}</Badge>
              </div>
            ))}
            <div className="divider" />
            <div className="flex flex-col gap-3">
              <h4 className="text-sm">Recent highlights</h4>
              {activities.slice(0, 3).map((item) => {
                const Icon = ICONS[item.type] || History
                return (
                  <div key={item.id} className="flex items-start gap-3">
                    <span className="stat-icon" style={{ width: 32, height: 32, background: 'var(--surface-2)', color: 'var(--primary)' }}><Icon size={15} /></span>
                    <div className="min-w-0"><div className="text-sm fw-600">{item.title}</div><div className="text-xs text-muted">{item.time}</div></div>
                  </div>
                )
              })}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
