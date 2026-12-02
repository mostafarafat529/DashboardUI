import { useMemo, useState } from 'react'
import { CheckCircle2, Clock3, DollarSign, Eye, Package, ShoppingCart, Truck, XCircle } from 'lucide-react'
import { Badge, Button, Card, DataTable, Drawer, Select } from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { orders as initialOrders } from '../data/mockData'
import { useUI } from '../context/UIContext'

const STATUS_META = {
  completed: { variant: 'success', icon: CheckCircle2 },
  processing: { variant: 'warning', icon: Clock3 },
  shipped: { variant: 'info', icon: Truck },
  cancelled: { variant: 'danger', icon: XCircle },
}

export function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders)
  const [status, setStatus] = useState('all')
  const [viewing, setViewing] = useState(null)
  const { toast } = useUI()

  const filtered = useMemo(
    () => status === 'all' ? orders : orders.filter((o) => o.status === status),
    [orders, status]
  )

  const stats = useMemo(() => [
    { label: 'Total orders', value: orders.length, icon: ShoppingCart, color: 'var(--primary)' },
    { label: 'Completed', value: orders.filter((o) => o.status === 'completed').length, icon: CheckCircle2, color: 'var(--success)' },
    { label: 'In transit', value: orders.filter((o) => o.status === 'shipped').length, icon: Truck, color: 'var(--info)' },
    { label: 'Revenue', value: `$${orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.amount, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`, icon: DollarSign, color: 'var(--secondary)' },
  ], [orders])

  const updateStatus = (id, next) => {
    setOrders((list) => list.map((o) => o.id === id ? { ...o, status: next } : o))
    setViewing((current) => current?.id === id ? { ...current, status: next } : current)
    toast(`Order ${id} marked as ${next}`, 'success')
  }

  const columns = [
    { key: 'id', header: 'Order', render: (row) => <span className="fw-600 mono">{row.id}</span> },
    { key: 'customer', header: 'Customer', render: (row) => <div><div className="cell-strong">{row.customer}</div><div className="text-xs text-muted">{row.product}</div></div> },
    { key: 'date', header: 'Date', render: (row) => <span className="text-muted">{row.date}</span> },
    { key: 'amount', header: 'Amount', render: (row) => <span className="cell-strong">${row.amount.toFixed(2)}</span> },
    { key: 'status', header: 'Status', render: (row) => {
      const meta = STATUS_META[row.status]
      return <Badge variant={meta.variant} dot>{row.status}</Badge>
    } },
    { key: 'actions', header: '', sortable: false, render: (row) => (
      <Button size="sm" variant="ghost" shape="icon" aria-label={`View order ${row.id}`} onClick={(e) => { e.stopPropagation(); setViewing(row) }}><Eye size={15} /></Button>
    ) },
  ]

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="Management" title="Orders" icon={ShoppingCart}
        description="Review and manage customer orders and fulfillment status."
        breadcrumb="Orders" count={orders.length}
        actions={
          <div style={{ minWidth: 180 }}>
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={[
                { value: 'all', label: 'All statuses' },
                { value: 'processing', label: 'Processing' },
                { value: 'shipped', label: 'Shipped' },
                { value: 'completed', label: 'Completed' },
                { value: 'cancelled', label: 'Cancelled' },
              ]}
              aria-label="Filter by status"
            />
          </div>
        }
      />

      <div className="grid grid-4">
        {stats.map((s) => (
          <Card key={s.label} className="stat-card">
            <div className="stat-top">
              <div><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div></div>
              <span className="stat-icon" style={{ background: `color-mix(in srgb, ${s.color} 14%, transparent)`, color: s.color }}><s.icon size={18} /></span>
            </div>
          </Card>
        ))}
      </div>

      <DataTable columns={columns} rows={filtered} pageSize={6} searchable
        searchKeys={['id', 'customer', 'product']} searchPlaceholder="Search orders…"
        onRowClick={setViewing} emptyText="No orders match this filter" />

      <Drawer open={Boolean(viewing)} onClose={() => setViewing(null)} title={viewing ? `Order ${viewing.id}` : ''} subtitle="Order details and fulfillment"
        footer={<Button className="w-full" onClick={() => setViewing(null)}>Close</Button>}>
        {viewing && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <Badge variant={STATUS_META[viewing.status].variant} dot>{viewing.status}</Badge>
              <span className="text-sm text-muted">{viewing.date}</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--surface-2)' }}>
              <span className="stat-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><Package size={19} /></span>
              <div><div className="fw-600">{viewing.product}</div><div className="text-xs text-muted">Quantity: 1</div></div>
              <strong className="ml-auto">${viewing.amount.toFixed(2)}</strong>
            </div>
            <div className="info-grid">
              <div className="info-cell"><small>Customer</small><strong>{viewing.customer}</strong></div>
              <div className="info-cell"><small>Order ID</small><strong className="mono">{viewing.id}</strong></div>
              <div className="info-cell"><small>Payment</small><strong>Credit card</strong></div>
              <div className="info-cell"><small>Shipping</small><strong>Standard</strong></div>
            </div>
            <div>
              <div className="theme-group-title">Update status</div>
              <Select value={viewing.status} onChange={(e) => updateStatus(viewing.id, e.target.value)}
                options={Object.keys(STATUS_META).map((key) => ({ value: key, label: key[0].toUpperCase() + key.slice(1) }))} />
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
