export function Modules() {
  const modules = [
    {
      code: 'IDV-ANGU',
      name: 'Angular Development',
      instructor: 'perrot_y',
      progress: 75,
      grade: 'A',
      status: 'in-progress',
      credits: 4,
      nextDeadline: 'Defense: Nov 24-25, 2025'
    },
    {
      code: 'ETN-NEURO',
      name: 'UX/UI Design Workshop',
      instructor: 'martin_l',
      progress: 60,
      grade: 'B+',
      status: 'in-progress',
      credits: 3,
      nextDeadline: 'Workshop: Nov 27, 2025'
    },
    {
      code: 'PRO-INTG',
      name: 'Professional Integration',
      instructor: 'dubois_a',
      progress: 45,
      grade: null,
      status: 'in-progress',
      credits: 2,
      nextDeadline: 'Presentation: Dec 2, 2025'
    },
    {
      code: 'ETN-INFO',
      name: 'Information Systems',
      instructor: 'bernard_t',
      progress: 30,
      grade: null,
      status: 'in-progress',
      credits: 5,
      nextDeadline: 'Project: Jan 17, 2026'
    },
    {
      code: 'WEB-REACT',
      name: 'React Development',
      instructor: 'laurent_m',
      progress: 100,
      grade: 'A+',
      status: 'completed',
      credits: 4,
      nextDeadline: null
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="intra-card">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>My Modules</div>
            <div style={{ fontSize: '13px', color: 'var(--intra-text-muted)' }}>
              Promo 2029 · C2WK ETNA 2 Octobre
            </div>
          </div>
          <div className="flex gap-2">
            <button className="intra-btn-outline">Current</button>
            <button className="intra-btn-outline">Completed</button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <section className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--intra-primary)' }}>18</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Total Credits</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: '#4ade80' }}>3.6</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>GPA</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: '#fa9f6c' }}>4</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>In Progress</div>
        </div>
        <div className="intra-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--intra-text-muted)' }}>1</div>
          <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)', marginTop: '4px' }}>Completed</div>
        </div>
      </section>

      {/* Modules List */}
      <section className="flex flex-col gap-3">
        {modules.map((module) => (
          <div key={module.code} className="intra-card">
            <div className="flex items-start justify-between gap-4" style={{ marginBottom: '12px' }}>
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-2" style={{ marginBottom: '4px' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--intra-primary)' }}>{module.code}</div>
                  {module.status === 'completed' && (
                    <span className="intra-chip" style={{ background: '#4ade80', color: '#fff', border: 'none' }}>Completed</span>
                  )}
                  {module.status === 'in-progress' && (
                    <span className="intra-chip" style={{ background: 'var(--intra-primary)', color: '#fff', border: 'none' }}>In Progress</span>
                  )}
                </div>
                <div style={{ fontSize: '15px', fontWeight: 500, marginBottom: '4px' }}>{module.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--intra-text-muted)' }}>
                  Instructor: {module.instructor} · {module.credits} credits
                </div>
              </div>
              <div style={{ minWidth: '60px', textAlign: 'right' }}>
                {module.grade ? (
                  <div>
                    <div style={{ fontSize: '20px', fontWeight: 600, color: module.grade.startsWith('A') ? '#4ade80' : '#fa9f6c' }}>
                      {module.grade}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--intra-text-muted)' }}>Grade</div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: '20px', fontWeight: 600, color: 'var(--intra-text-muted)' }}>—</div>
                    <div style={{ fontSize: '11px', color: 'var(--intra-text-muted)' }}>Pending</div>
                  </div>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div style={{ marginBottom: '8px' }}>
              <div className="flex items-center justify-between" style={{ fontSize: '11px', color: 'var(--intra-text-muted)', marginBottom: '4px' }}>
                <span>Progress</span>
                <span>{module.progress}%</span>
              </div>
              <div style={{ height: '6px', background: '#e8e8e8', borderRadius: '999px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${module.progress}%`,
                    height: '100%',
                    background: module.progress === 100 ? '#4ade80' : 'var(--intra-primary)',
                    borderRadius: '999px',
                    transition: 'width 0.3s ease'
                  }}
                ></div>
              </div>
            </div>

            {/* Next Deadline */}
            {module.nextDeadline && (
              <div className="flex items-center gap-2">
                <span style={{ fontSize: '12px', color: 'var(--intra-text-muted)' }}>Next:</span>
                <span style={{ fontSize: '12px', fontWeight: 500 }}>{module.nextDeadline}</span>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}