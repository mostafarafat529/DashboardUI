import { CreditCard, ShoppingBag, TrendingUp, Users as UsersIcon } from 'lucide-react'

const week = [
  { name: 'Mon' }, { name: 'Tue' }, { name: 'Wed' }, { name: 'Thu' },
  { name: 'Fri' }, { name: 'Sat' }, { name: 'Sun' },
]

const series = (key, values) => week.map((item, i) => ({ ...item, [key]: values[i] }))

export const statCards = [
  {
    id: 'revenue', label: 'Total Revenue', value: '$84,254', change: 12.8, trend: 'up',
    icon: CreditCard, color: 'var(--primary)', series: series('v', [42, 51, 47, 63, 59, 71, 78]),
  },
  {
    id: 'users', label: 'Active Users', value: '12,847', change: 8.2, trend: 'up',
    icon: UsersIcon, color: 'var(--success)', series: series('v', [36, 43, 39, 52, 58, 61, 70]),
  },
  {
    id: 'orders', label: 'Total Orders', value: '3,962', change: 4.6, trend: 'up',
    icon: ShoppingBag, color: 'var(--secondary)', series: series('v', [28, 32, 41, 38, 47, 44, 55]),
  },
  {
    id: 'growth', label: 'Conversion Rate', value: '3.24%', change: -2.1, trend: 'down',
    icon: TrendingUp, color: 'var(--warning)', series: series('v', [55, 49, 52, 44, 47, 41, 38]),
  },
]

export const chartBoxUser = {
  title: 'Total Users', number: '11,238', dataKey: 'users', percentage: 45, color: '#6d5cf6', icon: UsersIcon,
  chartData: series('users', [400, 600, 500, 700, 400, 500, 450]),
}
export const chartBoxProduct = {
  title: 'Total Products', number: '1,238', dataKey: 'products', percentage: 21, color: '#0ea5e9', icon: ShoppingBag,
  chartData: series('products', [320, 480, 410, 530, 390, 470, 520]),
}
export const chartBoxRevenue = {
  title: 'Total Revenue', number: '$56,432', dataKey: 'revenue', percentage: -12, color: '#10b981', icon: CreditCard,
  chartData: series('revenue', [400, 600, 500, 700, 400, 500, 450]),
}
export const chartBoxConversion = {
  title: 'Conversion Rate', number: '2.64%', dataKey: 'ratio', percentage: 12, color: '#f59e0b', icon: TrendingUp,
  chartData: series('ratio', [300, 420, 380, 510, 430, 390, 480]),
}

export const barChartBoxRevenue = {
  title: 'Profit Earned', dataKey: 'profit', color: '#6d5cf6',
  chartData: series('profit', [4000, 3000, 2000, 2780, 1890, 2390, 3490]),
}
export const barChartBoxVisit = {
  title: 'Total Visits', dataKey: 'visit', color: '#0ea5e9',
  chartData: series('visit', [4000, 3000, 2000, 2780, 1890, 2390, 3490]),
}

export const revenueArea = week.map((item, i) => ({
  ...item,
  electronics: [4200, 3100, 5200, 4100, 5900, 4800, 6700][i],
  clothing: [2800, 3600, 2200, 4300, 3100, 3900, 4200][i],
  books: [1600, 1900, 1400, 2300, 1800, 2100, 2600][i],
}))

export const trafficSources = [
  { name: 'Direct', value: 420, color: '#6d5cf6' },
  { name: 'Organic', value: 310, color: '#0ea5e9' },
  { name: 'Referral', value: 220, color: '#10b981' },
  { name: 'Social', value: 180, color: '#f59e0b' },
]

export const devices = [
  { name: 'Desktop', value: 58, color: '#6d5cf6' },
  { name: 'Mobile', value: 29, color: '#0ea5e9' },
  { name: 'Tablet', value: 13, color: '#f59e0b' },
]

export const monthlyRevenue = [
  { name: 'Jan', revenue: 4200, target: 3800 },
  { name: 'Feb', revenue: 5100, target: 4200 },
  { name: 'Mar', revenue: 4800, target: 4600 },
  { name: 'Apr', revenue: 6300, target: 5000 },
  { name: 'May', revenue: 5900, target: 5400 },
  { name: 'Jun', revenue: 7400, target: 6000 },
  { name: 'Jul', revenue: 6900, target: 6400 },
  { name: 'Aug', revenue: 8200, target: 7000 },
]

export const topDealUsers = [
  { id: 1, username: 'Elva McDonald', email: 'elva@gmail.com', amount: '3,668', initials: 'EM' },
  { id: 2, username: 'Linnie Nelson', email: 'linnie@gmail.com', amount: '3,256', initials: 'LN' },
  { id: 3, username: 'Brent Reeves', email: 'brent@gmail.com', amount: '2,998', initials: 'BR' },
  { id: 4, username: 'Adeline Watson', email: 'adeline@gmail.com', amount: '2,512', initials: 'AW' },
  { id: 5, username: 'Juan Harrington', email: 'juan@gmail.com', amount: '2,134', initials: 'JH' },
]

