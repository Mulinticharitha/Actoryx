import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import TeamGrid from './components/TeamGrid';

const INITIAL_TEAM_MEMBERS = [
  { id: 1, name: 'Upada', role: 'React Intern', email: 'upada@actoryx.com', currentProject: 'Refactoring Enterprise Core UI components.', skills: ['React', 'JavaScript', 'TailwindCSS'] },
  { id: 2, name: 'Sindhu', role: 'UI Intern', email: 'sindhu@actoryx.com', currentProject: 'Designing slick user experience layout structures.', skills: ['Figma', 'UI/UX Design', 'CSS Grid'] },
  { id: 3, name: 'Navya', role: 'Fullstack Intern', email: 'navya@actoryx.com', currentProject: 'Optimizing application server querying benchmarks.', skills: ['Node.js', 'Express', 'PostgreSQL'] }
];

export default function App() {
  const [teamMembers, setTeamMembers] = useState(INITIAL_TEAM_MEMBERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeModalMember, setActiveModalMember] = useState(null);
  
  // New States for the Interactive Form feature
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('React Intern');
  const [newSkills, setNewSkills] = useState('');
  const [newProject, setNewProject] = useState('');

  // Handle Form Submission
  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newName.trim()) return alert('Please enter a name!');

    const newMember = {
      id: Date.now(), // Generates a unique ID
      name: newName,
      role: newRole,
      email: `${newName.toLowerCase().replace(/\s+/g, '')}@actoryx.com`,
      currentProject: newProject || 'Assigned to onboarding modules.',
      skills: newSkills ? newSkills.split(',').map(s => s.trim()) : ['React']
    };

    setTeamMembers([newMember, ...teamMembers]);
    
    // Reset Form Input states
    setNewName('');
    setNewSkills('');
    setNewProject('');
    setShowForm(false);
  };

  const metrics = useMemo(() => {
    const depts = new Set(teamMembers.map(m => m.role.replace(' Intern', '')));
    return { total: teamMembers.length, active: teamMembers.length, departments: depts.size };
  }, [teamMembers]);

  const filteredMembers = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return teamMembers;
    return teamMembers.filter(m => 
      m.name.toLowerCase().includes(query) || 
      m.role.toLowerCase().includes(query) || 
      m.skills.some(s => s.toLowerCase().includes(query))
    );
  }, [searchTerm, teamMembers]);

  return (
    <div className="app-container">
      <Header userName="Charitha" />
      
      {/* Dynamic Feature Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button 
          onClick={() => setShowForm(!showForm)} 
          style={{
            backgroundColor: showForm ? '#ef4444' : 'var(--accent)',
            color: '#0f172a',
            border: 'none',
            padding: '0.75rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          {showForm ? '✕ Close Form' : '＋ Add New Member'}
        </button>
      </div>

      {/* Slide Down Input Form Layout Panel */}
      {showForm && (
        <form onSubmit={handleAddMember} style={styles.formContainer}>
          <h3 style={{ marginBottom: '1rem' }}>Enter New Intern Credentials</h3>
          <div style={styles.formGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Name</label>
              <input 
                type="text" 
                value={newName} 
                onChange={(e) => setNewName(e.target.value)} 
                placeholder="e.g. Rahul Sharma"
                style={styles.input} 
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Role Track</label>
              <select 
                value={newRole} 
                onChange={(e) => setNewRole(e.target.value)} 
                style={styles.input}
              >
                <option value="React Intern">React Intern</option>
                <option value="UI Intern">UI Intern</option>
                <option value="Fullstack Intern">Fullstack Intern</option>
                <option value="QA Intern">QA Intern</option>
              </select>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Core Skills (comma separated)</label>
              <input 
                type="text" 
                value={newSkills} 
                onChange={(e) => setNewSkills(e.target.value)} 
                placeholder="HTML, CSS, Python"
                style={styles.input} 
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Current Assignment/Project</label>
              <input 
                type="text" 
                value={newProject} 
                onChange={(e) => setNewProject(e.target.value)} 
                placeholder="What are they working on?"
                style={styles.input} 
              />
            </div>
          </div>
          <button type="submit" style={styles.submitBtn}>Save to Directory</button>
        </form>
      )}

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} metrics={metrics} />
      <TeamGrid members={filteredMembers} activeModalMember={activeModalMember} setActiveModalMember={setActiveModalMember} />
    </div>
  );
}

const styles = {
  formContainer: {
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-lg)',
    padding: '2rem',
    boxShadow: 'var(--shadow-lg)',
    animation: 'fadeIn 0.3s ease'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.25rem',
    marginBottom: '1.5rem'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  label: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    fontWeight: '500'
  },
  input: {
    padding: '0.75rem',
    backgroundColor: 'var(--bg-primary)',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    color: 'var(--text-primary)',
    outline: 'none'
  },
  submitBtn: {
    backgroundColor: '#10b981',
    color: '#fff',
    border: 'none',
    padding: '0.75rem 2rem',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer'
  }
};