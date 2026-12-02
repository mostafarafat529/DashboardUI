import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Blocks, Box, Check, CheckCircle2, ClipboardCheck, Code2, Copy,
  Gauge, Image, LayoutDashboard, Layers3, Menu, MousePointerClick, Palette, Rocket,
  ShieldCheck, Sparkles, Wand2, X,
} from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Button, Card, CodeBlock, IconButton } from '../components/ui'
import { ComponentPreview } from '../features/components-library/ComponentPreview'
import { COMPONENTS } from '../data/componentRegistry'
import { monthlyRevenue as monthlyData } from '../data/mockData'
import { useTheme } from '../context/ThemeContext'
import { useUI } from '../context/UIContext'

const FEATURES = [
  { icon: Blocks, title: 'Ready-to-use components', desc: 'A growing collection of polished, accessible building blocks you can drop into any project.' },
  { icon: Gauge, title: 'Responsive layouts', desc: 'Every page and component is tuned for mobile, tablet and widescreen displays.' },
  { icon: Code2, title: 'Copy-ready source code', desc: 'Browse the real implementation of every component and copy it with a single click.' },
  { icon: Palette, title: 'Customizable themes', desc: 'Light, dark and system modes plus unlimited color presets powered by CSS variables.' },
  { icon: MousePointerClick, title: 'Interactive previews', desc: 'Try variants, states and interactions live before you bring a component into your app.' },
  { icon: Layers3, title: 'Developer-friendly architecture', desc: 'Small, focused modules with clear separation between UI, data and business logic.' },
]

const CATEGORIES = [
  { name: 'Buttons', icon: MousePointerClick }, { name: 'Forms', icon: ClipboardCheck },
  { name: 'Inputs', icon: Code2 }, { name: 'Navigation', icon: Menu },
  { name: 'Cards', icon: Box }, { name: 'Alerts', icon: CheckCircle2 },
  { name: 'Notifications', icon: Sparkles }, { name: 'Dialogs', icon: Layers3 },
  { name: 'Dropdowns', icon: ChevronDownIcon }, { name: 'Tables', icon: LayoutDashboard },
  { name: 'Charts', icon: Gauge }, { name: 'Avatars', icon: Image },
  { name: 'Badges', icon: ShieldCheck }, { name: 'Icons', icon: Wand2 },
  { name: 'Loaders', icon: Rocket }, { name: 'Empty States', icon: Box },
]

function ChevronDownIcon(props) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}><path d="m6 9 6 6 6-6" /></svg>
}

const FEATURED = [
  { id: 'buttons', name: 'Button variants' },
  { id: 'badges', name: 'Status badges' },
  { id: 'input-text', name: 'Form inputs' },
  { id: 'rating', name: 'Rating' },
  { id: 'alerts', name: 'Alerts' },
  { id: 'avatar-group', name: 'Avatar groups' },
]

const WHY = [
  { num: '01', title: 'Ship faster', desc: 'Stop rebuilding the same buttons, tables and modals. Pick a component, copy the code and move on.' },
  { num: '02', title: 'Consistent by design', desc: 'Shared design tokens keep spacing, color, typography and elevation coherent across every screen.' },
  { num: '03', title: 'Accessible foundations', desc: 'Semantic markup, visible focus states, keyboard support and ARIA attributes are built in.' },
  { num: '04', title: 'Truly responsive', desc: 'From 320px phones to 1920px monitors, layouts adapt gracefully without unexpected overflow.' },
  { num: '05', title: 'Real source code', desc: 'The code viewer reads the actual component files — what you see is exactly what runs in this app.' },
  { num: '06', title: 'Easy to extend', desc: 'Clear folder boundaries and small modules make the template simple to adapt to your product.' },
]

const QUICK_START = `npm install react react-dom react-router-dom recharts lucide-react
npm run dev`

