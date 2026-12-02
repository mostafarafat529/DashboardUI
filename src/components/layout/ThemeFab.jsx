import { useState } from 'react'
import { Paintbrush } from 'lucide-react'
import { Drawer } from '../ui'
import { ThemeCustomizer } from '../../features/theme/ThemeCustomizer'

export function ThemeFab() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className="theme-fab" aria-label="Customize theme" title="Customize theme" onClick={() => setOpen(true)}>
        <Paintbrush size={20} />
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Theme customizer" subtitle="Make the interface yours">
        <ThemeCustomizer />
      </Drawer>
    </>
  )
}
