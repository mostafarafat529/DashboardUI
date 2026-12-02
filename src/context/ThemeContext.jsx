import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { alpha, contrastText, normalizeHex, shade } from '../utils/color'

const ThemeContext = createContext(null)
const STORAGE_KEY = 'nova-ui-theme-v1'

export const THEME_PRESETS = {
  indigo: { label: 'Indigo', primary: '#6d5cf6', secondary: '#0ea5e9', accent: '#f59e0b' },
  violet: { label: 'Violet', primary: '#8b5cf6', secondary: '#ec4899', accent: '#f59e0b' },
  emerald: { label: 'Emerald', primary: '#10b981', secondary: '#0ea5e9', accent: '#f59e0b' },
  rose: { label: 'Rose', primary: '#f43f5e', secondary: '#8b5cf6', accent: '#0ea5e9' },
  amber: { label: 'Amber', primary: '#f59e0b', secondary: '#6366f1', accent: '#10b981' },
  sky: { label: 'Sky', primary: '#0ea5e9', secondary: '#6366f1', accent: '#f97316' },
}

export const FONT_OPTIONS = {
  sans: "'DM Sans', ui-sans-serif, system-ui, sans-serif",
  system: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
}

const DEFAULTS = {
  mode: 'light',
  preset: 'indigo',
  radius: 12,
  font: 'sans',
  sidebar: 'default',
  navbar: 'default',
  custom: {},
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useLocalStorage(STORAGE_KEY, DEFAULTS)
  const [systemDark, setSystemDark] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  )

  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => setSystemDark(event.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const resolvedMode = theme.mode === 'system' ? (systemDark ? 'dark' : 'light') : theme.mode

  useEffect(() => {
    const root = document.documentElement
    const preset = THEME_PRESETS[theme.preset] || THEME_PRESETS.indigo
    const colors = { ...preset, ...(theme.custom || {}) }
    const primary = normalizeHex(colors.primary)
    const secondary = normalizeHex(colors.secondary)
    const accent = normalizeHex(colors.accent)
    const set = (name, value) => root.style.setProperty(name, value)

    root.setAttribute('data-theme', resolvedMode)
    root.setAttribute('data-sidebar', theme.sidebar)
    root.setAttribute('data-navbar', theme.navbar)

    set('--primary', primary)
    set('--primary-hover', shade(primary, resolvedMode === 'dark' ? 8 : -12))
    set('--primary-soft', alpha(primary, resolvedMode === 'dark' ? 0.16 : 0.12))
    set('--primary-contrast', contrastText(primary))
    set('--secondary', secondary)
    set('--accent', accent)
    set('--font-family', FONT_OPTIONS[theme.font] || FONT_OPTIONS.sans)

    const r = Number(theme.radius) || 12
    set('--radius-sm', `${Math.max(4, r - 4)}px`)
    set('--radius', `${r}px`)
    set('--radius-lg', `${r + 4}px`)
    set('--radius-xl', `${r + 10}px`)

    const c = theme.custom || {}
    if (c.bg) set('--bg', normalizeHex(c.bg))
    if (c.surface) set('--surface', normalizeHex(c.surface))
    if (c.text) set('--text', normalizeHex(c.text))
    if (c.border) set('--border', normalizeHex(c.border))

    return () => {
      ;['--primary', '--primary-hover', '--primary-soft', '--secondary', '--accent', '--font-family',
        '--radius-sm', '--radius', '--radius-lg', '--radius-xl', '--bg', '--surface', '--text', '--border'
      ].forEach((name) => root.style.removeProperty(name))
    }
  }, [theme, resolvedMode])

  const updateTheme = useCallback((patch) => setThemeState((current) => ({ ...current, ...patch })), [setThemeState])

  const setColor = useCallback(
    (key, value) => setThemeState((current) => ({
      ...current,
      custom: { ...(current.custom || {}), [key]: normalizeHex(value) },
    })),
    [setThemeState]
  )

  const applyPreset = useCallback(
    (key) => setThemeState((current) => ({ ...current, preset: key, custom: {} })),
    [setThemeState]
  )

  const resetTheme = useCallback(() => setThemeState(DEFAULTS), [setThemeState])

  const value = useMemo(
    () => ({
      ...theme,
      resolvedMode,
      presets: THEME_PRESETS,
      fonts: FONT_OPTIONS,
      updateTheme,
      setColor,
      applyPreset,
      resetTheme,
    }),
    [theme, resolvedMode, updateTheme, setColor, applyPreset, resetTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
