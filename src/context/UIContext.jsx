import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const UIContext = createContext(null)

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'New order received', message: 'Order #NV-1042 was placed by Eula Hubbard.', time: '2 min ago', type: 'order', unread: true },
  { id: 2, title: 'Server health check', message: 'All systems are operating normally.', time: '25 min ago', type: 'system', unread: true },
  { id: 3, title: 'New signup', message: 'Stella Manning created a new account.', time: '1 hour ago', type: 'user', unread: false },
  { id: 4, title: 'Payment successful', message: 'Invoice #INV-8821 for $1,240.00 was paid.', time: '3 hours ago', type: 'payment', unread: false },
]

let toastId = 0

export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [toasts, setToasts] = useState([])
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)

  const openSidebar = useCallback(() => setSidebarOpen(true), [])
  const closeSidebar = useCallback(() => setSidebarOpen(false), [])
  const toggleSidebar = useCallback(() => setSidebarOpen((v) => !v), [])
  const toggleCollapsed = useCallback(() => setSidebarCollapsed((v) => !v), [])

  const removeToast = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), [])
  const toast = useCallback((message, type = 'success', title) => {
    const id = ++toastId
    setToasts((list) => [...list, { id, message, type, title }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 4200)
    return id
  }, [])

  const markRead = useCallback((id) => setNotifications((list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n))), [])
  const markAllRead = useCallback(() => setNotifications((list) => list.map((n) => ({ ...n, unread: false }))), [])
  const removeNotification = useCallback((id) => setNotifications((list) => list.filter((n) => n.id !== id)), [])
  const addNotification = useCallback((item) => setNotifications((list) => [{ id: Date.now(), unread: true, ...item }, ...list]), [])
  const clearNotifications = useCallback(() => setNotifications([]), [])

  // Close the mobile drawer on Escape and prevent background scrolling while open.
  useEffect(() => {
    if (!sidebarOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [sidebarOpen])

  const value = useMemo(
    () => ({
      sidebarOpen,
      openSidebar,
      closeSidebar,
      toggleSidebar,
      sidebarCollapsed,
      toggleCollapsed,
      toasts,
      toast,
      removeToast,
      notifications,
      unreadCount: notifications.filter((n) => n.unread).length,
      markRead,
      markAllRead,
      removeNotification,
      addNotification,
      clearNotifications,
    }),
    [sidebarOpen, openSidebar, closeSidebar, toggleSidebar, sidebarCollapsed, toggleCollapsed,
      toasts, toast, removeToast, notifications, markRead, markAllRead, removeNotification, addNotification, clearNotifications]
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used inside UIProvider')
  return ctx
}
