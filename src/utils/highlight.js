/** Lightweight, dependency-free syntax tokenizer used by the code viewer. */

const PATTERN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)',                 // 1 comment
    '(`(?:\\\\.|[^`\\\\])*`|"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')', // 2 string
    '\\b(import|from|export|default|const|let|var|function|return|if|else|for|while|new|class|extends|async|await|try|catch|finally|throw|typeof|instanceof|switch|case|break|continue|null|undefined|true|false)\\b', // 3 keyword
    '\\b(\\d+(?:\\.\\d+)?)\\b',                                // 4 number
    '(</?[A-Za-z][\\w.]*|/>)',                                 // 5 tag
    '\\b([A-Za-z_$][\\w$]*)(?=\\s*\\()',                       // 6 function call
    '([{}()\\[\\].,;:=<>+\\-*/%!?&|])',                        // 7 punctuation
  ].join('|'),
  'g'
)

const TYPE_INDEX = { 1: 'comment', 2: 'string', 3: 'keyword', 4: 'number', 5: 'tag', 6: 'fn', 7: 'punct' }

export function highlightCode(code = '') {
  const tokens = []
  let last = 0
  let match

  PATTERN.lastIndex = 0
  while ((match = PATTERN.exec(code)) !== null) {
    if (match.index > last) tokens.push({ type: 'plain', value: code.slice(last, match.index) })
    const type = Object.keys(TYPE_INDEX).find((key) => match[key] !== undefined)
    tokens.push({ type: type ? TYPE_INDEX[type] : 'plain', value: match[0] })
    last = PATTERN.lastIndex
  }
  if (last < code.length) tokens.push({ type: 'plain', value: code.slice(last) })

  const lines = [[]]
  tokens.forEach((token) => {
    token.value.split('\n').forEach((part, index) => {
      if (index > 0) lines.push([])
      if (part) lines[lines.length - 1].push({ type: token.type, value: part })
    })
  })
  return lines
}
