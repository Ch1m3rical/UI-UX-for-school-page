export function Walls() {
  const posts = [
    {
      id: 1,
      author: 'perrot_y',
      circle: 'IDV-ANGU',
      timestamp: '16 hours ago',
      content: 'Bonjour, les soutenances de votre module IDV-ANGU auront lieu lundi 24 et mardi 25 novembre de 9h00 à 12h00. Les créneaux sont disponibles sur votre intra.',
      likes: 12,
      dislikes: 0,
      replies: 3,
      isPinned: true
    },
    {
      id: 2,
      author: 'martin_l',
      circle: 'ETN-NEURO',
      timestamp: '1 day ago',
      content: 'N\'oubliez pas de soumettre vos exercices UX/UI avant vendredi. Les créneaux de défense sont maintenant disponibles !',
      likes: 8,
      dislikes: 0,
      replies: 5,
      isPinned: false
    },
    {
      id: 3,
      author: 'wojtan_w',
      circle: 'Promo 2029',
      timestamp: '2 days ago',
      content: 'Quelqu\'un aurait des ressources pour le projet ETN-INFO ? Je cherche de la documentation sur l\'architecture microservices.',
      likes: 15,
      dislikes: 1,
      replies: 8,
      isPinned: false
    },
    {
      id: 4,
      author: 'dubois_a',
      circle: 'PRO-INTG',
      timestamp: '3 days ago',
      content: 'Rappel : Les ateliers entretiens partenaires reprennent la semaine prochaine. Pensez à mettre à jour vos CV !',
      likes: 20,
      dislikes: 0,
      replies: 2,
      isPinned: false
    },
    {
      id: 5,
      author: 'laurent_m',
      circle: 'General',
      timestamp: '4 days ago',
      content: 'Félicitations à tous pour vos excellents résultats sur le module React ! La promo a vraiment assuré 🚀',
      likes: 45,
      dislikes: 0,
      replies: 12,
      isPinned: false
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="intra-card">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>Walls</div>
            <div style={{ fontSize: '13px', color: 'var(--intra-text-muted)' }}>
              Conversations and announcements from your circles
            </div>
          </div>
          <button className="intra-btn-primary">New Post</button>
        </div>
      </div>

      {/* Filter Circles */}
      <section className="intra-card">
        <div className="flex gap-2 flex-wrap">
          <button className="intra-btn-primary" style={{ fontSize: '12px', padding: '4px 12px' }}>All Circles</button>
          <button className="intra-btn-outline" style={{ fontSize: '12px', padding: '4px 12px' }}>Promo 2029</button>
          <button className="intra-btn-outline" style={{ fontSize: '12px', padding: '4px 12px' }}>My Modules</button>
          <button className="intra-btn-outline" style={{ fontSize: '12px', padding: '4px 12px' }}>General</button>
        </div>
      </section>

      {/* Posts Feed */}
      <section className="flex flex-col gap-3">
        {posts.map((post) => (
          <div key={post.id} className="intra-card" style={{ position: 'relative' }}>
            {post.isPinned && (
              <div className="flex items-center gap-1" style={{ fontSize: '11px', color: 'var(--intra-primary)', marginBottom: '8px', fontWeight: 500 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M9 5l3-3 3 3M9 19l3 3 3-3" />
                </svg>
                Pinned Post
              </div>
            )}
            
            <div className="flex items-center gap-2.5" style={{ marginBottom: '4px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '999px', background: '#e8e8e8' }}></div>
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-2">
                  <div style={{ fontSize: '13px', fontWeight: 500 }}>{post.author}</div>
                  <div className="intra-chip" style={{ fontSize: '10px' }}>{post.circle}</div>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--intra-text-muted)' }}>{post.timestamp}</div>
              </div>
            </div>
            
            <div style={{ marginTop: '12px', fontSize: '13px', color: '#333', lineHeight: '1.5' }}>
              {post.content}
            </div>
            
            <div className="flex items-center justify-between" style={{ marginTop: '16px' }}>
              <div className="flex gap-2">
                <button className="intra-btn-outline" style={{ fontSize: '12px', padding: '4px 12px' }}>
                  Reply ({post.replies})
                </button>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1" style={{ fontSize: '12px', color: 'var(--intra-text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  <span>👍</span>
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center gap-1" style={{ fontSize: '12px', color: 'var(--intra-text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  <span>👎</span>
                  <span>{post.dislikes}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Active Circles */}
      <section className="intra-card">
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>Your Active Circles</div>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
          {[
            { name: 'Promo 2029', members: 124, posts: 345 },
            { name: 'IDV-ANGU', members: 32, posts: 67 },
            { name: 'ETN-NEURO', members: 28, posts: 45 },
            { name: 'General', members: 456, posts: 1203 }
          ].map((circle) => (
            <div key={circle.name} className="p-3" style={{ border: '1px solid var(--intra-border-subtle)', borderRadius: '6px' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>{circle.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--intra-text-muted)' }}>
                {circle.members} members · {circle.posts} posts
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}