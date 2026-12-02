import { Monitor, Moon, Palette, RotateCcw, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useUI } from '../../context/UIContext'
import { Button, Segmented, Select } from '../../components/ui'

const COLOR_FIELDS = [
  { key: 'primary', label: 'Primary' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'accent', label: 'Accent' },
  { key: 'bg', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'text', label: 'Text' },
  { key: 'border', label: 'Border' },
]

export function ThemeCustomizer() {
  const theme = useTheme()
  const { toast } = useUI()
  const activeColors = { ...theme.presets[theme.preset], ...(theme.custom || {}) }

  return (
    <div className="theme-panel-body">
      <div>
        <div className="theme-group-title">Appearance</div>
        <div className="mode-grid">
          {[
            { value: 'light', label: 'Light', icon: Sun },
            { value: 'dark', label: 'Dark', icon: Moon },
            { value: 'system', label: 'System', icon: Monitor },
          ].map((mode) => (
            <button
              key={mode.value}
              type="button"
              className={`mode-btn ${theme.mode === mode.value ? 'active' : ''}`}
              onClick={() => theme.updateTheme({ mode: mode.value })}
              aria-pressed={theme.mode === mode.value}
            >
              <mode.icon size={18} />
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="theme-group-title">Color presets</div>
        <div className="preset-grid">
          {Object.entries(theme.presets).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              className={`preset-swatch ${theme.preset === key ? 'active' : ''}`}
              style={{ background: `linear-gradient(135deg, ${preset.primary} 50%, ${preset.secondary} 50%)` }}
              onClick={() => theme.applyPreset(key)}
              aria-label={`${preset.label} preset`}
              title={preset.label}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="theme-group-title">Custom colors</div>
        <div className="flex flex-col">
          {COLOR_FIELDS.map((field) => (
            <div className="color-row" key={field.key}>
              <label htmlFor={`color-${field.key}`}>{field.label}</label>
              <div className="color-input">
                <code>{activeColors[field.key] || '—'}</code>
                <input
                  id={`color-${field.key}`}
                  type="color"
                  value={activeColors[field.key] || '#6d5cf6'}
                  onChange={(e) => theme.setColor(field.key, e.target.value)}
                  aria-label={`${field.label} color`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="theme-group-title">Shape & typography</div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="radius-range" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)' }}>Corner radius</label>
            <div className="flex items-center gap-3">
              <input
                id="radius-range"
                type="range"
                min="4"
                max="20"
                value={theme.radius}
                onChange={(e) => theme.updateTheme({ radius: Number(e.target.value) })}
                style={{ width: 120, accentColor: 'var(--primary)' }}
              />
              <code className="mono text-xs" style={{ width: 34 }}>{theme.radius}px</code>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="font-select" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)' }}>Font family</label>
            <div style={{ width: 170 }}>
              <Select
                id="font-select"
                value={theme.font}
                onChange={(e) => theme.updateTheme({ font: e.target.value })}
                options={[
                  { value: 'sans', label: 'DM Sans' },
                  { value: 'system', label: 'System UI' },
                  { value: 'mono', label: 'JetBrains Mono' },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="theme-group-title">Chrome</div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)' }}>Sidebar</span>
            <Segmented
              size="sm"
              value={theme.sidebar}
              onChange={(value) => theme.updateTheme({ sidebar: value })}
              options={[
                { value: 'default', label: 'Default' },
                { value: 'dark', label: 'Dark' },
                { value: 'brand', label: 'Brand' },
              ]}
            />
          </div>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)' }}>Navbar</span>
            <Segmented
              size="sm"
              value={theme.navbar}
              onChange={(value) => theme.updateTheme({ navbar: value })}
              options={[
                { value: 'default', label: 'Blur' },
                { value: 'solid', label: 'Solid' },
                { value: 'glass', label: 'Glass' },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
        <span className="text-xs text-muted inline-flex items-center gap-2"><Palette size={14} /> Saved automatically</span>
        <Button
          variant="outline"
          size="sm"
          icon={<RotateCcw size={14} />}
          onClick={() => { theme.resetTheme(); toast('Theme restored to defaults', 'info') }}
        >
          Reset theme
        </Button>
      </div>
    </div>
  )
}
