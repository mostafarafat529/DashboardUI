import { useMemo, useState } from 'react'
import { Check, Copy, SearchX } from 'lucide-react'
import { Badge, Button, Card, CodeBlock, EmptyState, Modal, SearchInput } from '../components/ui'
import { PageHeader } from '../components/layout/PageHeader'
import { ALL_ICONS, ICON_CATEGORIES, ICON_COUNT } from '../data/iconCatalog'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { useUI } from '../context/UIContext'

export function IconsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [size, setSize] = useState(22)
  const [color, setColor] = useState('#6d5cf6')
  const [selected, setSelected] = useState(null)
  const { copied, copy } = useCopyToClipboard()
  const { toast } = useUI()

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return ALL_ICONS.filter(({ name }) => !term || name.toLowerCase().includes(term))
      .filter(({ name }) => {
        if (category === 'All') return true
        const group = ICON_CATEGORIES.find((g) => g.name === category)
        return group?.icons.some((icon) => icon.name === name)
      })
  }, [query, category])

  const copyName = async (name) => {
    const ok = await copy(name)
    if (ok) toast(`${name} copied to clipboard`, 'success')
  }

  const usage = selected
    ? `import { ${selected.name} } from 'lucide-react'\n\nfunction Example() {\n  return <${selected.name} size={${size}} color="${color}" />\n}`
    : ''

  return (
    <div className="page">
      <PageHeader
        eyebrow="Icon library"
        title="Icons"
        description={`${ICON_COUNT} carefully curated Lucide icons. Search, preview, resize, recolor and copy with one click.`}
        actions={<Badge variant="primary">{filtered.length} shown</Badge>}
      />

      <Card style={{ padding: 16 }}>
        <div className="icon-toolbar">
          <div style={{ flex: '1 1 260px', minWidth: 220 }}>
            <SearchInput value={query} onChange={setQuery} placeholder="Search icons by name…" onClear={() => setQuery('')} />
          </div>
          <label className="icon-control">
            Size
            <input type="range" min="14" max="42" value={size} onChange={(e) => setSize(Number(e.target.value))} aria-label="Icon size" />
            <code className="mono text-xs" style={{ width: 30 }}>{size}px</code>
          </label>
          <label className="icon-control">
            Color
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} aria-label="Icon color" />
          </label>
        </div>
        <div className="divider mt-3 mb-3" />
        <div className="filter-row">
          {['All', ...ICON_CATEGORIES.map((g) => g.name)].map((item) => (
            <button key={item} type="button" className={`chip ${category === item ? 'chip-active' : ''}`} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card><EmptyState icon={SearchX} title="No icons found" description="Try another name or choose a different category." action="Clear filters" onAction={() => { setQuery(''); setCategory('All') }} /></Card>
      ) : (
        <div className="icon-grid">
          {filtered.map(({ name, Icon }) => (
            <div key={name} className="icon-card">
              <button
                type="button"
                className="flex flex-col items-center gap-3 w-full"
                onClick={() => copyName(name)}
                title={`Copy "${name}"`}
              >
                <Icon size={size} color={color} strokeWidth={1.8} />
                <span>{name}</span>
              </button>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted" aria-hidden="true">click to copy</span>
                <button
                  type="button"
                  aria-label={`View code for ${name}`}
                  title="View code"
                  className="btn btn-icon btn-sm"
                  onClick={() => setSelected({ name, Icon })}
                >
                  <CodeGlyph />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `<${selected.name} />` : ''}
        subtitle="Lucide React usage"
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
            <Button icon={copied ? <Check size={15} /> : <Copy size={15} />} onClick={() => copy(usage)}>{copied ? 'Copied!' : 'Copy code'}</Button>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center" style={{ minHeight: 110, background: 'var(--surface-2)', borderRadius: 'var(--radius)' }}>
              <selected.Icon size={48} color={color} />
            </div>
            <CodeBlock code={usage} language="jsx" filename="IconExample.jsx" lineNumbers={false} />
          </div>
        )}
      </Modal>
    </div>
  )
}

function CodeGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  )
}