export const users = [
  { id: 1, firstName: 'Eula', lastName: 'Hubbard', email: 'eula.hubbard@gmail.com', phone: '+1 202 555 0142', role: 'Admin', status: 'active', joined: '2026-01-12', initials: 'EH' },
  { id: 2, firstName: 'Stella', lastName: 'Manning', email: 'stella.m@gmail.com', phone: '+1 202 555 0178', role: 'Editor', status: 'active', joined: '2026-01-18', initials: 'SM' },
  { id: 3, firstName: 'Mary', lastName: 'Greer', email: 'mary.greer@hottmail.com', phone: '+1 202 555 0193', role: 'Viewer', status: 'pending', joined: '2026-02-02', initials: 'MG' },
  { id: 4, firstName: 'Mildred', lastName: 'Williamson', email: 'mildred.w@gmail.com', phone: '+1 202 555 0114', role: 'Editor', status: 'active', joined: '2026-02-09', initials: 'MW' },
  { id: 5, firstName: 'Jose', lastName: 'Gross', email: 'jose.gross@yahoo.com', phone: '+1 202 555 0161', role: 'Viewer', status: 'suspended', joined: '2026-02-14', initials: 'JG' },
  { id: 6, firstName: 'Jeremy', lastName: 'Sharp', email: 'jeremy.sharp@mail.com', phone: '+1 202 555 0155', role: 'Admin', status: 'active', joined: '2026-03-01', initials: 'JS' },
  { id: 7, firstName: 'Christina', lastName: 'Lowe', email: 'christina.lowe@gmail.com', phone: '+1 202 555 0129', role: 'Viewer', status: 'active', joined: '2026-03-08', initials: 'CL' },
  { id: 8, firstName: 'Garrett', lastName: 'Dean', email: 'garrett.dean@mail.com', phone: '+1 202 555 0187', role: 'Editor', status: 'pending', joined: '2026-03-16', initials: 'GD' },
  { id: 9, firstName: 'Leah', lastName: 'Parsons', email: 'leah.parsons@gmail.com', phone: '+1 202 555 0136', role: 'Viewer', status: 'active', joined: '2026-04-03', initials: 'LP' },
  { id: 10, firstName: 'Elnora', lastName: 'Reid', email: 'elnora.reid@gmail.com', phone: '+1 202 555 0170', role: 'Editor', status: 'active', joined: '2026-04-11', initials: 'ER' },
  { id: 11, firstName: 'Charlotte', lastName: 'Cruz', email: 'charlotte.cruz@gmail.com', phone: '+1 202 555 0148', role: 'Viewer', status: 'suspended', joined: '2026-04-22', initials: 'CC' },
  { id: 12, firstName: 'Sara', lastName: 'Harper', email: 'sara.harper@hotmail.com', phone: '+1 202 555 0199', role: 'Admin', status: 'active', joined: '2026-05-06', initials: 'SH' },
]

export const products = [
  { id: 1, title: 'PlayStation 5 Digital', producer: 'Sony', category: 'Gaming', price: 499.99, stock: 24, status: 'in-stock', emoji: '🎮' },
  { id: 2, title: 'Dell XPS 15 Laptop', producer: 'Dell', category: 'Computers', price: 1499.00, stock: 8, status: 'in-stock', emoji: '💻' },
  { id: 3, title: 'Samsung 4K Smart TV', producer: 'Samsung', category: 'Electronics', price: 899.49, stock: 0, status: 'out-of-stock', emoji: '📺' },
  { id: 4, title: 'iPhone 15 Pro Max', producer: 'Apple', category: 'Mobile', price: 1199.00, stock: 15, status: 'in-stock', emoji: '📱' },
  { id: 5, title: 'Logitech MX Master 3', producer: 'Logitech', category: 'Accessories', price: 99.49, stock: 42, status: 'in-stock', emoji: '🖱️' },
  { id: 6, title: 'Rode Podcast Microphone', producer: 'Rode', category: 'Audio', price: 229.00, stock: 6, status: 'low-stock', emoji: '🎙️' },
  { id: 7, title: 'Sony Bravia OLED', producer: 'Sony', category: 'Electronics', price: 1799.49, stock: 3, status: 'low-stock', emoji: '📺' },
  { id: 8, title: 'Acer Aspire 16', producer: 'Acer', category: 'Computers', price: 799.99, stock: 19, status: 'in-stock', emoji: '💻' },
]

