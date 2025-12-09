export function Tickets() {
  const tickets = [
    { id: '#2847', title: 'Unable to access module resources', status: 'open', priority: 'high', date: '2 hours ago', category: 'Technical' },
    { id: '#2846', title: 'Question about defense schedule', status: 'answered', priority: 'medium', date: '5 hours ago', category: 'Administrative' },
    { id: '#2845', title: 'Grade correction request - ETN-INFO', status: 'in-progress', priority: 'medium', date: '1 day ago', category: 'Academic' },
    { id: '#2844', title: 'Room booking for group work', status: 'resolved', priority: 'low', date: '2 days ago', category: 'Administrative' },
    { id: '#2843', title: 'Login issues on mobile app', status: 'open', priority: 'high', date: '3 days ago', category: 'Technical' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="intra-card">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>Support Tickets</div>
            <div style={{ fontSize: '13px', color: 'var(--intra-text-muted)' }}>
              Track and manage your support requests
            </div>
          </div>
          <button className="intra-btn-primary">New Ticket</button>
        </div>
      </div>

      {/* Filters */}
      <section className="intra-card">
        <div className="flex gap-2">
          <button className="intra-btn-primary" style={{ fontSize: '12px', padding: '4px 12px' }}>All</button>
          <button className="intra-btn-outline" style={{ fontSize: '12px', padding: '4px 12px' }}>Open</button>
          <button className="intra-btn-outline" style={{ fontSize: '12px', padding: '4px 12px' }}>In Progress</button>
          <button className="intra-btn-outline" style={{ fontSize: '12px', padding: '4px 12px' }}>Resolved</button>
        </div>
      </section>

      {/* Tickets List */}
      <section className="flex flex-col gap-3">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="intra-card">
            <div className="flex items-start justify-between gap-4">
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-2" style={{ marginBottom: '4px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--intra-text-muted)', fontWeight: 500 }}>{ticket.id}</span>
                  <span className="intra-chip" style={{ fontSize: '10px' }}>{ticket.category}</span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '6px' }}>{ticket.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)' }}>
                  Updated {ticket.date}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {ticket.priority === 'high' && <span className="intra-tag intra-tag--warning">High Priority</span>}
                {ticket.priority === 'medium' && <span className="intra-tag intra-tag--soft-warning">Medium</span>}
                {ticket.priority === 'low' && <span className="intra-tag" style={{ background: '#e8e8e8' }}>Low</span>}
                
                {ticket.status === 'open' && (
                  <span className="intra-tag" style={{ background: '#ea5b0b', color: '#fff' }}>Open</span>
                )}
                {ticket.status === 'in-progress' && (
                  <span className="intra-tag" style={{ background: '#0097a1', color: '#fff' }}>In Progress</span>
                )}
                {ticket.status === 'answered' && (
                  <span className="intra-tag intra-tag--promo">Answered</span>
                )}
                {ticket.status === 'resolved' && (
                  <span className="intra-tag" style={{ background: '#4ade80', color: '#fff' }}>Resolved</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Stats */}
      <section className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--intra-primary)' }}>12</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Total Tickets</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: '#ea5b0b' }}>2</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Open</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: '#4ade80' }}>8</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Resolved</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--intra-text-muted)' }}>2.5h</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Avg Response Time</div>
        </div>
      </section>
    </div>
  );
}
