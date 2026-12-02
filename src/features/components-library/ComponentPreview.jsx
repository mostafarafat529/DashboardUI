import { useState } from 'react'
import { Bell, Check, Heart, Inbox, Plus, Settings, Star, Trash2 } from 'lucide-react'
import {
  Accordion, Alert, Avatar, AvatarGroup, Badge, Breadcrumbs, Button, Card, CardBody,
  Checkbox, CodeBlock, ConfirmDialog, DataTable, Drawer, Dropdown, EmptyState, Field,
  FileUpload, IconButton, Input, Modal, NotificationList, Pagination, PasswordInput,
  Progress, Radio, Rating, SearchInput, Segmented, Select, Skeleton, Spinner, Stepper,
  Switch, Tabs, Textarea, Timeline, Tooltip,
} from '../../components/ui'
import { useUI } from '../../context/UIContext'

export function ComponentPreview({ id }) {
  const { toast } = useUI()
  const [query, setQuery] = useState('')
  const [view, setView] = useState('Day')
  const [checked, setChecked] = useState(true)
  const [choice, setChoice] = useState('monthly')
  const [enabled, setEnabled] = useState(true)
  const [rating, setRating] = useState(4)
  const [page, setPage] = useState(2)
  const [step, setStep] = useState(1)
  const [tab, setTab] = useState('preview')
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  switch (id) {
    case 'buttons':
      return <div className="component-preview-inner">
        <Button size="sm">Primary</Button><Button size="sm" variant="secondary">Secondary</Button>
        <Button size="sm" variant="outline">Outline</Button><Button size="sm" variant="ghost">Ghost</Button>
        <Button size="sm" variant="destructive">Delete</Button>
      </div>
    case 'icon-buttons':
      return <div className="component-preview-inner">
        <IconButton label="Favourite" icon={<Heart size={17} />} />
        <IconButton label="Star" variant="primary" icon={<Star size={17} />} />
        <IconButton label="Notifications" variant="outline" icon={<Bell size={17} />} />
        <IconButton label="Delete" variant="destructive" icon={<Trash2 size={17} />} />
      </div>
    case 'loading-button':
      return <div className="component-preview-inner">
        <Button loading>Saving</Button><Button variant="outline" disabled>Disabled</Button>
      </div>
    case 'spinners':
      return <div className="component-preview-inner" style={{ color: 'var(--primary)' }}>
        <Spinner size="sm" /><Spinner /><Spinner size="lg" />
      </div>
    case 'card-basic':
      return <Card hover style={{ width: 'min(280px, 100%)' }}>
        <div className="card-header"><span className="card-title">Project health</span><Badge variant="success">Healthy</Badge></div>
        <CardBody><p className="text-sm">All services are running smoothly. Last checked 2 minutes ago.</p></CardBody>
      </Card>
    case 'card-stats':
      return <Card className="stat-card" style={{ width: 'min(250px, 100%)' }}>
        <div className="stat-top">
          <div><div className="stat-label">Revenue</div><div className="stat-value">$84,254</div></div>
          <span className="stat-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><Plus size={18} /></span>
        </div>
        <div className="stat-bottom"><span className="stat-trend up">↑ 12.8%</span><span>vs last month</span></div>
      </Card>
    case 'card-profile':
      return <Card style={{ width: 'min(270px, 100%)' }}><CardBody className="flex items-center gap-3">
        <Avatar name="Alex Morgan" size="lg" status />
        <div className="min-w-0"><strong>Alex Morgan</strong><p className="text-xs">Administrator</p><Badge variant="primary" className="mt-1">Online</Badge></div>
      </CardBody></Card>
    case 'card-feature':
      return <Card hover className="feature-card" style={{ width: 'min(270px, 100%)' }}>
        <span className="feature-icon"><Star size={20} /></span>
        <h3>Premium quality</h3><p className="text-xs mt-1">Thoughtful details in every component.</p>
      </Card>
    case 'input-text':
      return <div style={{ width: 'min(280px, 100%)' }}><Field label="Full name" required><Input placeholder="Alex Morgan" defaultValue="Alex Morgan" /></Field></div>
    case 'textarea':
      return <div style={{ width: 'min(300px, 100%)' }}><Field label="Message"><Textarea rows={2} placeholder="Write your message…" /></Field></div>
    case 'select':
      return <div style={{ width: 'min(240px, 100%)' }}><Field label="Role"><Select value={choice} onChange={(e) => setChoice(e.target.value)} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly' }]} /></Field></div>
    case 'search-input':
      return <div style={{ width: 'min(280px, 100%)' }}><SearchInput value={query} onChange={setQuery} placeholder="Search anything…" onClear={() => setQuery('')} /></div>
    case 'password-input':
      return <div style={{ width: 'min(280px, 100%)' }}><Field label="Password"><PasswordInput placeholder="Enter password" defaultValue="secret123" /></Field></div>
    case 'checkbox':
      return <div className="flex flex-col gap-3"><Checkbox label="Remember me" checked={checked} onChange={(e) => setChecked(e.target.checked)} /><Checkbox label="Send updates" defaultChecked /></div>
    case 'radio':
      return <div className="flex flex-col gap-3">
        <Radio name="preview-plan" label="Monthly" value="monthly" checked={choice === 'monthly'} onChange={() => setChoice('monthly')} />
        <Radio name="preview-plan" label="Yearly" value="yearly" checked={choice === 'yearly'} onChange={() => setChoice('yearly')} />
      </div>
    case 'switch':
      return <div className="flex flex-col gap-3"><Switch label="Notifications" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} /><Switch label="Auto-save" defaultChecked /></div>
    case 'file-upload':
      return <div style={{ width: 'min(300px, 100%)' }}><FileUpload title="Drop a file here" hint="or click to browse" onFiles={() => toast('File selected', 'success')} /></div>
    case 'segmented':
      return <Segmented value={view} onChange={setView} options={['Day', 'Week', 'Month']} />
    case 'alerts':
      return <div style={{ width: 'min(320px, 100%)' }}>
        {dismissed ? <Button size="sm" variant="outline" onClick={() => setDismissed(false)}>Show alert again</Button>
          : <Alert variant="success" title="Changes saved" dismissible onDismiss={() => setDismissed(true)}>Your settings have been updated.</Alert>}
      </div>
    case 'toast':
      return <Button variant="outline" icon={<Bell size={16} />} onClick={() => toast('This is a live toast notification', 'success', 'Nice work!')}>Trigger toast</Button>
    case 'progress':
      return <div className="flex flex-col gap-3" style={{ width: 'min(260px, 100%)' }}><Progress value={72} showLabel /><Progress value={45} variant="success" /><Progress value={88} variant="warning" /></div>
    case 'skeleton':
      return <div className="flex flex-col gap-2" style={{ width: 'min(260px, 100%)' }}><Skeleton width="55%" height={16} /><Skeleton height={10} /><Skeleton height={10} /><Skeleton width="70%" height={10} /></div>
    case 'empty-state':
      return <EmptyState icon={Inbox} title="No messages" description="Your inbox is empty. New messages will appear here." />
    case 'modal':
      return <>
        <Button variant="outline" onClick={() => setModalOpen(true)}>Open modal</Button>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Edit profile" subtitle="Update your public information"
          footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={() => { setModalOpen(false); toast('Profile saved', 'success') }}>Save changes</Button></>}>
          <div className="flex flex-col gap-3"><Field label="Display name"><Input defaultValue="Alex Morgan" /></Field><Field label="Email"><Input type="email" defaultValue="alex@nova-ui.dev" /></Field></div>
        </Modal>
      </>
    case 'confirm-dialog':
      return <>
        <Button variant="destructive" onClick={() => setConfirmOpen(true)}>Delete item</Button>
        <ConfirmDialog open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Delete this item?"
          message="This action is permanent and cannot be undone." confirmLabel="Delete"
          onConfirm={() => { setConfirmOpen(false); toast('Item deleted', 'info') }} />
      </>
    case 'drawer':
      return <>
        <Button variant="outline" onClick={() => setDrawerOpen(true)}>Open drawer</Button>
        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Quick filters" subtitle="Refine your results"
          footer={<Button className="w-full" onClick={() => setDrawerOpen(false)}>Apply filters</Button>}>
          <div className="flex flex-col gap-4"><Field label="Status"><Select options={['All', 'Active', 'Pending']} /></Field><Switch label="Verified only" defaultChecked /></div>
        </Drawer>
      </>
    case 'dropdown':
      return <Dropdown trigger={({ toggle }) => <Button variant="outline" onClick={toggle}>Open menu</Button>}>
        {({ close }) => <>
          <div className="dropdown-label">Actions</div>
          <button type="button" className="dropdown-item" onClick={close}><Settings size={15} /> Settings</button>
          <button type="button" className="dropdown-item" onClick={close}><Check size={15} /> Approve</button>
          <div className="dropdown-divider" />
          <button type="button" className="dropdown-item danger" onClick={close}><Trash2 size={15} /> Delete</button>
        </>}
      </Dropdown>
    case 'tabs':
      return <div style={{ width: 'min(340px, 100%)' }}>
        <Tabs value={tab} onChange={setTab} items={[
          { value: 'preview', label: 'Preview', content: <p className="text-sm">Live component preview content.</p> },
          { value: 'code', label: 'Code', content: <p className="text-sm mono">{'<Component />'}</p> },
          { value: 'props', label: 'Props', content: <p className="text-sm">Documentation for all props.</p> },
        ]} />
      </div>
    case 'pagination':
      return <Pagination page={page} pageSize={5} total={48} onPageChange={setPage} />
    case 'breadcrumbs':
      return <Breadcrumbs items={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Users', to: '/users' }, { label: 'Profile' }]} />
    case 'stepper':
      return <div style={{ width: 'min(360px, 100%)' }}><Stepper current={step} onStepClick={setStep} steps={[{ label: 'Account' }, { label: 'Profile' }, { label: 'Review' }, { label: 'Done' }]} /></div>
    case 'badges':
      return <div className="component-preview-inner">
        <Badge variant="neutral">Neutral</Badge><Badge variant="primary">Primary</Badge><Badge variant="success" dot>Active</Badge><Badge variant="warning">Pending</Badge><Badge variant="danger">Failed</Badge>
      </div>
    case 'avatars':
      return <div className="component-preview-inner">
        <Avatar name="Alex Morgan" size="sm" /><Avatar name="Mary Greer" size="md" status /><Avatar name="John Doe" size="lg" />
      </div>
    case 'avatar-group':
      return <AvatarGroup items={[{ name: 'Alex Morgan' }, { name: 'Mary Greer' }, { name: 'Sara Harper' }, { name: 'John Doe' }, { name: 'Eula Hubbard' }]} max={4} />
    case 'tooltip':
      return <Tooltip label="Add a new member"><IconButton label="Add member" variant="primary" icon={<Plus size={18} />} /></Tooltip>
    case 'accordion':
      return <div style={{ width: 'min(340px, 100%)' }}><Accordion items={[
        { title: 'What is Nova UI?', content: 'A professional React component library and dashboard template.' },
        { title: 'Is it customizable?', content: 'Yes — every token can be changed from the theme customizer.' },
      ]} /></div>
    case 'timeline':
      return <div style={{ width: 'min(320px, 100%)' }}><Timeline items={[
        { title: 'Order shipped', description: 'Package handed to carrier', time: 'Today, 10:24', variant: 'success' },
        { title: 'Payment received', description: '$1,199.00 from Mary Greer', time: 'Today, 09:12' },
      ]} /></div>
    case 'rating':
      return <div className="flex flex-col items-center gap-2"><Rating value={rating} onChange={setRating} /><span className="text-xs text-muted">{rating} out of 5</span></div>
    case 'notification-list':
      return <div style={{ width: 'min(360px, 100%)' }}><NotificationList limit={2} showActions={false} /></div>
    case 'data-table':
      return <div style={{ width: '100%' }}><DataTable compact pageSize={3} selectable={false} searchable={false}
        columns={[{ key: 'name', header: 'Name' }, { key: 'role', header: 'Role' }, { key: 'status', header: 'Status', render: (r) => <Badge variant="success">{r.status}</Badge> }]}
        rows={[{ id: 1, name: 'Alex Morgan', role: 'Admin', status: 'Active' }, { id: 2, name: 'Mary Greer', role: 'Editor', status: 'Active' }, { id: 3, name: 'John Doe', role: 'Viewer', status: 'Active' }, { id: 4, name: 'Sara Harper', role: 'Editor', status: 'Active' }]} /></div>
    case 'code-block':
      return <div style={{ width: 'min(340px, 100%)' }}><CodeBlock lineNumbers={false} maxHeight={170} code={`const greeting = 'Hello, Nova UI'\nconsole.log(greeting)`} language="javascript" /></div>
    default:
      return <div className="text-muted text-sm">Preview unavailable</div>
  }
}
