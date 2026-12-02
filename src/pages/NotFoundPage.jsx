import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Home } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="not-found">
      <div className="not-found-code">404</div>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <div className="flex items-center justify-center gap-3 flex-wrap mt-4">
        <Link to="/" className="btn btn-primary"><Home size={16} /> Back to home</Link>
        <Link to="/dashboard" className="btn btn-outline"><Compass size={16} /> Go to dashboard</Link>
      </div>
      <Link to="/components" className="inline-flex items-center gap-2 text-sm text-muted mt-5 hover-primary">
        <ArrowLeft size={14} /> Explore the component library instead
      </Link>
    </div>
  )
}
