import { useState } from 'react'
import { Check, Copy, Package, X } from 'lucide-react'
import { Badge, Button, CodeBlock, Modal, Segmented, Tabs } from '../../components/ui'
import { STYLE_SOURCE } from '../../data/componentRegistry'
import { ComponentPreview } from './ComponentPreview'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'

export function CodeViewer({ component, onClose }) {
  const [tab, setTab] = useState('source')
  const [sourceView, setSourceView] = useState('component')
  const { copied, copy } = useCopyToClipboard()

  if (!component) return null

  const sourceCode = sourceView === 'styles' ? STYLE_SOURCE.code : component.source
  const sourceFile = sourceView === 'styles' ? STYLE_SOURCE.filename : component.sourceFile
  const sourceLanguage = sourceView === 'styles' ? 'css' : 'jsx'

  const tabs = [
    { value: 'preview', label: 'Preview' },
    { value: 'source', label: 'Source code' },
    { value: 'usage', label: 'Usage' },
    { value: 'props', label: 'Props & docs' },
  ]

  return (
    <Modal
      open
      onClose={onClose}
      size="xl"
      title={component.name}
      subtitle={`${component.category} · ${component.description}`}
      footer={
        <>
          <span className="inline-flex items-center gap-2 text-xs text-muted mr-auto">
            <Package size={14} /> Actual source from {component.sourceFile}
          </span>
          <Button variant="outline" onClick={onClose}>Close</Button>
          <Button variant={copied ? 'primary' : 'outline'} icon={copied ? <Check size={15} /> : <Copy size={15} />}
            onClick={() => copy(sourceCode)}>
            {copied ? 'Copied!' : 'Copy source'}
          </Button>
        </>
      }
    >
      <Tabs items={tabs} value={tab} onChange={setTab} variant="pill" className="mb-4" />

      {tab === 'preview' && (
        <div className="component-preview" style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
          <ComponentPreview id={component.id} />
        </div>
      )}

      {tab === 'source' && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <Segmented
                size="sm"
                value={sourceView}
                onChange={setSourceView}
                options={[{ value: 'component', label: 'Component (JSX)' }, { value: 'styles', label: 'Styles (CSS)' }]}
              />
            </div>
            <span className="text-xs text-muted">Read directly from the component file</span>
          </div>
          <CodeBlock code={sourceCode} language={sourceLanguage} filename={sourceFile} maxHeight={420} />
          <p className="text-xs text-muted">
            This is the real implementation used throughout the app — not placeholder code.
          </p>
        </div>
      )}

      {tab === 'usage' && (
        <div className="flex flex-col gap-3">
          <div className="alert alert-info"><span className="alert-content">
            <strong>Usage example.</strong> Import the component from the UI barrel file and pass the props you need.
          </span></div>
          <CodeBlock code={component.usage} language="jsx" filename="Usage.jsx" />
          {component.variants.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted">Available variants:</span>
              {component.variants.map((variant) => <Badge key={variant} variant="neutral">{variant}</Badge>)}
            </div>
          )}
        </div>
      )}

      {tab === 'props' && (
        <div className="flex flex-col gap-5">
          <div>
            <h4 className="text-sm mb-2">Props</h4>
            {component.props.length ? (
              <div className="table-wrap">
                <table className="props-table">
                  <thead><tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
                  <tbody>
                    {component.props.map((prop) => (
                      <tr key={prop.name}>
                        <td><code>{prop.name}</code></td>
                        <td className="text-muted">{prop.type}</td>
                        <td className="text-muted">{prop.default}</td>
                        <td className="text-muted">{prop.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-muted">This component accepts the standard native props for its underlying element in addition to the options shown in the usage tab.</p>
            )}
          </div>
          <div>
            <h4 className="text-sm mb-2">Dependencies</h4>
            <div className="flex gap-2 flex-wrap">
              {component.dependencies.map((dep) => <Badge key={dep} variant="primary">{dep}</Badge>)}
            </div>
          </div>
          <Button variant="ghost" size="sm" icon={<X size={14} />} onClick={() => setTab('preview')} className="self-start">
            Back to live preview
          </Button>
        </div>
      )}
    </Modal>
  )
}
