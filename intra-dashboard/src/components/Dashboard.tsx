export function Dashboard() {
  return (
    <div className="flex flex-col gap-4">
      {/* Profile + Status Section */}
      <section className="grid gap-4 profile-status-grid">
        {/* Profile Card */}
        <div className="intra-card">
          <div className="grid gap-4 items-center" style={{ gridTemplateColumns: 'auto minmax(0, 1fr)' }}>
            <div style={{ width: '72px', height: '72px', borderRadius: '10px', background: '#e8e8e8' }}></div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>wojtan_w</div>
              <div style={{ fontSize: '13px', color: 'var(--intra-text-muted)' }}>wojtan_w@etna-alternance.net</div>
              <div style={{ marginTop: '8px' }}>
                <span className="intra-tag intra-tag--promo">Promo 2029 · C2WK ETNA 2 Octobre</span>
              </div>
            </div>
          </div>
        </div>

        {/* Work Status Card */}
        <div className="intra-card">
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>Work status</div>
          <div style={{ marginTop: '8px' }}>
            <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.03em', color: 'var(--intra-text-muted)', marginBottom: '4px' }}>
              Current contract
            </div>
            <div className="intra-input" style={{ padding: '6px 10px', fontSize: '12px', background: '#f5f5f7' }}>
              No contract in progress
            </div>
          </div>
        </div>
      </section>

      {/* Composer Section */}
      <section className="intra-card">
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>New conversation</div>
        <div style={{ marginTop: '8px' }}>
          <input className="intra-input" placeholder="Conversation title" />
        </div>
        <div className="flex gap-2" style={{ marginTop: '8px' }}>
          <div style={{ flex: 1 }}>
            <input className="intra-input" placeholder="Choose a circle…" />
          </div>
          <div className="intra-chip">Visibility: Students</div>
        </div>
        <div style={{ marginTop: '8px' }}>
          <textarea className="intra-input" placeholder="Express yourself…" style={{ minHeight: '48px', resize: 'vertical' }}></textarea>
        </div>
        <div className="flex justify-end gap-2" style={{ marginTop: '8px' }}>
          <button className="intra-btn-outline">Cancel</button>
          <button className="intra-btn-primary">Start conversation</button>
        </div>
      </section>

      {/* Feed Item */}
      <section className="intra-card">
        <div className="flex items-center gap-2.5" style={{ marginBottom: '4px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '999px', background: '#e8e8e8' }}></div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 500 }}>perrot_y</div>
            <div style={{ fontSize: '11px', color: 'var(--intra-text-muted)' }}>IDV-ANGU · 16 hours ago</div>
          </div>
        </div>
        <div style={{ marginTop: '8px', fontSize: '13px', color: '#333' }}>
          Bonjour, les soutenances de votre module IDV-ANGU auront lieu lundi 24 et mardi 25
          novembre de 9h00 à 12h00. Les créneaux sont disponibles sur votre intra.
        </div>
        <div className="flex gap-2" style={{ marginTop: '16px' }}>
          <button className="intra-btn-outline">Reply</button>
          <span className="intra-chip">0 👍 · 0 👎</span>
        </div>
      </section>
    </div>
  );
}
