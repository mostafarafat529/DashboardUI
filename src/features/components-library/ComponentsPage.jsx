import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Boxes, Code2, Filter, Layers3, SearchX, SlidersHorizontal } from 'lucide-react'
import { Badge, Button, Card, EmptyState, SearchInput, Switch } from '../../components/ui'
import { PageHeader } from '../../components/layout/PageHeader'
import { COMPONENTS, COMPONENT_CATEGORIES, getComponent } from '../../data/componentRegistry'
import { ComponentPreview } from './ComponentPreview'
import { CodeViewer } from './CodeViewer'

const TYPES = [
  { value: 'all', label: 'All types' },
  { value: 'action', label: 'Actions' },
  { value: 'form', label: 'Forms' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'navigation', label: 'Navigation' },
  { value: 'overlay', label: 'Overlays' },
  { value: 'data', label: 'Data' },
  { value: 'display', label: 'Display' },
]

const STYLES = [
  { value: 'all', label: 'Any style' },
  { value: 'solid', label: 'Solid' },
  { value: 'outline', label: 'Outline' },
  { value: 'minimal', label: 'Minimal' },
]

export function ComponentsPage() {
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(() => location.state?.category || 'All')
  const [type, setType] = useState('all')
  const [style, setStyle] = useState('all')
  const [withCode, setWithCode] = useState(true)
  const [withVariants, setWithVariants] = useState(false)
  const [showFilters, setShowFilters] = useState(true)
  const [active, setActive] = useState(() => getComponent(location.state?.focus) || null)

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return COMPONENTS.filter((item) => {
      const matchesTerm = !term || `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(term)
      const matchesCategory = category === 'All' || item.category === category
      const matchesType = type === 'all' || item.type === type
      const matchesStyle = style === 'all' || item.style === style
      const matchesCode = !withCode || item.hasCode
      const matchesVariants = !withVariants || item.variants.length > 1
      return matchesTerm && matchesCategory && matchesType && matchesStyle && matchesCode && matchesVariants
    })
  }, [query, category, type, style, withCode, withVariants])

  const reset = () => {
    setQuery(''); setCategory('All'); setType('all'); setStyle('all'); setWithCode(true); setWithVariants(false)
  }

  return (
    <div className="page">
      <PageHeader
        eyebrow="Component library"
        title="Explore components"
        description={`Browse ${COMPONENTS.length} production-ready components with live previews, real source code and copy-ready usage examples.`}
        actions={<Badge variant="primary" className="badge-dot">{filtered.length} results</Badge>}
      />

      <div className="library-hero">
        <div className="relative" style={{ zIndex: 1 }}>
          <div className="flex items-center gap-3 mb-2">
            <span className="stat-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><Boxes size={20} /></span>
            <div><h3 style={{ fontSize: 16 }}>Find the right building block</h3><p className="text-sm">Search by name, description or category — then open the source.</p></div>
          </div>
        </div>
      </div>

      <div className="library-toolbar">
        <div className="library-search">
          <SearchInput value={query} onChange={setQuery} placeholder="Search components…" onClear={() => setQuery('')} />
        </div>
        <Button variant="outline" icon={<SlidersHorizontal size={15} />} onClick={() => setShowFilters((v) => !v)}>
          {showFilters ? 'Hide filters' : 'Show filters'}
        </Button>
      </div>

      {showFilters && (
        <Card className="flex flex-col gap-4" style={{ padding: 16 }}>
          <div className="flex items-start gap-3">
            <span className="text-xs text-muted inline-flex items-center gap-2" style={{ minWidth: 78, paddingTop: 8 }}><Filter size={14} /> Category</span>
            <div className="filter-row">
              {['All', ...COMPONENT_CATEGORIES].map((item) => (
                <button key={item} type="button" className={`chip ${category === item ? 'chip-active' : ''}`} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
          </div>
          <div className="divider" />
          <div className="flex items-start gap-3 flex-wrap">
            <span className="text-xs text-muted inline-flex items-center gap-2" style={{ minWidth: 78, paddingTop: 8 }}><Layers3 size={14} /> Filters</span>
            <div className="filter-row flex-1">
              {TYPES.map((item) => <button key={item.value} type="button" className={`chip ${type === item.value ? 'chip-active' : ''}`} onClick={() => setType(item.value)}>{item.label}</button>)}
            </div>
          </div>
          <div className="flex items-start gap-3 flex-wrap">
            <span className="text-xs text-muted inline-flex items-center gap-2" style={{ minWidth: 78, paddingTop: 8 }}><Code2 size={14} /> Style</span>
            <div className="filter-row flex-1">
              {STYLES.map((item) => <button key={item.value} type="button" className={`chip ${style === item.value ? 'chip-active' : ''}`} onClick={() => setStyle(item.value)}>{item.label}</button>)}
            </div>
          </div>
          <div className="divider" />
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-6 flex-wrap">
              <Switch label="With source code" checked={withCode} onChange={(e) => setWithCode(e.target.checked)} />
              <Switch label="Multiple variants only" checked={withVariants} onChange={(e) => setWithVariants(e.target.checked)} />
            </div>
            <Button variant="ghost" size="sm" onClick={reset}>Reset filters</Button>
          </div>
        </Card>
      )}

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon={SearchX} title="No components found" description="Try a different search term or clear the active filters." action="Clear filters" onAction={reset} />
        </Card>
      ) : (
        <div className="library-grid">
          {filtered.map((item) => (
            <Card key={item.id} hover className="component-card">
              <div
                className="component-preview"
                role="button"
                tabIndex={0}
                onClick={() => setActive(item)}
                onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setActive(item) } }}
                aria-label={`Preview ${item.name}`}
                style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}
              >
                <ComponentPreview id={item.id} />
              </div>
              <div className="component-meta">
                <div className="component-name"><Code2 size={15} color="var(--primary)" /> {item.name}</div>
                <p className="component-desc">{item.description}</p>
                <div className="component-tags">
                  <Badge variant="primary">{item.category}</Badge>
                  <Badge variant="neutral">{item.type}</Badge>
                  {item.hasCode && <Badge variant="success" dot>Code</Badge>}
                </div>
              </div>
              <div className="component-foot">
                <div className="variant-switch" title={`${item.variants.length} variants`}>
                  {item.variants.slice(0, 6).map((variant, index) => (
                    <span key={variant} className={`variant-dot ${index === 0 ? 'active' : ''}`} title={variant} />
                  ))}
                  <span className="text-xs text-muted ml-1">{item.variants.length} variant{item.variants.length > 1 ? 's' : ''}</span>
                </div>
                <Button size="sm" variant="outline" onClick={() => setActive(item)}>View code</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {active && <CodeViewer key={active.id} component={active} onClose={() => setActive(null)} />}
    </div>
  )
}
