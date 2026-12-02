import { useMemo, useState } from 'react'
import { Eye, Pencil, Plus, Trash2, UserRound, Users as UsersIcon } from 'lucide-react'
import {
  Avatar, Badge, Button, Card, ConfirmDialog, DataTable, Drawer, Field, Input,
  Modal, Select, Switch,
} from '../components/ui'
import { PageHeader } from '../components/layout/PageHeader'
import { users as initialUsers } from '../data/mockData'
import { useUI } from '../context/UIContext'

const EMPTY_FORM = { firstName: '', lastName: '', email: '', phone: '', role: 'Viewer', status: 'active' }

const statusVariant = (status) => status === 'active' ? 'success' : status === 'pending' ? 'warning' : 'danger'

export function UsersPage() {
  const [users, setUsers] = useState(initialUsers)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [confirmId, setConfirmId] = useState(null)
  const [viewing, setViewing] = useState(null)
  const { toast } = useUI()

  const rows = useMemo(() => users.map((user) => ({
    ...user,
    name: `${user.firstName} ${user.lastName}`,
  })), [users])

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setErrors({}); setModalOpen(true) }
  const openEdit = (user) => {
    setEditing(user)
    setForm({ firstName: user.firstName, lastName: user.lastName, email: user.email, phone: user.phone, role: user.role, status: user.status })
    setErrors({})
    setModalOpen(true)
  }

  const validate = () => {
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'First name is required'
    if (!form.lastName.trim()) next.lastName = 'Last name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const save = () => {
    if (!validate()) return
    const initials = `${form.firstName[0]}${form.lastName[0]}`.toUpperCase()
    if (editing) {
      setUsers((list) => list.map((u) => u.id === editing.id ? { ...u, ...form, name: `${form.firstName} ${form.lastName}`, initials } : u))
      toast('User updated successfully', 'success')
    } else {
      const id = Math.max(0, ...users.map((u) => u.id)) + 1
      setUsers((list) => [{ id, ...form, joined: new Date().toISOString().slice(0, 10), initials }, ...list])
      toast('User created successfully', 'success')
    }
    setModalOpen(false)
  }

  const remove = (ids) => {
    const list = Array.isArray(ids) ? ids : [ids]
    setUsers((current) => current.filter((u) => !list.includes(u.id)))
    setConfirmId(null)
    toast(`${list.length} user${list.length > 1 ? 's' : ''} deleted`, 'info')
  }

  const columns = [
    { key: 'name', header: 'User', render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.name} size="sm" />
        <div><div className="cell-strong">{row.name}</div><div className="text-xs text-muted">{row.email}</div></div>
      </div>
    ) },
    { key: 'role', header: 'Role', render: (row) => <Badge variant={row.role === 'Admin' ? 'primary' : 'neutral'}>{row.role}</Badge> },
    { key: 'phone', header: 'Phone', render: (row) => <span className="text-muted">{row.phone}</span> },
    { key: 'joined', header: 'Joined', render: (row) => <span className="text-muted">{row.joined}</span> },
    { key: 'status', header: 'Status', render: (row) => <Badge variant={statusVariant(row.status)} dot>{row.status}</Badge> },
    { key: 'actions', header: 'Actions', sortable: false, render: (row) => (
      <div className="table-actions">
        <Button size="sm" variant="ghost" shape="icon" aria-label={`View ${row.name}`} onClick={(e) => { e.stopPropagation(); setViewing(row) }}><Eye size={15} /></Button>
        <Button size="sm" variant="ghost" shape="icon" aria-label={`Edit ${row.name}`} onClick={(e) => { e.stopPropagation(); openEdit(row) }}><Pencil size={15} /></Button>
        <Button size="sm" variant="ghost" shape="icon" aria-label={`Delete ${row.name}`} onClick={(e) => { e.stopPropagation(); setConfirmId(row.id) }}><Trash2 size={15} /></Button>
      </div>
    ) },
  ]

  return (
    <div className="page">
      <PageHeader
        eyebrow="Management"
        title="Users"
        description="Manage team members, roles and account status."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Users' }]}
        actions={<Button icon={<Plus size={16} />} onClick={openAdd}>Add user</Button>}
      />

      <div className="grid grid-4">
        {[
          { label: 'Total users', value: users.length, icon: UsersIcon, color: 'var(--primary)' },
          { label: 'Active', value: users.filter((u) => u.status === 'active').length, icon: UserRound, color: 'var(--success)' },
          { label: 'Pending', value: users.filter((u) => u.status === 'pending').length, icon: UserRound, color: 'var(--warning)' },
          { label: 'Suspended', value: users.filter((u) => u.status === 'suspended').length, icon: UserRound, color: 'var(--danger)' },
        ].map((item) => (
          <Card key={item.label} className="stat-card">
            <div className="stat-top">
              <div><div className="stat-label">{item.label}</div><div className="stat-value">{item.value}</div></div>
              <span className="stat-icon" style={{ background: `color-mix(in srgb, ${item.color} 14%, transparent)`, color: item.color }}><item.icon size={18} /></span>
            </div>
          </Card>
        ))}
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        pageSize={6}
        selectable
        searchKeys={['name', 'email', 'role', 'phone']}
        searchPlaceholder="Search users by name or email…"
        onRowClick={setViewing}
        bulkActions={[{ label: 'Delete selected', variant: 'destructive', icon: <Trash2 size={14} />, onClick: remove }]}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit user' : 'Add new user'}
        subtitle={editing ? 'Update the details below.' : 'Create a new team member account.'}
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save}>{editing ? 'Save changes' : 'Create user'}</Button></>}
      >
        <div className="grid grid-2 gap-4">
          <Field label="First name" required error={errors.firstName}><Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="Alex" /></Field>
          <Field label="Last name" required error={errors.lastName}><Input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Morgan" /></Field>
          <Field label="Email" required error={errors.email} className="span-2"><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="alex@nova-ui.dev" /></Field>
          <Field label="Phone"><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 202 555 0100" /></Field>
          <Field label="Role"><Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} options={['Admin', 'Editor', 'Viewer']} /></Field>
          <div className="span-2"><Switch label="Active account" checked={form.status === 'active'} onChange={(e) => setForm({ ...form, status: e.target.checked ? 'active' : 'suspended' })} /></div>
        </div>
      </Modal>

      <ConfirmDialog
        open={confirmId !== null}
        title="Delete user?"
        message="This user will be permanently removed from the workspace. This action cannot be undone."
        confirmLabel="Delete user"
        onConfirm={() => remove(confirmId)}
        onClose={() => setConfirmId(null)}
      />

      <Drawer open={Boolean(viewing)} onClose={() => setViewing(null)} title="User details" subtitle={viewing?.email}>
        {viewing && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col items-center text-center gap-3">
              <Avatar name={viewing.name} size="xl" status />
              <div><h3 style={{ fontSize: 18 }}>{viewing.name}</h3><p className="text-sm">{viewing.role}</p></div>
              <Badge variant={statusVariant(viewing.status)} dot>{viewing.status}</Badge>
            </div>
            <div className="info-grid">
              <div className="info-cell"><small>Email</small><strong>{viewing.email}</strong></div>
              <div className="info-cell"><small>Phone</small><strong>{viewing.phone}</strong></div>
              <div className="info-cell"><small>Role</small><strong>{viewing.role}</strong></div>
              <div className="info-cell"><small>Joined</small><strong>{viewing.joined}</strong></div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => { setViewing(null); openEdit(viewing) }}>Edit user</Button>
              <Button variant="destructive" className="flex-1" onClick={() => { setConfirmId(viewing.id); setViewing(null) }}>Delete</Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
