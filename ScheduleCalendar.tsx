'use client'

import { useState } from 'react'

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const currentMonthDays = [22, 23, 24, 25, 26, 27, 28, 29, 30, 31]

export default function ScheduleCalendar() {
  const [selectedDate, setSelectedDate] = useState(25)

  return (
    <div style={{ 
      backgroundColor: 'white', 
      borderRadius: '16px', 
      padding: '20px', 
      border: '1px solid #e2e8f0' 
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#0f172a', margin: 0 }}>Schedule Calendar</h3>
        <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', cursor: 'pointer' }}>
          View All
        </button>
      </div>

      <div style={{ marginTop: '8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '12px' }}>
          {weekDays.map((day, idx) => (
            <span key={idx} style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
              {day}
            </span>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
          {currentMonthDays.map((date, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDate(date)}
              style={{
                padding: '8px 0',
                textAlign: 'center',
                fontSize: '14px',
                fontWeight: '500',
                color: selectedDate === date ? 'white' : '#334155',
                backgroundColor: selectedDate === date ? '#3b82f6' : 'transparent',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {date}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}