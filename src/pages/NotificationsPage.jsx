import { useState } from 'react'
import { Bell, BellOff, CheckCheck, Mail, Monitor, Settings2, Smartphone, Trash2 } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader, EmptyState, NotificationList, Segmented, Switch } from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { useUI } from '../context/UIContext'

export function NotificationsPage() {
  const [tab, setTab] = useState('all')
  const { notifications, unreadCount, markAllRead, clearNotifications } = useUI()
  const [prefs, setPrefs] = useState({ email: true, push: true, desktop: false, marketing: false })

  const visible = tab === 'unread' ? notifications.filter((n) => n.unread) : notifications

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="Insights" title="Notifications" icon={Bell}
        description="Stay on top of orders, payments and important workspace updates."
        breadcrumb="Notifications" count={notifications.length}
        actions={
          <>
            <Button variant="outline" icon={<CheckCheck size={15} />} onClick={markAllRead} disabled={!unreadCount}>Mark all read</Button>
            <Button variant="outline" icon={<Trash2 size={15} />} onClick={() => clearNotifications()} disabled={!notifications.length}>Clear all</Button>
          </>
        }
      />

      <div className="grid grid-main">
        <Card>
          <div className="table-toolbar">
            <Segmented value={tab} onChange={setTab} options={[
              { value: 'all', label: `All (${notifications.length})` },
              { value: 'unread', label: `Unread (${unreadCount})` },
            ]} />
            {unreadCount > 0 && <Badge variant="primary" dot>{unreadCount} new</Badge>}
          </div>
          {visible.length === 0 ? (
            <EmptyState icon={BellOff} title="Nothing to show" description="You're all caught up — no notifications here." />
          ) : (
            <CardBody style={{ paddingTop: 6 }}><NotificationList limit={0} showActions={false} /></CardBody>
          )}
        </Card>

        <Card>
          <CardHeader title="Delivery preferences" subtitle="Choose how you receive updates" />
          <CardBody className="flex flex-col gap-5">
            <div className="notification-pref">
              <span className="stat-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><Mail size={17} /></span>
              <Switch label="Email" description="Summaries sent to your inbox" checked={prefs.email} onChange={(e) => setPrefs({ ...prefs, email: e.target.checked })} />
            </div>
            <div className="notification-pref">
              <span className="stat-icon" style={{ background: 'var(--info-soft, var(--primary-soft))', color: 'var(--info)' }}><Smartphone size={17} /></span>
              <Switch label="Push" description="Instant mobile notifications" checked={prefs.push} onChange={(e) => setPrefs({ ...prefs, push: e.target.checked })} />
            </div>
            <div className="notification-pref">
              <span className="stat-icon" style={{ background: 'var(--surface-2)', color: 'var(--text)' }}><Monitor size={17} /></span>
              <Switch label="Desktop" description="Alerts while you're browsing" checked={prefs.desktop} onChange={(e) => setPrefs({ ...prefs, desktop: e.target.checked })} />
            </div>
            <div className="notification-pref">
              <span className="stat-icon" style={{ background: 'var(--warning-soft, var(--primary-soft))', color: 'var(--warning)' }}><Settings2 size={17} /></span>
              <Switch label="Product updates" description="News and feature announcements" checked={prefs.marketing} onChange={(e) => setPrefs({ ...prefs, marketing: e.target.checked })} />
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
