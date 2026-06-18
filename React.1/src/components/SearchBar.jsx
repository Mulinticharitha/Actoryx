import React from 'react';

export default function SearchBar({ searchTerm, setSearchTerm, metrics }) {
  return (
    <div style={styles.controlsContainer}>
      <div style={styles.metricsWrapper}>
        <div style={styles.metricCard}>
          <span style={styles.metricLabel}>Total Team</span>
          <span style={styles.metricValue}>{metrics.total}</span>
        </div>
        <div style={styles.metricCard}>
          <span style={styles.metricLabel}>Active Interns</span>
          <span style={styles.metricValue}><span style={styles.pulse}></span>{metrics.active}</span>
        </div>
        <div style={styles.metricCard}>
          <span style={styles.metricLabel}>Departments</span>
          <span style={styles.metricValue}>{metrics.departments}</span>
        </div>
      </div>

      <div style={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Filter team members by name, role, or core skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />
        {searchTerm && (
          <button onClick={() => setSearchTerm('')} style={styles.clearBtn}>Clear</button>
        )}
      </div>
    </div>
  );
}

const styles = {
  controlsContainer: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  metricsWrapper: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' },
  metricCard: { backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  metricLabel: { fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: '600' },
  metricValue: { fontSize: '1.75rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  pulse: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' },
  searchWrapper: { position: 'relative', display: 'flex', alignItems: 'center' },
  input: { width: '100%', padding: '1.1rem 1.25rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none' },
  clearBtn: { position: 'absolute', right: '1.25rem', background: 'var(--bg-surface)', border: 'none', color: 'var(--text-primary)', padding: '0.35rem 0.75rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' }
};