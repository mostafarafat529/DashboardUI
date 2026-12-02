import { useMemo, useState } from 'react'
import { Download, Filter, Table2, Trash2 } from 'lucide-react'
import { Avatar, Badge, Button, Card, CardHeader, DataTable, Select } from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { users as initialUsers } from '../data/mockData'
import { useUI } from '../context/UIContext'

const statusVariant = (s) => s === 'active' ? 'success' : s === 'pending' ? 'warning' : 'danger'

export function TablesPage() {
  const [users] = useState(initialUsers)
  const [role, setRole] = useState('all')
  const [status, setStatus] = useState('all')
  const { toast } = useUI()

  const filtered = useMemo(() => users.filter((u) =>
    (role === 'all' || u.role === role) && (status === 'all' || u.status === status)
  ), [users, role, status])

  const columns = [
    { key: 'name', header: 'Name', render: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={`${row.firstName} ${row.lastName}`} size="sm" />
        <div className="cell-strong">{row.firstName} {row.lastName}</div>
      </div>
    ) },
    { key: 'email', header: 'Email', render: (row) => <span className="text-muted">{row.email}</span> },
    { key: 'role', header: 'Role', render: (row) => <Badge variant={row.role === 'Admin' ? 'primary' : 'neutral'}>{row.role}</Badge> },
    { key: 'phone', header: 'Phone', render: (row) => <span className="text-muted">{row.phone}</span> },
    { key: 'joined', header: 'Joined', render: (row) => <span className="text-muted">{row.joined}</span> },
    { key: 'status', header: 'Status', render: (row) => <Badge variant={statusVariant(row.status)} dot>{row.status}</Badge> },
  ]

  const exportCsv = () => {
    const csv = ['Name,Email,Role,Status', ...filtered.map((u) => `"${u.firstName} ${u.lastName}",${u.email},${u.role},${u.status}`)].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'users.csv'
    anchor.click()
    URL.revokeObjectURL(url)
    toast('CSV export downloaded', 'success')
  }

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="Insights" title="Data Tables" icon={Table2}
        description="Searchable, sortable and paginated tables with selection and bulk actions."
        breadcrumb="Data Tables" count={filtered.length}
        actions={<Button variant="outline" icon={<Download size={15} />} onClick={exportCsv}>Export CSV</Button>}
      />

      <Card style={{ marginBottom: 18 }}>
        <CardHeader title="All users" subtitle="Try sorting columns, searching and selecting rows" />
        <DataTable
          columns={columns} rows={filtered} pageSize={8} selectable
          searchKeys={['firstName', 'lastName', 'email', 'role', 'phone']}
          searchPlaceholder="Search across all columns…"
          toolbar={
            <>
              <div className="flex items-center gap-2 text-muted text-xs"><Filter size={14} /> Filter</div>
              <div style={{ width: 130 }}><Select value={role} onChange={(e) => setRole(e.target.value)} options={[{ value: 'all', label: 'All roles' }, 'Admin', 'Editor', 'Viewer']} aria-label="Filter by role" /></div>
              <div style={{ width: 140 }}><Select value={status} onChange={(e) => setStatus(e.target.value)} options={[{ value: 'all', label: 'All statuses' }, 'active', 'pending', 'suspended']} aria-label="Filter by status" /></div>
            </>
          }
          bulkActions={[{ label: 'Delete', variant: 'destructive', icon: <Trash2 size={14} />, onClick: (ids) => toast(`${ids.length} row(s) selected for deletion`, 'info') }]}
        />
      </Card>
    </div>
  )
}
