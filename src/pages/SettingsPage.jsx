import { useState } from 'react'
import { Bell, CreditCard, Globe, Lock, Palette, Settings2, ShieldCheck } from 'lucide-react'
import {
  Badge, Button, Card, CardBody, CardHeader, Field, Input, Select, Switch, Tabs,
} from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { ThemeCustomizer } from '../features/theme/ThemeCustomizer'
import { useUI } from '../context/UIContext'

export function SettingsPage() {
  const [tab, setTab] = useState('general')
  const { toast } = useUI()
  const [general, setGeneral] = useState({ name: 'Nova Workspace', email: 'alex@nova-ui.dev', language: 'en', timezone: 'UTC-8' })
  const [notifications, setNotifications] = useState({ email: true, push: false, weekly: true, security: true })
  const [security, setSecurity] = useState({ twoFactor: true, loginAlerts: true, sessionTimeout: '30 minutes' })

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="System" title="Settings" icon={Settings2}
        description="Configure your workspace, appearance and account preferences."
        breadcrumb="Settings"
        actions={<Button onClick={() => toast('All settings saved', 'success')}>Save changes</Button>}
      />

      <Tabs
        variant="pill"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'general', label: 'General', icon: <Settings2 size={15} /> },
          { value: 'appearance', label: 'Appearance', icon: <Palette size={15} /> },
          { value: 'notifications', label: 'Notifications', icon: <Bell size={15} /> },
          { value: 'security', label: 'Security', icon: <Lock size={15} /> },
          { value: 'billing', label: 'Billing', icon: <CreditCard size={15} /> },
        ]}
      />

      {tab === 'general' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader title="Workspace details" subtitle="Basic information about your workspace" />
            <CardBody className="flex flex-col gap-4">
              <Field label="Workspace name"><Input value={general.name} onChange={(e) => setGeneral({ ...general, name: e.target.value })} /></Field>
              <Field label="Contact email"><Input type="email" value={general.email} onChange={(e) => setGeneral({ ...general, email: e.target.value })} /></Field>
              <Field label="Language"><Select value={general.language} onChange={(e) => setGeneral({ ...general, language: e.target.value })} options={[{ value: 'en', label: 'English' }, { value: 'es', label: 'Español' }, { value: 'fr', label: 'Français' }]} /></Field>
              <Field label="Time zone"><Select value={general.timezone} onChange={(e) => setGeneral({ ...general, timezone: e.target.value })} options={['UTC-8', 'UTC-5', 'UTC+0', 'UTC+1', 'UTC+5:30']} /></Field>
              <Button className="self-start" size="sm" onClick={() => toast('Workspace details saved', 'success')}>Save details</Button>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Regional format" subtitle="How dates and numbers are displayed" />
            <CardBody className="flex flex-col gap-4">
              {[
                { label: 'Date format', value: 'MM / DD / YYYY' },
                { label: 'Number format', value: '1,234.56' },
                { label: 'Currency', value: 'USD ($)' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-3 p-3 rounded-lg" style={{ background: 'var(--surface-2)' }}>
                  <span className="text-sm">{item.label}</span><span className="text-sm fw-600">{item.value}</span>
                </div>
              ))}
              <div className="divider" />
              <div className="flex items-start gap-3">
                <Globe size={18} className="text-primary mt-1" />
                <p className="text-sm text-muted">Regional settings are applied across all dashboard pages and exports.</p>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {tab === 'appearance' && (
        <div className="grid grid-main">
          <Card>
            <CardHeader title="Theme customizer" subtitle="Changes are saved automatically to this browser" />
            <CardBody style={{ paddingTop: 6 }}><ThemeCustomizer /></CardBody>
          </Card>
          <Card>
            <CardHeader title="Live preview" subtitle="Sample surface" />
            <CardBody className="flex flex-col gap-4">
              <div className="flex items-center gap-3"><Badge variant="primary" dot>Primary</Badge><Badge variant="success" dot>Success</Badge><Badge variant="warning" dot>Warning</Badge></div>
              <Button>Primary button</Button>
              <Button variant="outline">Outline button</Button>
              <div className="p-4 rounded-lg" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                <p className="text-sm">This preview uses your current theme tokens, radius and font settings.</p>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {tab === 'notifications' && (
        <Card style={{ maxWidth: 620 }}>
          <CardHeader title="Notification preferences" subtitle="Control which updates reach you" />
          <CardBody className="flex flex-col gap-5">
            <Switch label="Email notifications" description="Receive important updates by email" checked={notifications.email} onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })} />
            <div className="divider" />
            <Switch label="Push notifications" description="Get instant alerts on your devices" checked={notifications.push} onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })} />
            <div className="divider" />
            <Switch label="Weekly digest" description="A summary of your workspace each Monday" checked={notifications.weekly} onChange={(e) => setNotifications({ ...notifications, weekly: e.target.checked })} />
            <div className="divider" />
            <Switch label="Security alerts" description="Sign-in attempts and account changes" checked={notifications.security} onChange={(e) => setNotifications({ ...notifications, security: e.target.checked })} />
          </CardBody>
        </Card>
      )}

      {tab === 'security' && (
        <Card style={{ maxWidth: 620 }}>
          <CardHeader title="Security" subtitle="Protect your workspace and account" />
          <CardBody className="flex flex-col gap-5">
            <div className="security-row">
              <span className="stat-icon" style={{ background: 'var(--success-soft, var(--primary-soft))', color: 'var(--success)' }}><ShieldCheck size={18} /></span>
              <div className="flex-1"><div className="fw-600 text-sm">Two-factor authentication</div><div className="text-xs text-muted">Add an extra layer of protection</div></div>
              <Switch checked={security.twoFactor} onChange={(e) => setSecurity({ ...security, twoFactor: e.target.checked })} aria-label="Two-factor authentication" />
            </div>
            <div className="security-row">
              <span className="stat-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><Bell size={18} /></span>
              <div className="flex-1"><div className="fw-600 text-sm">Login alerts</div><div className="text-xs text-muted">Notify me about new sign-ins</div></div>
              <Switch checked={security.loginAlerts} onChange={(e) => setSecurity({ ...security, loginAlerts: e.target.checked })} aria-label="Login alerts" />
            </div>
            <div className="security-row">
              <span className="stat-icon" style={{ background: 'var(--surface-2)', color: 'var(--text)' }}><Lock size={18} /></span>
              <div className="flex-1"><div className="fw-600 text-sm">Session timeout</div><div className="text-xs text-muted">Automatically sign out after inactivity</div></div>
              <div style={{ width: 150 }}><Select value={security.sessionTimeout} onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })} options={['15 minutes', '30 minutes', '1 hour', 'Never']} aria-label="Session timeout" /></div>
            </div>
            <div className="divider" />
            <Button variant="outline" className="self-start" onClick={() => toast('Security settings saved', 'success')}>Save security settings</Button>
          </CardBody>
        </Card>
      )}

      {tab === 'billing' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader title="Current plan" subtitle="Your subscription details" action={<Badge variant="primary">Pro</Badge>} />
            <CardBody className="flex flex-col gap-4">
              <div className="billing-price"><strong>$29</strong><span>/ month</span></div>
              <p className="text-sm text-muted">Billed monthly · Next payment December 20, 2026</p>
              <div className="divider" />
              {['Unlimited components', 'Full dashboard template', 'Theme customizer', 'Priority support'].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm"><ShieldCheck size={15} color="var(--success)" /> {feature}</div>
              ))}
              <Button variant="outline" className="self-start mt-2" onClick={() => toast('Plan management opened', 'info')}>Manage plan</Button>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Payment method" subtitle="Card used for billing" />
            <CardBody className="flex flex-col gap-4">
              <div className="payment-card">
                <div className="payment-card-chip" />
                <div className="mono">•••• •••• •••• 4242</div>
                <div className="flex justify-between mt-4 text-xs"><span>ALEX MORGAN</span><span>12/28</span></div>
              </div>
              <Button variant="outline" className="self-start" onClick={() => toast('Payment method update started', 'info')}>Update card</Button>
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  )
}
