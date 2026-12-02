import { useState } from 'react'
import { CalendarDays, Download, RefreshCw } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader, Segmented, Tabs } from '../components/ui'
import { PageHeader } from '../components/layout/PageHeader'
import {
  DonutChart, GroupedBarChart, MultiLineChart, PieChartCard, RadialChart,
  RevenueAreaChart, SimpleBarChart, StackedAreaChart,
} from '../components/charts/Charts'
import { barChartBoxVisit, devices, monthlyRevenue, revenueArea, singleUser, trafficSources } from '../data/mockData'
import { useUI } from '../context/UIContext'

export function ChartsPage() {
  const [tab, setTab] = useState('area')
  const [period, setPeriod] = useState('12m')
  const { toast } = useUI()

  const data = period === '6m' ? monthlyRevenue.slice(-6) : monthlyRevenue

  return (
    <div className="page">
      <PageHeader
        eyebrow="Insights"
        title="Charts"
        description="Interactive charts for every kind of data — responsive, themed and ready to reuse."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Charts' }]}
        actions={
          <>
            <Segmented size="sm" value={period} onChange={setPeriod} options={[{ value: '6m', label: '6 months' }, { value: '12m', label: '12 months' }]} />
            <Button variant="outline" icon={<RefreshCw size={15} />} onClick={() => toast('Chart data refreshed', 'success')}>Refresh</Button>
            <Button variant="outline" icon={<Download size={15} />} onClick={() => toast('Chart export ready', 'info')}>Export</Button>
          </>
        }
      />

      <Tabs
        variant="pill"
        value={tab}
        onChange={setTab}
        items={[
          { value: 'area', label: 'Area' },
          { value: 'bar', label: 'Bar' },
          { value: 'line', label: 'Line' },
          { value: 'pie', label: 'Pie & Donut' },
          { value: 'radial', label: 'Radial' },
        ]}
      />

      {tab === 'area' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader title="Area chart" subtitle="Revenue vs target" action={<Badge variant="primary">Recharts</Badge>} />
            <CardBody><RevenueAreaChart data={data} height={300} /></CardBody>
          </Card>
          <Card>
            <CardHeader title="Stacked area" subtitle="Revenue by category" />
            <CardBody><StackedAreaChart data={revenueArea} height={300} /></CardBody>
          </Card>
        </div>
      )}

      {tab === 'bar' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader title="Grouped bar chart" subtitle="Revenue vs target" />
            <CardBody><GroupedBarChart data={data} height={300} /></CardBody>
          </Card>
          <Card>
            <CardHeader title="Simple bar chart" subtitle="Weekly visits" />
            <CardBody><SimpleBarChart data={barChartBoxVisit.chartData} dataKey="visit" color="#0ea5e9" height={300} /></CardBody>
          </Card>
        </div>
      )}

      {tab === 'line' && (
        <Card>
          <CardHeader title="Multi-line chart" subtitle="Visits and clicks trend" />
          <CardBody><MultiLineChart data={singleUser.chart.data} height={340} /></CardBody>
        </Card>
      )}

      {tab === 'pie' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader title="Pie chart" subtitle="Traffic sources" />
            <CardBody><PieChartCard data={trafficSources} height={300} /></CardBody>
          </Card>
          <Card>
            <CardHeader title="Donut chart" subtitle="Traffic sources breakdown" />
            <CardBody><DonutChart data={trafficSources} height={300} innerRadius={60} outerRadius={95} /></CardBody>
          </Card>
        </div>
      )}

      {tab === 'radial' && (
        <div className="grid grid-2">
          <Card>
            <CardHeader title="Radial bar chart" subtitle="Device distribution" />
            <CardBody><RadialChart data={devices} height={320} /></CardBody>
          </Card>
          <Card>
            <CardHeader title="Chart legend & tooltip" subtitle="Built-in interactivity" />
            <CardBody className="flex flex-col gap-4">
              {trafficSources.map((source) => (
                <div key={source.name} className="flex items-center gap-3">
                  <span className="legend-swatch" style={{ background: source.color }} />
                  <span className="flex-1 text-sm">{source.name}</span>
                  <span className="text-sm fw-600">{source.value}</span>
                </div>
              ))}
              <div className="divider" />
              <p className="text-sm">Hover any chart to see a themed tooltip. Legends, axes and grid lines adapt to the active theme automatically.</p>
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  )
}
