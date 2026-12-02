import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, CalendarDays, Download, Eye, MoreHorizontal, Plus,
  ShoppingBag, Users, Wallet,
} from 'lucide-react'
import {
  Avatar, Badge, Button, Card, CardBody, CardFooter, CardHeader, Dropdown, IconButton,
} from '../components/ui'
import { PageHeader } from '../components/layout/PageHeader'
import { MiniLine, RevenueAreaChart, SimpleBarChart } from '../components/charts/Charts'
import {
  activities, barChartBoxVisit, monthlyRevenue, statCards, topDealUsers, transactions,
} from '../data/mockData'
import { useUI } from '../context/UIContext'

const RANGES = ['7 days', '30 days', '90 days', '12 months']

export function DashboardOverview() {
  const [range, setRange] = useState('30 days')
  const { toast } = useUI()
  const chartData = useMemo(() => range === '7 days' ? monthlyRevenue.slice(-7) : monthlyRevenue, [range])

  return (
    <div className="page">
      <PageHeader
        eyebrow="Dashboard"
        title="Good morning, Alex 👋"
        description="Here's what's happening with your store today."
        breadcrumbs={[{ label: 'Dashboard' }, { label: 'Overview' }]}
        actions={
          <>
            <Dropdown trigger={({ toggle }) => <Button variant="outline" icon={<CalendarDays size={15} />} onClick={toggle}>{range}</Button>}>
              {({ close }) => RANGES.map((item) => (
                <button key={item} type="button" className={`dropdown-item ${range === item ? 'active' : ''}`} onClick={() => { setRange(item); close() }}>{item}</button>
              ))}
            </Dropdown>
            <Button variant="outline" icon={<Download size={15} />} onClick={() => toast('Report export started', 'info')}>Export</Button>
            <Button icon={<Plus size={16} />} onClick={() => toast('Quick action created', 'success')}>New report</Button>
          </>
        }
      />

      <div className="grid grid-4">
        {statCards.map((stat) => (
          <Card key={stat.id} hover className="stat-card">
            <div className="stat-top">
              <div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">{stat.value}</div>
              </div>
              <span className="stat-icon" style={{ background: `color-mix(in srgb, ${stat.color} 14%, transparent)`, color: stat.color }}>
                <stat.icon size={19} />
              </span>
            </div>
            <div className="stat-bottom">
              <span className={`stat-trend ${stat.trend}`}>{stat.trend === 'up' ? '↑' : '↓'} {Math.abs(stat.change)}%</span>
              <span>vs last month</span>
            </div>
            <MiniLine data={stat.series} dataKey="v" color={stat.color} height={48} />
          </Card>
        ))}
      </div>

      <div className="grid grid-main">
        <Card>
          <CardHeader
            title="Revenue overview"
            subtitle={`Performance for ${range.toLowerCase()}`}
            action={<Button variant="ghost" size="sm" icon={<MoreHorizontal size={16} />} onClick={() => toast('Chart options opened', 'info')} />}
          />
          <CardBody>
            <RevenueAreaChart data={chartData} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Top deals" subtitle="Highest value customers" action={<Link to="/users" className="btn btn-ghost btn-sm">View all</Link>} />
          <div>
            {topDealUsers.map((user) => (
              <div className="list-row" key={user.id}>
                <Avatar name={user.username} size="sm" />
                <div className="list-row-main">
                  <div className="list-row-title">{user.username}</div>
                  <div className="list-row-sub">{user.email}</div>
                </div>
                <strong style={{ fontSize: 13 }}>${user.amount}</strong>
              </div>
            ))}
          </div>
          <CardFooter>
            <Link to="/orders" className="btn btn-ghost btn-sm w-full">View all orders <ArrowRight size={14} /></Link>
          </CardFooter>
        </Card>
      </div>

      <div className="grid grid-3">
        <Card>
          <CardHeader title="Weekly visits" subtitle="Traffic across the week" />
          <CardBody><SimpleBarChart data={barChartBoxVisit.chartData} dataKey="visit" color="#0ea5e9" height={210} /></CardBody>
        </Card>
        <Card>
          <CardHeader title="Recent activity" subtitle="Latest updates" action={<Link to="/activity" className="btn btn-ghost btn-sm">All activity</Link>} />
          <CardBody className="flex flex-col gap-4" style={{ paddingTop: 12 }}>
            {activities.slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <span className={`timeline-dot ${item.variant}`} style={{ position: 'static', marginTop: 5 }} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm fw-600">{item.title}</div>
                  <div className="text-xs text-muted truncate">{item.description}</div>
                  <div className="text-xs text-subtle mt-1">{item.time}</div>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Quick actions" subtitle="Common tasks" />
          <CardBody className="flex flex-col gap-3">
            {[
              { label: 'Add new user', icon: Users, to: '/users' },
              { label: 'Create product', icon: ShoppingBag, to: '/products' },
              { label: 'View transactions', icon: Wallet, to: '/orders' },
              { label: 'Open component library', icon: ArrowUpRight, to: '/components' },
            ].map(({ label, icon: _Icon, to }) => (
              <Link key={label} to={to} className="flex items-center gap-3 p-3 rounded-lg hover-surface" style={{ border: '1px solid var(--border)' }}>
                <span className="stat-icon" style={{ width: 34, height: 34, background: 'var(--primary-soft)', color: 'var(--primary)' }}><_Icon size={16} /></span>
                <span className="text-sm fw-600 flex-1">{label}</span>
                <ArrowRight size={15} className="text-muted" />
              </Link>
            ))}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader title="Recent transactions" subtitle="Latest payment activity" action={<IconButton label="More options" onClick={() => toast('No further options in demo', 'info')}><MoreHorizontal size={17} /></IconButton>} />
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th><th /></tr></thead>
            <tbody>
              {transactions.map((item) => (
                <tr key={item.id}>
                  <td><div className="flex items-center gap-3"><Avatar name={item.name} size="sm" /><div><div className="cell-strong">{item.name}</div><div className="text-xs text-muted">{item.email}</div></div></div></td>
                  <td className="text-muted">{item.date}</td>
                  <td className="cell-strong">{item.amount}</td>
                  <td><Badge variant={item.status === 'success' ? 'success' : item.status === 'pending' ? 'warning' : 'danger'} dot>{item.status}</Badge></td>
                  <td><Button variant="ghost" size="sm" shape="icon" aria-label="View transaction" onClick={() => toast(`Transaction ${item.id} selected`, 'info')}><Eye size={15} /></Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