export const orders = [
  { id: 'NV-1048', customer: 'Eula Hubbard', product: 'PlayStation 5 Digital', amount: 499.99, status: 'completed', date: '2026-11-18' },
  { id: 'NV-1047', customer: 'Stella Manning', product: 'Dell XPS 15 Laptop', amount: 1499.00, status: 'processing', date: '2026-11-18' },
  { id: 'NV-1046', customer: 'Mary Greer', product: 'iPhone 15 Pro Max', amount: 1199.00, status: 'shipped', date: '2026-11-17' },
  { id: 'NV-1045', customer: 'Mildred Williamson', product: 'Logitech MX Master 3', amount: 99.49, status: 'completed', date: '2026-11-16' },
  { id: 'NV-1044', customer: 'Jose Gross', product: 'Samsung 4K Smart TV', amount: 899.49, status: 'cancelled', date: '2026-11-15' },
  { id: 'NV-1043', customer: 'Jeremy Sharp', product: 'Rode Podcast Microphone', amount: 229.00, status: 'processing', date: '2026-11-14' },
  { id: 'NV-1042', customer: 'Christina Lowe', product: 'Acer Aspire 16', amount: 799.99, status: 'shipped', date: '2026-11-13' },
  { id: 'NV-1041', customer: 'Garrett Dean', product: 'Sony Bravia OLED', amount: 1799.49, status: 'completed', date: '2026-11-12' },
]

export const transactions = [
  { id: 1, name: 'Eula Hubbard', email: 'elva@gmail.com', amount: '+$2,668.00', date: 'Today, 09:42', status: 'success', initials: 'EM' },
  { id: 2, name: 'Linnie Nelson', email: 'linnie@gmail.com', amount: '+$1,256.00', date: 'Today, 08:15', status: 'success', initials: 'LN' },
  { id: 3, name: 'Brent Reeves', email: 'brent@gmail.com', amount: '-$320.00', date: 'Yesterday, 17:20', status: 'pending', initials: 'BR' },
  { id: 4, name: 'Adeline Watson', email: 'adeline@gmail.com', amount: '+$2,512.00', date: 'Yesterday, 14:08', status: 'success', initials: 'AW' },
  { id: 5, name: 'Juan Harrington', email: 'juan@gmail.com', amount: '+$1,134.00', date: 'Nov 17, 11:33', status: 'failed', initials: 'JH' },
]

export const activities = [
  { id: 1, type: 'order', title: 'New order placed', description: 'Order #NV-1048 by Eula Hubbard', time: '2 minutes ago', variant: 'success' },
  { id: 2, type: 'user', title: 'New user registered', description: 'Sara Harper joined the workspace', time: '1 hour ago', variant: '' },
  { id: 3, type: 'payment', title: 'Payment received', description: '$2,512.00 from Adeline Watson', time: '3 hours ago', variant: 'success' },
  { id: 4, type: 'warning', title: 'Low stock alert', description: 'Samsung 4K Smart TV is out of stock', time: '5 hours ago', variant: 'warning' },
  { id: 5, type: 'system', title: 'Report generated', description: 'Monthly analytics report is ready', time: 'Yesterday', variant: '' },
  { id: 6, type: 'error', title: 'Payment failed', description: 'Transaction #TR-8821 was declined', time: 'Yesterday', variant: 'danger' },
]

export const timelineItems = [
  { id: 1, time: 'Today · 10:24', title: 'Order shipped', description: 'Order #NV-1046 handed to carrier', variant: 'success', icon: 'package' },
  { id: 2, time: 'Today · 09:12', title: 'Payment confirmed', description: '$1,199.00 received from Mary Greer', variant: 'success', icon: 'payment' },
  { id: 3, time: 'Yesterday · 16:40', title: 'Product updated', description: 'Inventory for PlayStation 5 Digital synced', variant: '', icon: 'edit' },
  { id: 4, time: 'Yesterday · 13:05', title: 'New team member', description: 'Sara Harper was added as Administrator', variant: '', icon: 'user' },
  { id: 5, time: 'Nov 17 · 11:33', title: 'Payment failed', description: 'Transaction #TR-8821 requires attention', variant: 'danger', icon: 'alert' },
  { id: 6, time: 'Nov 16 · 08:20', title: 'Weekly report ready', description: 'Analytics summary for week 46 published', variant: 'warning', icon: 'report' },
]

export const calendarEvents = {
  3: [{ title: 'Design sync', color: 'primary' }],
  7: [{ title: 'Q4 review', color: 'success' }],
  12: [{ title: 'Release v2.4', color: 'primary' }, { title: 'Team lunch', color: 'warning' }],
  18: [{ title: 'Client demo', color: 'info' }],
  24: [{ title: 'Sprint planning', color: 'success' }],
  28: [{ title: 'Retrospective', color: 'primary' }],
}

export const singleUser = {
  name: 'Alex Morgan', role: 'Administrator', email: 'alex@nova-ui.dev',
  phone: '+1 202 555 0100', location: 'San Francisco, CA', joined: 'January 2025',
  chart: {
    dataKeys: [{ name: 'visits', color: '#6d5cf6' }, { name: 'clicks', color: '#0ea5e9' }],
    data: [
      { name: 'Mon', visits: 4000, clicks: 2400 }, { name: 'Tue', visits: 3000, clicks: 1398 },
      { name: 'Wed', visits: 2000, clicks: 3800 }, { name: 'Thu', visits: 2780, clicks: 3908 },
      { name: 'Fri', visits: 1890, clicks: 4800 }, { name: 'Sat', visits: 2390, clicks: 3800 },
      { name: 'Sun', visits: 3490, clicks: 4300 },
    ],
  },
}
