export function Badge({ children, variant = 'neutral', dot = false, className = '' }) {
  return (
    <span className={`badge badge-${variant} ${dot ? 'badge-dot' : ''} ${className}`.trim()}>
      {children}
    </span>
  )
}

export function Avatar({ src, name = '', size = 'md', status = false, className = '' }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <span
      className={`avatar avatar-${size} ${status ? 'avatar-status' : ''} ${className}`.trim()}
      title={name}
      aria-label={name || 'Avatar'}
    >
      {src ? <img src={src} alt={name} loading="lazy" /> : initials || '?'}
    </span>
  )
}

export function AvatarGroup({ items = [], max = 4, size = 'md' }) {
  const shown = items.slice(0, max)
  const rest = items.length - shown.length
  return (
    <span className="avatar-group" aria-label={`${items.length} members`}>
      {shown.map((item, index) => (
        <Avatar key={item.id ?? index} src={item.src || item.img} name={item.name || item.username || ''} size={size} />
      ))}
      {rest > 0 && <Avatar name={`+${rest}`} size={size} className="avatar-more" />}
    </span>
  )
}
