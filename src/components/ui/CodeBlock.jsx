import { Check, Copy, FileCode2 } from 'lucide-react'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { highlightCode } from '../../utils/highlight'

export function CodeBlock({ code = '', language = 'jsx', filename, lineNumbers = true, maxHeight, className = '' }) {
  const { copied, copy } = useCopyToClipboard()
  const lines = highlightCode(code)

  return (
    <div className={`code-block ${className}`.trim()}>
      <div className="code-head">
        <div className="flex items-center gap-3 min-w-0">
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
          {filename && (
            <span className="inline-flex items-center gap-2 text-xs truncate" style={{ color: '#c7d3e8' }}>
              <FileCode2 size={13} /> {filename}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="code-lang">{language}</span>
          <button type="button" className={`code-copy ${copied ? 'copied' : ''}`} onClick={() => copy(code)} aria-label="Copy code">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="code-scroll" style={maxHeight ? { maxHeight } : undefined}>
        <pre className="code-pre"><code>
          {lines.map((line, index) => (
            <span className="code-line" key={index}>
              {lineNumbers && <span className="code-line-no">{index + 1}</span>}
              <span className="code-line-content">
                {line.length === 0 ? ' ' : line.map((token, i) => (
                  <span key={i} className={token.type === 'plain' ? '' : `tok-${token.type}`}>{token.value}</span>
                ))}
              </span>
            </span>
          ))}
        </code></pre>
      </div>
    </div>
  )
}
