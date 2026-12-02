import { useCallback, useEffect, useRef, useState } from 'react'

/** Copies text and exposes a short-lived `copied` flag for feedback. */
export function useCopyToClipboard(resetAfter = 1800) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const legacyCopy = useCallback((text) => {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.top = '0'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    return ok
  }, [])

  const copy = useCallback(
    async (text) => {
      if (!text) return false
      let ok = false
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text)
          ok = true
        } else {
          ok = legacyCopy(text)
        }
      } catch {
        ok = legacyCopy(text)
      }
      setCopied(ok)
      if (ok) {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setCopied(false), resetAfter)
      }
      return ok
    },
    [legacyCopy, resetAfter]
  )

  return { copied, copy }
}
