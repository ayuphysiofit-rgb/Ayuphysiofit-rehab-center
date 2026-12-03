'use client'

import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import type { BookingState } from './types'

interface Slot { slot_start: string; slot_end: string; is_available: boolean }

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

function calendarGrid(year: number, month: number): (number | null)[][] {
  const first = new Date(year, month, 1).getDay()
  const days  = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = Array(first).fill(null)
  for (let d = 1; d <= days; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  const rows: (number | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7))
  return rows
}

function isoDate(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
}

interface Props {
  value: Pick<BookingState, 'serviceId' | 'date' | 'startTime' | 'endTime'>
  onSelect: (date: string, start: string, end: string) => void
}

export function StepDateTime({ value, onSelect }: Props) {
  const now = new Date()
  const [viewYear,  setViewYear]  = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())
  const [slots, setSlots] = useState<Slot[]>([])
  const [loading, setLoading] = useState(false)

  const todayStr = isoDate(now.getFullYear(), now.getMonth(), now.getDate())

  const fetchSlots = useCallback(async (date: string) => {
    setLoading(true)
    setSlots([])
    try {
      const qs = new URLSearchParams({ date })
      if (value.serviceId) qs.set('serviceId', value.serviceId)
      const res = await fetch(`/api/slots?${qs}`)
      const json = await res.json()
      setSlots(json.slots ?? [])
    } catch {
      setSlots([])
    } finally {
      setLoading(false)
    }
  }, [value.serviceId])

  useEffect(() => {
    if (value.date) fetchSlots(value.date)
  }, [value.date, fetchSlots])

  function prevMonth() {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11) }
    else setViewMonth(m => m - 1)
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0) }
    else setViewMonth(m => m + 1)
  }

  // Don't allow navigating before current month
  const isCurrentMonth = viewYear === now.getFullYear() && viewMonth === now.getMonth()

  const rows = calendarGrid(viewYear, viewMonth)

  function selectDate(d: number) {
    const ds = isoDate(viewYear, viewMonth, d)
    if (ds < todayStr) return
    onSelect(ds, '', '')
    fetchSlots(ds)
  }

  function formatSlot(hhmm: string) {
    const [h, m] = hhmm.split(':').map(Number)
    return `${h % 12 || 12}:${String(m).padStart(2,'0')} ${h < 12 ? 'AM' : 'PM'}`
  }

  return (
    <div className="space-y-6">
      {/* Calendar */}
      <div>
        <h2 className="font-heading text-xl text-brand-text mb-4">Choose a date</h2>
        <div className="bg-white rounded-2xl border border-brand-border/40 overflow-hidden shadow-soft">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-brand-border/40">
            <button onClick={prevMonth} disabled={isCurrentMonth} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-brand-surface-alt disabled:opacity-30 transition-colors">
              <ChevronLeft size={16} />
            </button>
            <span className="font-semibold text-sm text-brand-text">{MONTHS[viewMonth]} {viewYear}</span>
            <button onClick={nextMonth} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-brand-surface-alt transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Day labels */}
          <div className="grid grid-cols-7 border-b border-brand-border/40">
            {DAYS.map(d => (
              <div key={d} className="py-2 text-center text-xs font-medium text-brand-text-muted">{d}</div>
            ))}
          </div>

          {/* Date grid */}
          {rows.map((row, ri) => (
            <div key={ri} className="grid grid-cols-7">
              {row.map((day, ci) => {
                if (!day) return <div key={ci} className="p-1" />
                const ds = isoDate(viewYear, viewMonth, day)
                const isPast = ds < todayStr
                const isSunday = new Date(viewYear, viewMonth, day).getDay() === 0
                const isDisabled = isPast || isSunday
                const isSelected = ds === value.date
                const isToday = ds === todayStr

                return (
                  <button
                    key={ci}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => selectDate(day)}
                    className={`m-1 aspect-square rounded-xl text-sm font-medium transition-all flex items-center justify-center ${
                      isSelected ? 'bg-brand-primary text-white shadow-soft' :
                      isToday    ? 'ring-2 ring-brand-primary text-brand-primary font-semibold' :
                      isDisabled ? 'text-brand-text-light cursor-not-allowed' :
                      'text-brand-text hover:bg-brand-primary-muted hover:text-brand-primary'
                    }`}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
        <p className="text-xs text-brand-text-muted mt-2">Sundays and past dates are unavailable.</p>
      </div>

      {/* Slot picker */}
      {value.date && (
        <div>
          <h2 className="font-heading text-xl text-brand-text mb-4">Choose a time</h2>
          {loading ? (
            <div className="flex items-center gap-2 text-brand-text-muted text-sm py-4">
              <Loader2 size={16} className="animate-spin" /> Checking availability…
            </div>
          ) : slots.length === 0 ? (
            <div className="bg-brand-surface-alt rounded-2xl p-5 text-center text-brand-text-muted text-sm">
              No slots available on this date. Please choose another day.
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {slots.filter(s => s.is_available).map(s => {
                const isSelected = s.slot_start === value.startTime
                return (
                  <button
                    key={s.slot_start}
                    type="button"
                    onClick={() => onSelect(value.date, s.slot_start, s.slot_end)}
                    className={`py-2.5 px-3 rounded-xl text-sm font-medium border-2 transition-all ${
                      isSelected
                        ? 'border-brand-primary bg-brand-primary text-white'
                        : 'border-brand-border bg-white text-brand-text hover:border-brand-primary/50 hover:bg-brand-primary-muted'
                    }`}
                  >
                    {formatSlot(s.slot_start)}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
