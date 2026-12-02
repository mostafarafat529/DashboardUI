import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { Spinner, ToastStack } from './components/ui'
import { ThemeFab } from './components/layout/ThemeFab'

const LandingPage = lazy(() => import('./pages/LandingPage.jsx').then((m) => ({ default: m.LandingPage })))
const DashboardOverview = lazy(() => import('./pages/DashboardOverview.jsx').then((m) => ({ default: m.DashboardOverview })))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage.jsx').then((m) => ({ default: m.AnalyticsPage })))
const ChartsPage = lazy(() => import('./pages/ChartsPage.jsx').then((m) => ({ default: m.ChartsPage })))
const ComponentsPage = lazy(() => import('./features/components-library/ComponentsPage.jsx').then((m) => ({ default: m.ComponentsPage })))
const IconsPage = lazy(() => import('./pages/IconsPage.jsx').then((m) => ({ default: m.IconsPage })))
const UsersPage = lazy(() => import('./pages/UsersPage.jsx').then((m) => ({ default: m.UsersPage })))
const ProductsPage = lazy(() => import('./pages/ProductsPage.jsx').then((m) => ({ default: m.ProductsPage })))
const OrdersPage = lazy(() => import('./pages/OrdersPage.jsx').then((m) => ({ default: m.OrdersPage })))
const TablesPage = lazy(() => import('./pages/TablesPage.jsx').then((m) => ({ default: m.TablesPage })))
const TimelinePage = lazy(() => import('./pages/TimelinePage.jsx').then((m) => ({ default: m.TimelinePage })))
const ActivityPage = lazy(() => import('./pages/ActivityPage.jsx').then((m) => ({ default: m.ActivityPage })))
const NotificationsPage = lazy(() => import('./pages/NotificationsPage.jsx').then((m) => ({ default: m.NotificationsPage })))
const CalendarPage = lazy(() => import('./pages/CalendarPage.jsx').then((m) => ({ default: m.CalendarPage })))
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx').then((m) => ({ default: m.ProfilePage })))
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx').then((m) => ({ default: m.SettingsPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx').then((m) => ({ default: m.NotFoundPage })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function PageFallback() {
  return (
    <div className="page-loading" role="status" aria-label="Loading page">
      <Spinner size="lg" />
      <span>Loading page…</span>
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardOverview />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/charts" element={<ChartsPage />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/icons" element={<IconsPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/tables" element={<TablesPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      <ToastStack />
      <ThemeFab />
    </>
  )
}
