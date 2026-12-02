import { useMemo, useState } from 'react'
import { Activity, CheckCircle2, CreditCard, Package, ShieldAlert, UserPlus } from 'lucide-react'
import { Badge, Button, Card, CardHeader, EmptyState, SearchInput, Select } from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { activities } from '../data/mockData'
import { useUI } from '../context/UIContext'

const ICONS = {
  order: Package, payment: CreditCard, user: UserPlus, warning: ShieldAlert, system: Activity, error: ShieldAlert,
}

const VARIANTS = {
  success: 'success', warning: 'warning', danger: 'danger', '': 'info',
}

export function ActivityPage() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('all')
  const { toast } = useUI()

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return activities.filter((item) =>
      (type === 'all' || item.type === type) &&
      (!term || `${item.title} ${item.description}`.toLowerCase().includes(term))
    )
  }, [query, type])

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="Insights" title="Activity Logs" icon={Activity}
        description="A complete audit trail of everything happening in your workspace."
        breadcrumb="Activity Logs" count={activities.length}
        actions={<Button variant="outline" onClick={() => toast('Full log export queued', 'info')}>Export log</Button>}
      />

      <Card>
        <CardHeader title="Recent activity" subtitle="Filter by event type or search the log" />
        <div className="table-toolbar">
          <div style={{ width: 'min(320px, 100%)' }}>
            <SearchInput value={query} onChange={setQuery} placeholder="Search activity…" onClear={() => setQuery('')} />
          </div>
          <div style={{ width: 170 }}>
            <Select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter activity type"
              options={[
                { value: 'all', label: 'All types' },
                { value: 'order', label: 'Orders' },
                { value: 'payment', label: 'Payments' },
                { value: 'user', label: 'Users' },
                { value: 'warning', label: 'Warnings' },
                { value: 'system', label: 'System' },
                { value: 'error', label: 'Errors' },
              ]} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Activity} title="No activity found" description="Try a different search or filter." action="Reset filters" onAction={() => { setQuery(''); setType('all') }} />
        ) : (
          <div className="activity-list">
            {filtered.map((item) => {
              const Icon = ICONS[item.type] || Activity
              return (
                <div className="activity-row" key={item.id}>
                  <span className="activity-icon" style={{ color: `var(--${item.variant || 'primary'})`, background: `color-mix(in srgb, var(--${item.variant || 'primary'}) 12%, transparent)` }}>
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="fw-600" style={{ fontSize: 13.5 }}>{item.title}</div>
                    <div className="text-xs text-muted">{item.description}</div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-xs text-subtle">{item.time}</span>
                    <Badge variant={VARIANTS[item.variant] || 'info'}>{item.type}</Badge>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}
