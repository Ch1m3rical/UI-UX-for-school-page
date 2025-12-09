export function RightSidebar() {
  return (
    <aside className="intra-rightbar">
      <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>Current activities</div>

      <div className="intra-card">
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>PRO-INTG</div>
        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
          Project
        </div>
        <a href="#" style={{ fontSize: '13px', color: 'var(--intra-primary)', textDecoration: 'none' }}>
          Atelier entretien partenaire 2
        </a>
        <div style={{ marginTop: '8px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
          Courses
        </div>
        <div style={{ color: 'var(--intra-text-muted)', fontSize: '12px' }}>
          Box employabilité · CV · Lettre de motivation · Annonces…
        </div>
      </div>

      <div className="intra-card" style={{ marginTop: '12px' }}>
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>ETN-NEURO</div>
        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
          Project
        </div>
        <a href="#" style={{ fontSize: '13px', color: 'var(--intra-primary)', textDecoration: 'none' }}>
          Exercices workshop UXUI
        </a>
        <div style={{ marginTop: '8px' }}>
          <span className="intra-tag intra-tag--soft-warning">Defense slots available</span>
        </div>
      </div>

      <div className="intra-card" style={{ marginTop: '12px' }}>
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>ETN-INFO</div>
        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)' }}>
          Project
        </div>
        <a href="#" style={{ fontSize: '13px', color: 'var(--intra-primary)', textDecoration: 'none' }}>
          Mêlée
        </a>
        <div style={{ marginTop: '8px' }}>
          <span className="intra-tag intra-tag--warning">Due Saturday 17 January 2026</span>
        </div>
      </div>
    </aside>
  );
}
