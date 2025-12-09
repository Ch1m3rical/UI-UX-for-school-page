export function Tools() {
  const tools = [
    {
      category: 'Academic',
      items: [
        { name: 'Grade Calculator', description: 'Calculate your GPA and module grades', icon: '📊', color: 'var(--intra-primary)' },
        { name: 'Study Planner', description: 'Plan your study sessions and track progress', icon: '📚', color: '#2c256c' },
        { name: 'Resource Library', description: 'Access course materials and documentation', icon: '📁', color: '#fa9f6c' },
      ]
    },
    {
      category: 'Professional',
      items: [
        { name: 'CV Builder', description: 'Create and update your professional CV', icon: '📄', color: '#4ade80' },
        { name: 'Interview Prep', description: 'Practice for partner interviews', icon: '💼', color: '#2c256c' },
        { name: 'Job Board', description: 'Browse internship and job opportunities', icon: '🎯', color: 'var(--intra-primary)' },
      ]
    },
    {
      category: 'Communication',
      items: [
        { name: 'Direct Messages', description: 'Send private messages to students and staff', icon: '💬', color: '#0097a1' },
        { name: 'Group Chat', description: 'Create and join group discussions', icon: '👥', color: '#fa9f6c' },
        { name: 'Video Calls', description: 'Schedule and join video conferences', icon: '📹', color: '#ea5b0b' },
      ]
    },
    {
      category: 'Administration',
      items: [
        { name: 'Room Booking', description: 'Reserve study rooms and workspaces', icon: '🏢', color: '#2c256c' },
        { name: 'Document Requests', description: 'Request certificates and attestations', icon: '📋', color: 'var(--intra-primary)' },
        { name: 'Absence Manager', description: 'Report and track your absences', icon: '📅', color: '#fa9f6c' },
      ]
    },
  ];

  const quickLinks = [
    { name: 'Moodle', url: '#', icon: '🎓' },
    { name: 'Office 365', url: '#', icon: '📧' },
    { name: 'Library Portal', url: '#', icon: '📖' },
    { name: 'IT Support', url: '#', icon: '🛠️' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="intra-card">
        <div>
          <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>Tools & Resources</div>
          <div style={{ fontSize: '13px', color: 'var(--intra-text-muted)' }}>
            Access all your essential tools and services
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <section className="intra-card">
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>Quick Links</div>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          {quickLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              className="flex items-center gap-3 p-3"
              style={{
                border: '1px solid var(--intra-border-subtle)',
                borderRadius: '6px',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--intra-primary)';
                e.currentTarget.style.background = 'rgba(0, 151, 161, 0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--intra-border-subtle)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <span style={{ fontSize: '24px' }}>{link.icon}</span>
              <span style={{ fontSize: '13px', fontWeight: 500 }}>{link.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Tools by Category */}
      {tools.map((category) => (
        <section key={category.category} className="intra-card">
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>{category.category}</div>
          <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {category.items.map((tool) => (
              <div
                key={tool.name}
                className="p-4"
                style={{
                  border: '1px solid var(--intra-border-subtle)',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = tool.color;
                  e.currentTarget.style.boxShadow = `0 2px 8px rgba(0, 0, 0, 0.08)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--intra-border-subtle)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: tool.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px',
                      flexShrink: 0,
                    }}
                  >
                    {tool.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>{tool.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', lineHeight: '1.4' }}>
                      {tool.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Usage Stats */}
      <section className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--intra-primary)' }}>15</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Tools Used This Week</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: '#fa9f6c' }}>42</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Documents Generated</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: '#4ade80' }}>8</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Rooms Booked</div>
        </div>
      </section>
    </div>
  );
}
