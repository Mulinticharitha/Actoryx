import React, { useState } from 'react';

export default function FullNameApp() {
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    title: 'Mr.'
  });
  
  const [submittedName, setSubmittedName] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    setFormData({ firstName: '', middleName: '', lastName: '', title: 'Mr.' });
    setSubmittedName(null);
  };

  const generateFullName = () => {
    const { title, firstName, middleName, lastName } = formData;
    if (!firstName.trim() && !lastName.trim()) return '';
    return `${title} ${firstName.trim()} ${middleName.trim() ? middleName.trim() + ' ' : ''}${lastName.trim()}`.trim();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const full = generateFullName();
    if (!formData.firstName.trim()) {
      alert('Please fill out at least the First Name!');
      return;
    }

    const cleanString = (formData.firstName + formData.lastName).replace(/\s+/g, '');
    const vowelCount = cleanString.match(/[aeiouAEIOU]/g)?.length || 0;
    
    setSubmittedName({
      fullName: full,
      initials: `${formData.firstName[0] || ''}${formData.lastName[0] || ''}`.toUpperCase(),
      charCount: cleanString.length,
      vowels: vowelCount,
      rank: cleanString.length > 12 ? 'Executive Tier Elite' : 'Standard Workspace ID'
    });
  };

  return (
    <div style={styles.cardContainer}>
      <div style={styles.formSection}>
        <div style={styles.bannerHeader}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700' }}>Workshop.2-Full name</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>State Tracking & Controlled Inputs</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.formBody}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Honorific Title</label>
            <select name="title" value={formData.title} onChange={handleInputChange} style={styles.input}>
              <option value="Mr.">Mr.</option>
              <option value="Ms.">Ms.</option>
              <option value="Dr.">Dr.</option>
              <option value="Prof.">Prof.</option>
              <option value="Mx.">Mx.</option>
            </select>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>First Name</label>
            <input 
              type="text" 
              name="firstName" 
              value={formData.firstName} 
              onChange={handleInputChange} 
              placeholder="e.g. Vijay" 
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Middle Name <span style={{color: 'var(--text-secondary)', textTransform: 'lowercase'}}>(optional)</span></label>
            <input 
              type="text" 
              name="middleName" 
              value={formData.middleName} 
              onChange={handleInputChange} 
              placeholder="e.g. Kumar" 
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Last Name</label>
            <input 
              type="text" 
              name="lastName" 
              value={formData.lastName} 
              onChange={handleInputChange} 
              placeholder="e.g. Reddy" 
              style={styles.input} 
            />
          </div>

          <div style={styles.btnRow}>
            <button type="submit" style={styles.primaryBtn}>Show Full Name</button>
            <button type="button" onClick={handleClear} style={styles.secondaryBtn}>Reset</button>
          </div>
        </form>
      </div>

      <div style={styles.previewSection}>
        {submittedName ? (
          <div style={styles.badgeContainer}>
            <div style={styles.badgeTopBar}></div>
            <div style={styles.badgeAvatar}>{submittedName.initials || 'ID'}</div>
            <h3 style={styles.badgeName}>{submittedName.fullName}</h3>
            <span style={styles.badgeTag}>{submittedName.rank}</span>
            
            <div style={styles.metricsGrid}>
              <div style={styles.metricItem}>
                <span style={styles.metricVal}>{submittedName.charCount}</span>
                <span style={styles.metricLbl}>Letters</span>
              </div>
              <div style={styles.metricItem}>
                <span style={styles.metricVal}>{submittedName.vowels}</span>
                <span style={styles.metricLbl}>Vowels</span>
              </div>
            </div>
          </div>
        ) : (
          <div style={styles.emptyPreview}>
            <div style={styles.dashedCircle}>?</div>
            <p>Fill out your name metrics and click Show Full Name to issue a dynamic business workspace badge.</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  cardContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' },
  formSection: { padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  bannerHeader: { borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' },
  formBody: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '0.05em', color: 'var(--text-secondary)' },
  input: { padding: '0.85rem 1rem', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', fontSize: '0.95rem', outline: 'none' },
  btnRow: { display: 'flex', gap: '1rem', marginTop: '0.5rem' },
  primaryBtn: { flex: 2, padding: '0.9rem', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: '600', cursor: 'pointer' },
  secondaryBtn: { flex: 1, padding: '0.9rem', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontWeight: '500', cursor: 'pointer' },
  previewSection: { backgroundColor: 'var(--bg-primary)', padding: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: '1px solid var(--border-color)' },
  emptyPreview: { textAlign: 'center', color: 'var(--text-secondary)', maxWidth: '260px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', fontSize: '0.9rem', lineHeight: '1.4' },
  dashedCircle: { width: '60px', height: '60px', border: '2px dashed var(--border-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: 'var(--text-secondary)' },
  badgeContainer: { width: '100%', maxWidth: '300px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '2rem 1.5rem', textAlign: 'center', boxShadow: 'var(--shadow-md)', position: 'relative', overflow: 'hidden' },
  badgeTopBar: { position: 'absolute', top: 0, left: 0, right: 0, height: '6px', backgroundColor: 'var(--accent)' },
  badgeAvatar: { width: '75px', height: '75px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.75rem', fontWeight: '700', margin: '0 auto 1.25rem' },
  badgeName: { fontSize: '1.35rem', fontWeight: '700', marginBottom: '0.25rem' },
  badgeTag: { fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)', backgroundColor: 'var(--bg-surface)', padding: '0.25rem 0.6rem', borderRadius: '12px', display: 'inline-block', marginBottom: '1.5rem' },
  metricsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' },
  metricItem: { display: 'flex', flexDirection: 'column' },
  metricVal: { fontSize: '1.25rem', fontWeight: '700' },
  metricLbl: { fontSize: '0.75rem', color: 'var(--text-secondary)' }
};