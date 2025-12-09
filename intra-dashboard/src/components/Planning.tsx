export function Planning() {
  const events = [
    { date: '2025-11-24', time: '09:00 - 12:00', title: 'IDV-ANGU Defense', type: 'defense', location: 'Room 301' },
    { date: '2025-11-25', time: '09:00 - 12:00', title: 'IDV-ANGU Defense', type: 'defense', location: 'Room 301' },
    { date: '2025-11-27', time: '14:00 - 17:00', title: 'ETN-NEURO Workshop', type: 'workshop', location: 'Lab A' },
    { date: '2025-12-02', time: '10:00 - 12:00', title: 'PRO-INTG Presentation', type: 'presentation', location: 'Amphitheater' },
    { date: '2026-01-17', time: '23:59', title: 'ETN-INFO Deadline', type: 'deadline', location: 'Online' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="intra-card">
        <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>Planning</div>
        <div style={{ fontSize: '13px', color: 'var(--intra-text-muted)' }}>
          Your upcoming events and deadlines
        </div>
      </div>

      {/* Calendar View */}
      <section className="intra-card">
        <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '14px', fontWeight: 600 }}>November - December 2025</div>
          <div className="flex gap-2">
            <button className="intra-btn-outline">Week</button>
            <button className="intra-btn-primary">Month</button>
          </div>
        </div>

        <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} style={{ fontSize: '11px', fontWeight: 600, color: 'var(--intra-text-muted)', textAlign: 'center', padding: '8px' }}>
              {day}
            </div>
          ))}
          {Array.from({ length: 35 }, (_, i) => {
            const dayNum = i - 2; // Start from day 1 on Wednesday
            const hasEvent = dayNum === 24 || dayNum === 25 || dayNum === 27;
            return (
              <div
                key={i}
                style={{
                  padding: '12px',
                  textAlign: 'center',
                  fontSize: '13px',
                  borderRadius: '4px',
                  background: hasEvent ? 'rgba(0, 151, 161, 0.08)' : 'transparent',
                  border: hasEvent ? '1px solid var(--intra-primary)' : '1px solid transparent',
                  color: dayNum < 1 || dayNum > 30 ? '#ccc' : 'var(--intra-text-main)',
                }}
              >
                {dayNum > 0 && dayNum <= 30 ? dayNum : ''}
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="intra-card">
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>Upcoming events</div>
        <div className="flex flex-col gap-3">
          {events.map((event, i) => (
            <div key={i} className="flex gap-4 p-3" style={{ border: '1px solid var(--intra-border-subtle)', borderRadius: '6px' }}>
              <div style={{ minWidth: '60px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: 'var(--intra-text-muted)', textTransform: 'uppercase' }}>
                  {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                </div>
                <div style={{ fontSize: '20px', fontWeight: 600 }}>
                  {new Date(event.date).getDate()}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '2px' }}>{event.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)' }}>
                  {event.time} · {event.location}
                </div>
              </div>
              <div>
                {event.type === 'defense' && <span className="intra-tag intra-tag--soft-warning">Defense</span>}
                {event.type === 'workshop' && <span className="intra-tag intra-tag--promo">Workshop</span>}
                {event.type === 'deadline' && <span className="intra-tag intra-tag--warning">Deadline</span>}
                {event.type === 'presentation' && <span className="intra-tag" style={{ background: '#e8e8e8' }}>Presentation</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
