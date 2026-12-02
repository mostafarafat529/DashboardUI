import { useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell, Check, ChevronDown, LogOut, Maximize2, Menu, Moon, Search,
  Settings, Sun, UserRound, X,
} from 'lucide-react'
import { ALL_PAGES } from '../../constants/navigation'
import { COMPONENT_INDEX } from '../../data/componentRegistry'
import { useTheme } from '../../context/ThemeContext'
import { useUI } from '../../context/UIContext'
import { useClickOutside } from '../../hooks/useClickOutside'
import { Avatar, Button, Dropdown, NotificationList } from '../ui'

export function Navbar() {
  const { toggleSidebar } = useUI()
  const { resolvedMode, updateTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef(null)
  useClickOutside(searchRef, () => setSearchOpen(false), searchOpen)

  const pageTitle = useMemo(() => {
    if (location.pathname === '/dashboard') return 'Overview'
    const found = ALL_PAGES.find((p) => p.to === location.pathname)
    return found?.label || 'Dashboard'
  }, [location.pathname])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    const pages = ALL_PAGES
      .filter((p) => p.label.toLowerCase().includes(term) || p.group.toLowerCase().includes(term))
      .slice(0, 5)
      .map((p) => ({ type: 'page', id: p.to, label: p.label, sub: p.group, to: p.to }))
    const components = COMPONENT_INDEX
      .filter((c) => c.name.toLowerCase().includes(term) || c.category.toLowerCase().includes(term))
      .slice(0, 5)
      .map((c) => ({ type: 'component', id: c.id, label: c.name, sub: `${c.category} component` }))
    return [...pages, ...components].slice(0, 8)
  }, [query])

  const goTo = (result) => {
    if (result.type === 'page') navigate(result.to)
    else navigate('/components', { state: { focus: result.id } })
    setQuery('')
    setSearchOpen(false)
  }

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      /* fullscreen unavailable */
    }
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <Button variant="ghost" shape="icon" className="mobile-menu-btn" aria-label="Open navigation" onClick={toggleSidebar}>
          <Menu size={20} />
        </Button>
        <span className="topbar-title">{pageTitle}</span>
      </div>

      <div className="topbar-search" ref={searchRef}>
        <Search size={17} aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSearchOpen(true) }}
          onFocus={() => setSearchOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) goTo(results[0])
            if (e.key === 'Escape') setSearchOpen(false)
          }}
          placeholder="Search pages and components…"
          aria-label="Search pages and components"
        />
        {query ? (
          <button type="button" className="btn btn-icon btn-sm" aria-label="Clear search" onClick={() => setQuery('')}><X size={14} /></button>
        ) : <span className="search-kbd">⌘ K</span>}

        {searchOpen && query && (
          <div className="dropdown-menu left" style={{ top: 'calc(100% + 10px)', left: 0, right: 'auto', width: 'min(360px, 80vw)' }}>
            {results.length === 0 ? (
              <div className="dropdown-label" style={{ padding: 14 }}>No results for “{query}”</div>
            ) : results.map((result) => (
              <button key={`${result.type}-${result.id}`} type="button" className="dropdown-item" onClick={() => goTo(result)}>
                <Search size={14} className="text-muted" />
                <span className="flex-1">{result.label}</span>
                <span className="text-xs text-subtle">{result.sub}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="topbar-actions">
        <Button variant="ghost" shape="icon" aria-label="Toggle color mode" title="Toggle color mode" onClick={() => updateTheme({ mode: resolvedMode === 'dark' ? 'light' : 'dark' })}>
          {resolvedMode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
        <Button variant="ghost" shape="icon" className="topbar-fullscreen" aria-label="Toggle fullscreen" onClick={toggleFullscreen}>
          <Maximize2 size={17} />
        </Button>

        <Dropdown
          className="notif-dropdown"
          trigger={({ open, toggle }) => (
            <button type="button" className="topbar-icon" aria-label="Notifications" aria-expanded={open} onClick={toggle}>
              <Bell size={19} />
              <span className="dot-badge" />
            </button>
          )}
        >
          {({ close }) => (
            <div className="notif-panel">
              <NotificationList limit={5} onItemClick={close} />
              <div className="notif-foot">
                <Link to="/notifications" className="btn btn-ghost btn-sm w-full" onClick={close}>View all notifications</Link>
              </div>
            </div>
          )}
        </Dropdown>

        <span className="topbar-divider" />

        <Dropdown
          trigger={({ open, toggle }) => (
            <button type="button" className="user-trigger" aria-expanded={open} onClick={toggle} aria-label="User menu">
              <Avatar name="Alex Morgan" size="sm" status />
              <span className="user-meta"><strong>Alex Morgan</strong><span>Administrator</span></span>
              <ChevronDown size={15} className="text-muted" />
            </button>
          )}
        >
          {({ close }) => (
            <>
              <div className="dropdown-label">Signed in as alex@nova-ui.dev</div>
              <div className="dropdown-divider" />
              <Link to="/profile" className="dropdown-item" onClick={close}><UserRound size={15} /> My Profile</Link>
              <Link to="/settings" className="dropdown-item" onClick={close}><Settings size={15} /> Settings</Link>
              <Link to="/components" className="dropdown-item" onClick={close}><Check size={15} /> Component Library</Link>
              <div className="dropdown-divider" />
              <Link to="/" className="dropdown-item danger" onClick={close}><LogOut size={15} /> Back to site</Link>
            </>
          )}
        </Dropdown>
      </div>
    </header>
  )
}
