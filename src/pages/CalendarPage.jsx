import { useMemo, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react'
import { Badge, Button, Card, CardBody, CardHeader, Field, Input, Modal } from '../components/ui'
import { ManagementHeader } from '../components/layout/ManagementHeader'
import { calendarEvents as seedEvents } from '../data/mockData'
import { useUI } from '../context/UIContext'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function toKey(events) {
  return Object.entries(events).reduce((acc, [day, list]) => {
    acc[day] = list.map((event, index) => ({ id: `${day}-${index}`, ...event }))
    return acc
  }, {})
}

export function CalendarPage() {
  const today = new Date()
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [events, setEvents] = useState(() => toKey(seedEvents))
  const [selectedDay, setSelectedDay] = useState(today.getDate())
  const [modalOpen, setModalOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [color, setColor] = useState('primary')
  const { toast } = useUI()

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth()

  const cells = useMemo(() => {
    const out = []
    for (let i = 0; i < firstWeekday; i += 1) out.push(null)
    for (let day = 1; day <= daysInMonth; day += 1) out.push(day)
    while (out.length % 7 !== 0) out.push(null)
    return out
  }, [firstWeekday, daysInMonth])

  const selectedEvents = events[selectedDay] || []

  const shift = (amount) => {
    setViewDate(new Date(year, month + amount, 1))
    setSelectedDay(null)
  }

  const addEvent = () => {
    if (!title.trim() || !selectedDay) return
    const event = { id: `${selectedDay}-${Date.now()}`, title: title.trim(), color }
    setEvents((current) => ({ ...current, [selectedDay]: [...(current[selectedDay] || []), event] }))
    setTitle('')
    setModalOpen(false)
    toast(`Event added to ${MONTHS[month]} ${selectedDay}`, 'success')
  }

  const removeEvent = (id) => {
    setEvents((current) => ({
      ...current,
      [selectedDay]: (current[selectedDay] || []).filter((e) => e.id !== id),
    }))
    toast('Event removed', 'info')
  }

  return (
    <div className="page">
      <ManagementHeader
        eyebrow="System" title="Calendar" icon={CalendarDays}
        description="Plan upcoming releases, meetings and milestones."
        breadcrumb="Calendar"
        actions={
          <>
            <Button variant="outline" onClick={() => { setViewDate(new Date(today.getFullYear(), today.getMonth(), 1)); setSelectedDay(today.getDate()) }}>Today</Button>
            <Button icon={<Plus size={16} />} onClick={() => setModalOpen(true)} disabled={!selectedDay}>Add event</Button>
          </>
        }
      />

      <div className="grid grid-main">
        <Card>
          <div className="calendar-nav">
            <div className="flex items-center gap-2">
              <Button variant="ghost" shape="icon" aria-label="Previous month" onClick={() => shift(-1)}><ChevronLeft size={18} /></Button>
              <h3 style={{ fontSize: 17, minWidth: 150, textAlign: 'center' }}>{MONTHS[month]} {year}</h3>
              <Button variant="ghost" shape="icon" aria-label="Next month" onClick={() => shift(1)}><ChevronRight size={18} /></Button>
            </div>
            <Badge variant="neutral">{Object.values(events).flat().length} events</Badge>
          </div>
          <CardBody>
            <div className="calendar-grid">
              {DAYS.map((day) => <div key={day} className="calendar-weekday">{day}</div>)}
              {cells.map((day, index) => {
                const dayEvents = day ? events[day] || [] : []
                const isToday = isCurrentMonth && day === today.getDate()
                return day ? (
                  <button
                    key={index}
                    type="button"
                    className={`calendar-day ${selectedDay === day ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                    onClick={() => setSelectedDay(day)}
                  >
                    <span className="calendar-day-num">{day}</span>
                    <span className="calendar-events">
                      {dayEvents.slice(0, 2).map((event) => (
                        <span key={event.id} className={`calendar-event event-${event.color}`}>{event.title}</span>
                      ))}
                      {dayEvents.length > 2 && <span className="text-xs text-muted">+{dayEvents.length - 2} more</span>}
                    </span>
                  </button>
                ) : <div key={index} className="calendar-day empty" />
              })}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title={selectedDay ? `${MONTHS[month]} ${selectedDay}` : 'Select a day'}
            subtitle={selectedDay ? `${selectedEvents.length} event${selectedEvents.length === 1 ? '' : 's'} scheduled` : 'Pick a date to see its events'}
          />
          <CardBody className="flex flex-col gap-3">
            {selectedEvents.length === 0 ? (
              <div className="empty-state" style={{ padding: 28 }}>
                <CalendarDays size={24} />
                <h3>No events</h3>
                <p>Nothing scheduled for this day.</p>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setModalOpen(true)}>Add event</button>
              </div>
            ) : selectedEvents.map((event) => (
              <div key={event.id} className="calendar-event-detail">
                <span className={`legend-swatch event-${event.color}`} />
                <span className="flex-1 text-sm">{event.title}</span>
                <Button variant="ghost" shape="icon" size="sm" aria-label={`Delete ${event.title}`} onClick={() => removeEvent(event.id)}><Trash2 size={14} /></Button>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <Modal
        open={modalOpen} onClose={() => setModalOpen(false)}
        title="Add event" subtitle={`${MONTHS[month]} ${selectedDay}, ${year}`}
        size="sm"
        footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={addEvent} disabled={!title.trim()}>Add event</Button></>}
      >
        <div className="flex flex-col gap-4">
          <Field label="Event title" required><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Team sync" onKeyDown={(e) => { if (e.key === 'Enter') addEvent() }} /></Field>
          <Field label="Color">
            <div className="flex items-center gap-2">
              {['primary', 'success', 'warning', 'info', 'danger'].map((option) => (
                <button key={option} type="button" className={`color-choice ${color === option ? 'active' : ''}`} style={{ background: `var(--${option})` }} onClick={() => setColor(option)} aria-label={`${option} color`} />
              ))}
            </div>
          </Field>
        </div>
      </Modal>
    </div>
  )
}
