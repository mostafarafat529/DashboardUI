import {
  Activity, BarChart3, Bell, Boxes, CalendarDays, History, LayoutDashboard,
  Package, PieChart, Settings, ShoppingCart, Sparkles, Table2, UserRound, Users,
} from 'lucide-react'

export const NAV_SECTIONS = [
  {
    title: 'Workspace',
    items: [
      { label: 'Overview', to: '/dashboard', icon: LayoutDashboard },
      { label: 'Analytics', to: '/analytics', icon: BarChart3 },
      { label: 'Components', to: '/components', icon: Boxes },
      { label: 'Icons', to: '/icons', icon: Sparkles },
    ],
  },
  {
    title: 'Management',
    items: [
      { label: 'Users', to: '/users', icon: Users },
      { label: 'Products', to: '/products', icon: Package },
      { label: 'Orders', to: '/orders', icon: ShoppingCart },
      { label: 'Data Tables', to: '/tables', icon: Table2 },
    ],
  },
  {
    title: 'Insights',
    items: [
      { label: 'Charts', to: '/charts', icon: PieChart },
      { label: 'Timeline', to: '/timeline', icon: History },
      { label: 'Activity Logs', to: '/activity', icon: Activity, badge: '12' },
      { label: 'Notifications', to: '/notifications', icon: Bell },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Calendar', to: '/calendar', icon: CalendarDays },
      { label: 'Profile', to: '/profile', icon: UserRound },
      { label: 'Settings', to: '/settings', icon: Settings },
    ],
  },
]

export const ALL_PAGES = NAV_SECTIONS.flatMap((section) =>
  section.items.map((item) => ({ ...item, group: section.title }))
)

export const FOOTER_LINKS = [
  { label: 'Components', to: '/components' },
  { label: 'Icons', to: '/icons' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Settings', to: '/settings' },
]
