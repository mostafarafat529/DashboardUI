import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, Search, Trash2 } from 'lucide-react'
import { Button } from './Button'
import { EmptyState } from './Feedback'
import { Pagination } from './Navigation'
import { SearchInput } from './Forms'

export function DataTable({
  columns = [],
  rows = [],
  searchable = true,
  searchKeys,
  searchPlaceholder = 'Search records…',
  pageSize = 5,
  selectable = false,
  bulkActions,
  loading = false,
  emptyText = 'No matching records found',
  onRowClick,
  toolbar,
  className = '',
}) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: null, dir: 'asc' })
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(() => new Set())

  const keys = searchKeys || columns.map((c) => c.key).filter(Boolean)

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    let list = rows.filter((row) => !term || keys.some((key) => String(row[key] ?? '').toLowerCase().includes(term)))
    if (sort.key) {
      list = [...list].sort((a, b) => {
        const av = a[sort.key]
        const bv = b[sort.key]
        const cmp = typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av ?? '').localeCompare(String(bv ?? ''))
        return sort.dir === 'asc' ? cmp : -cmp
      })
    }
    return list
  }, [rows, query, keys, sort])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  const toggleSort = (key) => setSort((current) => ({
    key,
    dir: current.key === key && current.dir === 'asc' ? 'desc' : 'asc',
  }))

  const allOnPageSelected = visible.length > 0 && visible.every((row) => selected.has(row.id))
  const toggleAll = () => setSelected((current) => {
    const next = new Set(current)
    if (allOnPageSelected) visible.forEach((row) => next.delete(row.id))
    else visible.forEach((row) => next.add(row.id))
    return next
  })
  const toggleOne = (id) => setSelected((current) => {
    const next = new Set(current)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    return next
  })

  const clearSelection = () => setSelected(new Set())

  return (
    <div className={`card ${className}`.trim()}>
      {(searchable || toolbar) && (
        <div className="table-toolbar">
          {searchable && (
            <div style={{ width: 'min(300px, 100%)' }}>
              <SearchInput
                value={query}
                onChange={(value) => { setQuery(value); setPage(1) }}
                placeholder={searchPlaceholder}
                onClear={() => { setQuery(''); setPage(1) }}
              />
            </div>
          )}
          <div className="flex items-center gap-2 flex-wrap">{toolbar}</div>
        </div>
      )}

      {selected.size > 0 && (
        <div className="bulk-bar">
          <span>{selected.size} selected</span>
          {bulkActions?.map((action) => (
            <Button key={action.label} size="sm" variant={action.variant || 'outline'} icon={action.icon} onClick={() => { action.onClick([...selected]); clearSelection() }}>
              {action.label}
            </Button>
          ))}
          <Button size="sm" variant="ghost" onClick={clearSelection}>Clear</Button>
        </div>
      )}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {selectable && (
                <th style={{ width: 42 }}>
                  <input type="checkbox" aria-label="Select all rows" checked={allOnPageSelected} onChange={toggleAll} />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={column.sortable !== false ? 'sortable' : ''}
                  style={{ width: column.width, textAlign: column.align }}
                  onClick={() => column.sortable !== false && column.key && toggleSort(column.key)}
                  scope="col"
                >
                  {column.header}
                  {column.sortable !== false && column.key && (
                    <span className="sort-icon">
                      {sort.key === column.key
                        ? (sort.dir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />)
                        : <ArrowUpDown size={12} />}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={columns.length + (selectable ? 1 : 0)}>
                <div className="flex flex-col items-center gap-3" style={{ padding: 40 }}>
                  <span className="spinner" style={{ color: 'var(--primary)' }} />
                  <span className="text-sm text-muted">Loading records…</span>
                </div>
              </td></tr>
            ) : visible.length === 0 ? (
              <tr><td colSpan={columns.length + (selectable ? 1 : 0)}>
                <EmptyState icon={Search} title="No results found" description={emptyText} />
              </td></tr>
            ) : visible.map((row, rowIndex) => (
              <tr key={row.id ?? rowIndex} className={selected.has(row.id) ? 'selected' : ''} onClick={() => onRowClick?.(row)} style={{ cursor: onRowClick ? 'pointer' : undefined }}>
                {selectable && (
                  <td onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" aria-label={`Select row ${row.id}`} checked={selected.has(row.id)} onChange={() => toggleOne(row.id)} />
                  </td>
                )}
                {columns.map((column) => (
                  <td key={column.key} style={{ textAlign: column.align }}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>{filtered.length} record{filtered.length === 1 ? '' : 's'}</span>
        <Pagination page={safePage} pageSize={pageSize} total={filtered.length} onPageChange={setPage} showInfo={false} />
      </div>
    </div>
  )
}

export function DeleteAction({ onClick }) {
  return <Button size="sm" variant="ghost" shape="icon" aria-label="Delete" onClick={onClick}><Trash2 size={15} /></Button>
}