function DashboardMini({ view }) {
  if (view === 'Analytics') {
    return (
      <div className="preview-mini-main">
        <div className="preview-mini-top"><b>Analytics overview</b><span /></div>
        <div className="preview-mini-stats">
          {['42.8k Sessions', '18.4k Users', '6.2% Bounce'].map((label) => (
            <div className="preview-mini-stat" key={label}><span /><b style={{ fontSize: 11 }}>{label}</b></div>
          ))}
        </div>
        <div className="chart-box-sm">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 11 }} />
              <Area type="monotone" dataKey="revenue" stroke="var(--primary)" fill="var(--primary-soft)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    )
  }
  if (view === 'Components') {
    return (
      <div className="preview-mini-main">
        <div className="preview-mini-top"><b>Component library</b><span /></div>
        <div className="grid grid-2 gap-2">
          {['Buttons', 'Inputs', 'Cards', 'Alerts'].map((label) => (
            <div key={label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 12 }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--primary-soft)', marginBottom: 8 }} />
              <b style={{ fontSize: 11 }}>{label}</b>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="preview-mini-main">
      <div className="preview-mini-top"><b>Dashboard overview</b><span /></div>
      <div className="preview-mini-stats">
        {['$84,254', '12,847', '3,962'].map((label) => (
          <div className="preview-mini-stat" key={label}><span /><b>{label}</b></div>
        ))}
      </div>
      <div className="chart-box-sm">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyData} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
            <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', fontSize: 11 }} />
            <Area type="monotone" dataKey="revenue" stroke="var(--primary)" fill="var(--primary-soft)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function LandingPage() {
  const [mobileNav, setMobileNav] = useState(false)
  const [previewView, setPreviewView] = useState('Overview')
  const { resolvedMode, updateTheme } = useTheme()
  const { toast } = useUI()

  return (
    <div className="landing">
      <header className="landing-nav">
        <div className="landing-container">
          <Link to="/" className="flex items-center gap-2" aria-label="Nova UI home">
            <span className="brand-mark"><Sparkles size={18} fill="currentColor" /></span>
            <span className="brand-name">nova<span>ui</span></span>
          </Link>
          <nav className={`landing-links ${mobileNav ? 'mobile-open' : ''}`} aria-label="Landing navigation">
            <a href="#features" onClick={() => setMobileNav(false)}>Features</a>
            <a href="#categories" onClick={() => setMobileNav(false)}>Components</a>
            <a href="#dashboard" onClick={() => setMobileNav(false)}>Dashboard</a>
            <a href="#docs" onClick={() => setMobileNav(false)}>Documentation</a>
          </nav>
          <div className="landing-nav-actions">
            <IconButton label="Toggle color mode" onClick={() => updateTheme({ mode: resolvedMode === 'dark' ? 'light' : 'dark' })}>
              {resolvedMode === 'dark' ? <Sparkles size={17} /> : <Code2 size={17} />}
            </IconButton>
            <Link to="/dashboard" className="btn btn-primary btn-sm">Open Dashboard <ArrowRight size={15} /></Link>
            <IconButton label="Menu" className="landing-menu-btn" onClick={() => setMobileNav((v) => !v)}>
              {mobileNav ? <X size={19} /> : <Menu size={19} />}
            </IconButton>
          </div>
        </div>
      </header>

      <main>
        {/* ---------------- Hero ---------------- */}
        <section className="hero">
          <div className="landing-container hero-inner">
            <div>
              <span className="hero-eyebrow"><span className="pulse" /> v1.0 — Now available</span>
              <h1>Build Better Interfaces, <span className="accent">Faster.</span></h1>
              <p className="hero-subtitle">
                A modern collection of reusable UI components, dashboard layouts, and developer-friendly code snippets designed to speed up your workflow.
              </p>
              <div className="hero-actions">
                <Link to="/components" className="btn btn-primary btn-lg">Explore Components <ArrowRight size={17} /></Link>
                <Link to="/dashboard" className="btn btn-outline btn-lg">Explore Dashboard</Link>
                <a href="#docs" className="btn btn-ghost btn-lg">View Documentation</a>
              </div>
              <div className="hero-trust">
                <span className="hero-trust-item"><CheckCircle2 size={16} /> {COMPONENTS.length}+ components</span>
                <span className="hero-trust-item"><CheckCircle2 size={16} /> Fully responsive</span>
                <span className="hero-trust-item"><CheckCircle2 size={16} /> Accessible by default</span>
              </div>
            </div>

            <div className="hero-preview" aria-label="Dashboard preview">
              <div className="hero-preview-bar"><i /><i /><i /></div>
              <div className="hero-preview-frame">
                <div className="preview-mini-shell">
                  <div className="preview-mini-side"><i /><i /><i /><i /><i /></div>
                  <DashboardMini view={previewView} />
                </div>
              </div>
              <div className="preview-float">
                <span className="float-icon"><Check size={18} /></span>
                <div><strong style={{ fontSize: 12 }}>Component copied!</strong><div className="text-xs text-muted">Ready to paste</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Features ---------------- */}
        <section className="landing-section tinted" id="features">
          <div className="landing-container">
            <div className="section-head">
              <div className="section-tag">Everything you need</div>
              <h2>A toolkit built for real products</h2>
              <p>Thoughtfully designed primitives and complete dashboard screens that work together out of the box.</p>
            </div>
            <div className="grid grid-3">
              {FEATURES.map(({ icon: _Icon, title, desc }) => (
                <Card key={title} hover className="feature-card">
                  <span className="feature-icon"><_Icon size={20} /></span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Categories ---------------- */}
        <section className="landing-section" id="categories">
          <div className="landing-container">
            <div className="section-head">
              <div className="section-tag">Explore</div>
              <h2>Component categories</h2>
              <p>Browse every building block by category and jump straight into interactive examples.</p>
            </div>
            <div className="category-grid">
              {CATEGORIES.map(({ name, icon: _Icon }) => (
                <Link to="/components" key={name} className="category-card" state={{ category: name }}>
                  <span className="cat-icon"><_Icon size={18} /></span>
                  <span><strong>{name}</strong><small>{COMPONENTS.filter((c) => c.category === name).length || 'Explore'} components</small></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Featured components ---------------- */}
        <section className="landing-section tinted">
          <div className="landing-container">
            <div className="section-head">
              <div className="section-tag">Live examples</div>
              <h2>Featured components</h2>
              <p>Interact with a few favorites right here, then open the library to see the full source.</p>
            </div>
            <div className="showcase-grid">
              {FEATURED.map((item) => (
                <Card key={item.id} hover className="showcase-card">
                  <div className="showcase-stage"><ComponentPreview id={item.id} compact /></div>
                  <span className="showcase-name">{item.name}</span>
                </Card>
              ))}
            </div>
            <div className="text-center mt-4">
              <Link to="/components" className="btn btn-primary">Browse all components <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>

        {/* ---------------- Dashboard preview ---------------- */}
        <section className="landing-section" id="dashboard">
          <div className="landing-container">
            <div className="section-head">
              <div className="section-tag">Admin template</div>
              <h2>A dashboard that's ready to work</h2>
              <p>Overview, analytics, users, orders, charts and more — built as real, interactive pages.</p>
            </div>
            <Card style={{ padding: 14 }}>
              <div className="flex items-center justify-between gap-3 flex-wrap" style={{ padding: '4px 4px 14px' }}>
                <div className="segmented">
                  {['Overview', 'Analytics', 'Components'].map((view) => (
                    <button key={view} type="button" className={previewView === view ? 'active' : ''} onClick={() => setPreviewView(view)}>{view}</button>
                  ))}
                </div>
                <Link to="/dashboard" className="btn btn-outline btn-sm">Open live dashboard <ArrowRight size={14} /></Link>
              </div>
              <div className="hero-preview-frame" style={{ transform: 'none' }}>
                <div className="preview-mini-shell" style={{ minHeight: 320 }}>
                  <div className="preview-mini-side"><i /><i /><i /><i /><i /></div>
                  <DashboardMini view={previewView} />
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* ---------------- Why choose ---------------- */}
        <section className="landing-section tinted">
          <div className="landing-container">
            <div className="section-head">
              <div className="section-tag">Why Nova UI</div>
              <h2>Built to be used, not just admired</h2>
              <p>Every detail is designed to make your next interface faster to build and easier to maintain.</p>
            </div>
            <div className="why-grid">
              {WHY.map((item) => (
                <Card key={item.num} hover className="why-item">
                  <span className="why-num">{item.num}</span>
                  <div><h3>{item.title}</h3><p>{item.desc}</p></div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Quick start / docs ---------------- */}
        <section className="landing-section" id="docs">
          <div className="landing-container">
            <div className="grid grid-2 items-center gap-4">
              <div>
                <div className="section-tag" style={{ textAlign: 'left' }}>Quick start</div>
                <h2 style={{ fontSize: 32, marginBottom: 12 }}>Up and running in seconds</h2>
                <p className="text-sm" style={{ lineHeight: 1.7, marginBottom: 18 }}>
                  Install the dependencies, start the dev server, and open the component library. Every example shows the real source with a copy button.
                </p>
                <div className="flex flex-col gap-3">
                  <span className="inline-flex items-center gap-2 text-sm"><Check size={16} color="var(--success)" /> Read the props table for each component</span>
                  <span className="inline-flex items-center gap-2 text-sm"><Check size={16} color="var(--success)" /> Switch variants to see live states</span>
                  <span className="inline-flex items-center gap-2 text-sm"><Check size={16} color="var(--success)" /> Customize colors from the theme panel</span>
                </div>
                <div className="flex gap-2 mt-4 flex-wrap">
                  <Link to="/components" className="btn btn-primary">Open documentation <ArrowRight size={15} /></Link>
                  <Button variant="outline" icon={<Copy size={15} />} onClick={() => { navigator.clipboard?.writeText(QUICK_START); toast('Install commands copied', 'success') }}>Copy commands</Button>
                </div>
              </div>
              <CodeBlock code={QUICK_START} language="bash" filename="terminal" />
            </div>
          </div>
        </section>

        {/* ---------------- Final CTA ---------------- */}
        <section className="landing-section">
          <div className="landing-container">
            <div className="cta-band">
              <h2>Start Building Something Great.</h2>
              <p>Explore the library, customize the theme and turn this template into your next product.</p>
              <div className="cta-actions">
                <Link to="/components" className="btn btn-lg btn-white">Explore Components <ArrowRight size={17} /></Link>
                <Link to="/dashboard" className="btn btn-lg btn-outline">Explore Dashboard</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container landing-footer-inner">
          <div className="flex items-center gap-2">
            <span className="brand-mark" style={{ width: 28, height: 28, borderRadius: 8 }}><Sparkles size={14} fill="currentColor" /></span>
            <strong>Nova UI</strong>
          </div>
          <p>© 2026 Nova UI. A modern React component library & dashboard template.</p>
          <div className="flex items-center gap-3">
            <Link to="/components" className="text-sm">Components</Link>
            <Link to="/icons" className="text-sm">Icons</Link>
            <Link to="/dashboard" className="text-sm">Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
