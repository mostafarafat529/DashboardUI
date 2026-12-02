import { useMemo, useState } from 'react'
import {
  AlertTriangle, Box, DollarSign, Package, Pencil, Plus, Trash2, TrendingUp,
} from 'lucide-react'
import {
  Badge, Button, Card, ConfirmDialog, DataTable, Field, Input, Modal, Select,
} from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { products as initialProducts } from '../data/mockData'
import { useUI } from '../context/UIContext'

const EMPTY = { title: '', producer: '', category: 'Electronics', price: '', stock: '', status: 'in-stock', emoji: '📦' }
const CATEGORIES = ['Electronics', 'Computers', 'Gaming', 'Mobile', 'Audio', 'Accessories']

const statusVariant = (s) => s === 'in-stock' ? 'success' : s === 'low-stock' ? 'warning' : 'danger'

export function ProductsPage() {
  const [products, setProducts] = useState(initialProducts)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [confirmId, setConfirmId] = useState(null)
  const { toast } = useUI()

  const openAdd = () => { setEditing(null); setForm(EMPTY); setErrors({}); setModalOpen(true) }
  const openEdit = (product) => {
    setEditing(product)
    setForm({ title: product.title, producer: product.producer, category: product.category, price: String(product.price), stock: String(product.stock), status: product.status, emoji: product.emoji })
    setErrors({})
    setModalOpen(true)
  }

  const save = () => {
    const next = {}
    if (!form.title.trim()) next.title = 'Product name is required'
    if (!form.producer.trim()) next.producer = 'Producer is required'
    if (!(Number(form.price) > 0)) next.price = 'Enter a valid price'
    if (!(Number(form.stock) >= 0)) next.stock = 'Enter a valid stock count'
    setErrors(next)
    if (Object.keys(next).length) return

    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) }
    if (editing) {
      setProducts((list) => list.map((p) => p.id === editing.id ? { ...p, ...payload } : p))
      toast('Product updated', 'success')
    } else {
      setProducts((list) => [{ id: Math.max(0, ...list.map((p) => p.id)) + 1, ...payload }, ...list])
      toast('Product created', 'success')
    }
    setModalOpen(false)
  }

  const remove = (ids) => {
    const list = Array.isArray(ids) ? ids : [ids]
    setProducts((current) => current.filter((p) => !list.includes(p.id)))
    setConfirmId(null)
    toast(`${list.length} product${list.length > 1 ? 's' : ''} deleted`, 'info')
  }

  const stats = useMemo(() => [
    { label: 'Total products', value: products.length, icon: Package, color: 'var(--primary)' },
    { label: 'In stock', value: products.filter((p) => p.status === 'in-stock').length, icon: TrendingUp, color: 'var(--success)' },
    { label: 'Low stock', value: products.filter((p) => p.status === 'low-stock').length, icon: AlertTriangle, color: 'var(--warning)' },
    { label: 'Inventory value', value: `$${products.reduce((sum, p) => sum + p.price * p.stock, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`, icon: DollarSign, color: 'var(--secondary)' },
  ], [products])

  const columns = [
    { key: 'title', header: 'Product', render: (row) => (
      <div className="flex items-center gap-3">
        <span className="product-emoji">{row.emoji}</span>
        <div><div className="cell-strong">{row.title}</div><div className="text-xs text-muted">{row.producer}</div></div>
      </div>
    ) },
    { key: 'category', header: 'Category', render: (row) => <Badge variant="neutral">{row.category}</Badge> },
    { key: 'price', header: 'Price', render: (row) => <span className="cell-strong">${row.price.toFixed(2)}</span> },
    { key: 'stock', header: 'Stock', render: (row) => <span className={row.stock === 0 ? 'text-danger' : ''}>{row.stock} units</span> },
    { key: 'status', header: 'Status', render: (row) => <Badge variant={statusVariant(row.status)} dot>{row.status.replace('-', ' ')}</Badge> },
    { key: 'actions', header: 'Actions', sortable: false, render: (row) => (
      <div className="table-actions">
        <Button size="sm" variant="ghost" shape="icon" aria-label={`Edit ${row.title}`} onClick={(e) => { e.stopPropagation(); openEdit(row) }}><Pencil size={15} /></Button>
        <Button size="sm" variant="ghost" shape="icon" aria-label={`Delete ${row.title}`} onClick={(e) => { e.stopPropagation(); setConfirmId(row.id) }}><Trash2 size={15} /></Button>
      </div>
    ) },
  ]

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="Management" title="Products" icon={Box}
        description="Track inventory, pricing and product status in one place."
        breadcrumb="Products" count={products.length}
        actions={<Button icon={<Plus size={16} />} onClick={openAdd}>Add product</Button>}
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

      <DataTable
        columns={columns} rows={products} pageSize={6} selectable
        searchKeys={['title', 'producer', 'category']}
        searchPlaceholder="Search products…"
        bulkActions={[{ label: 'Delete selected', variant: 'destructive', icon: <Trash2 size={14} />, onClick: remove }]}
      />

      <Modal
        open={modalOpen} onClose={() => setModalOpen(false)}
        title={editing ? 'Edit product' : 'Add product'}
        subtitle={editing ? 'Update product information.' : 'Fill in the details to add a product.'}
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save}>{editing ? 'Save changes' : 'Add product'}</Button></>}
      >
        <div className="grid grid-2 gap-4">
          <Field label="Product name" required error={errors.title} className="span-2"><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Wireless Headphones" /></Field>
          <Field label="Producer" required error={errors.producer}><Input value={form.producer} onChange={(e) => setForm({ ...form, producer: e.target.value })} placeholder="Sony" /></Field>
          <Field label="Category"><Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} options={CATEGORIES} /></Field>
          <Field label="Price ($)" required error={errors.price}><Input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="99.00" /></Field>
          <Field label="Stock" required error={errors.stock}><Input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="25" /></Field>
          <Field label="Status"><Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} options={[{ value: 'in-stock', label: 'In stock' }, { value: 'low-stock', label: 'Low stock' }, { value: 'out-of-stock', label: 'Out of stock' }]} /></Field>
          <Field label="Emoji"><Input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} maxLength={4} /></Field>
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmId !== null} title="Delete product?"
        message="This product will be removed from your inventory. This cannot be undone."
        confirmLabel="Delete product" onConfirm={() => remove(confirmId)} onClose={() => setConfirmId(null)}
      />
    </div>
  )
}
