import React from 'react';
import ProfileCard from './ProfileCard';

export default function TeamGrid({ members, activeModalMember, setActiveModalMember }) {
  if (members.length === 0) {
    return (
      <div style={styles.emptyState}>
        <h3>No matching team members found</h3>
      </div>
    );
  }

  return (
    <main style={styles.sectionContainer}>
      <h2 style={styles.sectionTitle}>Team Directory</h2>
      <div style={styles.grid}>
        {members.map(member => (
          <ProfileCard key={member.id} member={member} onSelect={setActiveModalMember} />
        ))}
      </div>

      {activeModalMember && (
        <div style={styles.modalOverlay} onClick={() => setActiveModalMember(null)}>
          <div style={styles.modalBody} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeModal} onClick={() => setActiveModalMember(null)}>&times;</button>
            <span style={styles.statusBadge}>● Active Assignment</span>
            <h2 style={styles.modalName}>{activeModalMember.name}</h2>
            <p style={styles.modalRole}>{activeModalMember.role}</p>
            <hr style={styles.divider} />
            <div style={styles.metaRow}>
              <strong>Current Project:</strong>
              <p style={styles.metaText}>{activeModalMember.currentProject}</p>
            </div>
            <div style={styles.metaRow}>
              <strong>Core Skills & Stack:</strong>
              <div style={styles.modalSkillsGrid}>
                {activeModalMember.skills.map((skill, i) => (
                  <span key={i} style={styles.modalSkillTag}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

const styles = {
  sectionContainer: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  sectionTitle: { fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-secondary)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
  emptyState: { textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-color)', color: 'var(--text-secondary)' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justify: 'center', zIndex: 1000 },
  modalBody: { backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '500px', padding: '2.5rem', position: 'relative' },
  closeModal: { position: 'absolute', top: '1rem', right: '1.25rem', background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '2rem', cursor: 'pointer' },
  statusBadge: { color: '#10b981', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase' },
  modalName: { fontSize: '2rem', fontWeight: '700', marginTop: '0.5rem' },
  modalRole: { color: 'var(--accent)', fontWeight: '600' },
  divider: { margin: '1.5rem 0', border: 'none', borderTop: '1px solid var(--border-color)' },
  metaRow: { marginBottom: '1.25rem' },
  metaText: { color: 'var(--text-secondary)', marginTop: '0.25rem' },
  modalSkillsGrid: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' },
  modalSkillTag: { backgroundColor: 'var(--bg-surface)', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.85rem' }
};