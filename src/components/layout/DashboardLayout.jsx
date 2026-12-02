import { Outlet } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function DashboardLayout() {
  const { sidebarCollapsed } = useUI()
  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <div className="app-main">
        <Navbar />
        <main id="main-content" className="app-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
