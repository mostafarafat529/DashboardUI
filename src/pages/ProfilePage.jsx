import { useState } from 'react'
import { Camera, Check, Lock, Mail, MapPin, Pencil, Phone, ShieldCheck, UserRound } from 'lucide-react'
import {
  Avatar, Badge, Button, Card, CardBody, CardHeader, Field, Input, Modal, PasswordInput, Tabs,
} from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { MultiLineChart } from '../components/charts/Charts'
import { singleUser } from '../data/mockData'
import { useUI } from '../context/UIContext'

export function ProfilePage() {
  const [tab, setTab] = useState('overview')
  const [editOpen, setEditOpen] = useState(false)
  const [profile, setProfile] = useState(singleUser)
  const [form, setForm] = useState({ name: singleUser.name, email: singleUser.email, phone: singleUser.phone, location: singleUser.location })
  const [password, setPassword] = useState({ current: '', next: '', confirm: '' })
  const { toast } = useUI()

  const saveProfile = () => {
    setProfile((current) => ({ ...current, ...form }))
    setEditOpen(false)
    toast('Profile updated', 'success')
  }

  const changePassword = () => {
    if (!password.current || !password.next) { toast('Please fill in all password fields', 'error'); return }
    if (password.next !== password.confirm) { toast('Passwords do not match', 'error'); return }
    setPassword({ current: '', next: '', confirm: '' })
    toast('Password changed successfully', 'success')
  }

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="System" title="Profile" icon={UserRound}
        description="Manage your personal information and account security."
        breadcrumb="Profile"
        actions={<Button icon={<Pencil size={15} />} onClick={() => setEditOpen(true)}>Edit profile</Button>}
      />

      <Card className="profile-cover">
        <div className="profile-cover-bg" />
        <CardBody className="profile-identity">
          <div className="profile-avatar-wrap">
            <Avatar name={profile.name} size="xl" status />
            <button type="button" className="profile-camera" aria-label="Change avatar" onClick={() => toast('Avatar upload coming soon', 'info')}><Camera size={15} /></button>
          </div>
          <div className="profile-identity-text">
            <h2>{profile.name}</h2>
            <p>{profile.role} · {profile.email}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge variant="primary" dot>Active</Badge>
              <Badge variant="neutral"><MapPin size={12} /> {profile.location}</Badge>
              <Badge variant="neutral">Joined {profile.joined}</Badge>
            </div>
          </div>
        </CardBody>
      </Card>

      <Tabs
        variant="pill"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'overview', label: 'Overview' },
          { value: 'activity', label: 'Activity' },
          { value: 'security', label: 'Security' },
        ]}
      />

      {tab === 'overview' && (
        <div className="grid grid-main">
          <Card>
            <CardHeader title="Personal information" subtitle="Details visible to your team" />
            <CardBody>
              <div className="info-grid">
                <div className="info-cell"><small><UserRound size={13} /> Full name</small><strong>{profile.name}</strong></div>
                <div className="info-cell"><small><Mail size={13} /> Email</small><strong>{profile.email}</strong></div>
                <div className="info-cell"><small><Phone size={13} /> Phone</small><strong>{profile.phone}</strong></div>
                <div className="info-cell"><small><MapPin size={13} /> Location</small><strong>{profile.location}</strong></div>
              </div>
              <Button variant="outline" size="sm" className="mt-4" onClick={() => setEditOpen(true)}>Edit information</Button>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Account status" subtitle="Your workspace access" />
            <CardBody className="flex flex-col gap-4">
              {[
                { label: 'Role', value: profile.role, icon: ShieldCheck },
                { label: 'Two-factor auth', value: 'Enabled', icon: Check },
                { label: 'Workspace', value: 'Nova UI Team', icon: UserRound },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--surface-2)' }}>
                  <span className="stat-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><item.icon size={16} /></span>
                  <div className="flex-1"><div className="text-xs text-muted">{item.label}</div><div className="fw-600 text-sm">{item.value}</div></div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      )}

      {tab === 'activity' && (
        <Card>
          <CardHeader title="Your activity" subtitle="Visits and clicks over the past week" />
          <CardBody><MultiLineChart data={singleUser.chart.data} height={340} /></CardBody>
        </Card>
      )}

      {tab === 'security' && (
        <Card style={{ maxWidth: 560 }}>
          <CardHeader title="Change password" subtitle="Use a strong, unique password" />
          <CardBody className="flex flex-col gap-4">
            <Field label="Current password" required><PasswordInput value={password.current} onChange={(e) => setPassword({ ...password, current: e.target.value })} placeholder="Current password" /></Field>
            <Field label="New password" required><PasswordInput value={password.next} onChange={(e) => setPassword({ ...password, next: e.target.value })} placeholder="At least 8 characters" /></Field>
            <Field label="Confirm new password" required><PasswordInput value={password.confirm} onChange={(e) => setPassword({ ...password, confirm: e.target.value })} placeholder="Repeat new password" /></Field>
            <Button className="self-start" icon={<Lock size={15} />} onClick={changePassword}>Update password</Button>
          </CardBody>
        </Card>
      )}

      <Modal
        open={editOpen} onClose={() => setEditOpen(false)}
        title="Edit profile" subtitle="Update your personal information"
        footer={<><Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button><Button onClick={saveProfile}>Save changes</Button></>}
      >
        <div className="grid grid-2 gap-4">
          <Field label="Full name" className="span-2"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Phone"><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
          <Field label="Location" className="span-2"><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></Field>
        </div>
      </Modal>
    </div>
  )
}
