import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen, Sparkles, X } from 'lucide-react'
import { NAV_SECTIONS } from '../../constants/navigation'
import { useUI } from '../../context/UIContext'

export function Sidebar() {
  const { sidebarOpen, closeSidebar, sidebarCollapsed, toggleCollapsed } = useUI()
  const location = useLocation()

  useEffect(() => { closeSidebar() }, [location.pathname, closeSidebar])

  return (
    <>
      {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar} aria-hidden="true" />}
      <aside className={`sidebar ${sidebarOpen ? 'mobile-open' : ''} ${sidebarCollapsed ? 'collapsed' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <Link to="/" className="flex items-center gap-3" aria-label="Nova UI home" onClick={closeSidebar}>
            <span className="brand-mark"><Sparkles size={18} fill="currentColor" /></span>
            <span className="brand-name">nova<span>ui</span></span>
          </Link>
          <span className="brand-badge">PRO</span>
          <button type="button" className="sidebar-close btn btn-icon btn-sm" aria-label="Close navigation" onClick={closeSidebar}>
            <X size={18} />
          </button>
        </div>

        <button
          type="button"
          className="sidebar-toggle"
          onClick={toggleCollapsed}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? <PanelLeftOpen size={14} /> : <PanelLeftClose size={14} />}
        </button>

        <div className="sidebar-scroll">
          {NAV_SECTIONS.map((section) => (
            <nav className="nav-section" key={section.title} aria-label={section.title}>
              <div className="nav-section-title">{section.title}</div>
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeSidebar}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  title={sidebarCollapsed ? item.label : undefined}
                  end={item.to === '/dashboard'}
                >
                  <item.icon size={18} strokeWidth={1.9} />
                  <span className="nav-label">{item.label}</span>
                  {item.badge && <span className="nav-count">{item.badge}</span>}
                </NavLink>
              ))}
            </nav>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-upgrade">
            <h4>Upgrade to Pro</h4>
            <p>Unlock all components and layouts.</p>
            <Link className="btn btn-primary btn-sm w-full" to="/components" onClick={closeSidebar}>Explore library</Link>
          </div>
        </div>
      </aside>
    </>
  )
}
