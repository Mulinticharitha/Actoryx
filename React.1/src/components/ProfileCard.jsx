import React from 'react';

export default function ProfileCard({ member, onSelect }) {
  const getAvatarGradient = (name) => {
    const colors = [
      'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      'linear-gradient(135deg, #ec4899, #be185d)',
      'linear-gradient(135deg, #10b981, #047857)',
      'linear-gradient(135deg, #f59e0b, #b45309)'
    ];
    return colors[name.length % colors.length];
  };

  return (
    <div style={styles.card} onClick={() => onSelect(member)}>
      <div style={{ ...styles.avatar, background: getAvatarGradient(member.name) }}>
        {member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
      </div>
      <h3 style={styles.name}>{member.name}</h3>
      <span style={styles.role}>{member.role}</span>
      <div style={styles.skillsContainer}>
        {member.skills.slice(0, 2).map((skill, i) => (
          <span key={i} style={styles.skillBadge}>{skill}</span>
        ))}
      </div>
      <a href={`mailto:${member.email}`} style={styles.emailBtn} onClick={(e) => e.stopPropagation()}>
        Message
      </a>
    </div>
  );
}

const styles = {
  card: { backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' },
  avatar: { width: '70px', height: '70px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.25rem' },
  name: { fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.25rem' },
  role: { fontSize: '0.85rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600', marginBottom: '1rem' },
  skillsContainer: { display: 'flex', gap: '0.4rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' },
  skillBadge: { backgroundColor: 'var(--bg-surface)', padding: '0.25rem 0.5rem', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)' },
  emailBtn: { width: '100%', display: 'block', padding: '0.6rem', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem' }
};