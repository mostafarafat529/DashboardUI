import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, CalendarDays, Download } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader, Dropdown, Progress, Segmented } from '../components/ui'
import { PageHeader } from '../components/layout/PageHeader'
import { DonutChart, GroupedBarChart, RadialChart, RevenueAreaChart } from '../components/charts/Charts'
import { devices, monthlyRevenue, trafficSources } from '../data/mockData'
import { useUI } from '../context/UIContext'

const KPIS = [
  { label: 'Sessions', value: '428,930', change: '+12.4%', up: true },
  { label: 'Avg. duration', value: '3m 42s', change: '+5.8%', up: true },
  { label: 'Bounce rate', value: '32.6%', change: '-2.3%', up: false },
  { label: 'Conversions', value: '9,482', change: '+18.1%', up: true },
]

const PAGES = [
  { path: '/', views: 148230, change: 12.4 },
  { path: '/components', views: 92410, change: 8.2 },
  { path: '/dashboard', views: 71380, change: -3.1 },
  { path: '/icons', views: 48920, change: 22.6 },
  { path: '/pricing', views: 31740, change: 4.8 },
]

export function AnalyticsPage() {
  const [period, setPeriod] = useState('month')
  const { toast } = useUI()

  return (
    <div className="page">
      <PageHeader
        eyebrow="Insights"
        title="Analytics"
        description="Understand how people discover and use your product."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Analytics' }]}
        actions={
          <>
            <Segmented value={period} onChange={setPeriod} options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} />
            <Button variant="outline" icon={<Download size={15} />} onClick={() => toast('Analytics export queued', 'info')}>Export</Button>
          </>
        }
      />

      <div className="grid grid-4">
        {KPIS.map((kpi) => (
          <Card key={kpi.label} className="stat-card">
            <div className="stat-label">{kpi.label}</div>
            <div className="stat-value">{kpi.value}</div>
            <div className="stat-bottom">
              <span className={`stat-trend ${kpi.up ? 'up' : 'down'}`}>
                {kpi.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {kpi.change}
              </span>
              <span>vs previous period</span>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader title="Traffic over time" subtitle="Sessions and conversions" action={<Badge variant="primary">Live data</Badge>} />
        <CardBody><RevenueAreaChart data={monthlyRevenue} height={320} /></CardBody>
      </Card>

      <div className="grid grid-2">
        <Card>
          <CardHeader title="Traffic sources" subtitle="Where visitors come from" />
          <CardBody><DonutChart data={trafficSources} /></CardBody>
        </Card>
        <Card>
          <CardHeader title="Devices" subtitle="Sessions by device type" />
          <CardBody><RadialChart data={devices} /></CardBody>
        </Card>
      </div>

      <div className="grid grid-main">
        <Card>
          <CardHeader title="Revenue vs target" subtitle="Monthly performance" />
          <CardBody><GroupedBarChart data={monthlyRevenue} height={300} /></CardBody>
        </Card>
        <Card>
          <CardHeader title="Top pages" subtitle="Most visited routes" />
          <div>
            {PAGES.map((page) => (
              <div key={page.path} className="list-row">
                <div className="list-row-main">
                  <div className="list-row-title mono">{page.path}</div>
                  <div className="list-row-sub">{page.views.toLocaleString()} views</div>
                  <div style={{ marginTop: 6 }}><Progress value={Math.min(100, page.views / 1500)} variant={page.change >= 0 ? 'success' : 'warning'} /></div>
                </div>
                <span className={`stat-trend ${page.change >= 0 ? 'up' : 'down'}`}>{page.change >= 0 ? '+' : ''}{page.change}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
