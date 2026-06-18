import React, { useState, useEffect } from 'react';

export default function Header({ userName = "Charitha" }) {
  const [greeting, setGreeting] = useState('');
  const [icon, setIcon] = useState('👋');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good morning');
      setIcon('🌅');
    } else if (hour < 18) {
      setGreeting('Good afternoon');
      setIcon('☀️');
    } else {
      setGreeting('Good evening');
      setIcon('🌙');
    }
  }, []);

  return (
    <header style={styles.header}>
      <div>
        <h1 style={styles.title}>{greeting}, {userName}! {icon}</h1>
        <p style={styles.subtitle}>Welcome back to your workspace.</p>
      </div>
      <div style={styles.brandContainer}>
        <span style={styles.brandText}>Actoryx Technologies</span>
        <span style={styles.badge}>Hub v2.0</span>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '2rem',
    backgroundColor: 'var(--bg-secondary)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow-md)',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: { fontSize: '1.75rem', fontWeight: '700', letterSpacing: '-0.025em' },
  subtitle: { color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.95rem' },
  brandContainer: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  brandText: { fontWeight: '600', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--accent)' },
  badge: { backgroundColor: 'var(--bg-surface)', padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-secondary)' }
};