import { Link } from 'react-router-dom'
import { FOOTER_LINKS } from '../../constants/navigation'

export function Footer() {
  return (
    <footer className="app-footer">
      <span>© 2026 <strong>Nova UI</strong>. Crafted for modern teams.</span>
      <nav className="footer-links" aria-label="Footer">
        {FOOTER_LINKS.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
      </nav>
      <span className="inline-flex items-center gap-2"><span className="badge badge-success badge-dot">All systems operational</span></span>
    </footer>
  )
}
