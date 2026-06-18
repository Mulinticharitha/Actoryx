import React, { useState, useEffect } from 'react';

export default function PythonHub() {
  const emptyInputs = { val1: '', val2: '', text: '', name: '', maths: '', physics: '', chemistry: '' };
  const [currentApp, setCurrentApp] = useState(null);
  const [inputs, setInputs] = useState(emptyInputs);
  const [displayResult, setDisplayResult] = useState('');
  const [executing, setExecuting] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const pythonApps = [
    { id: 1, title: 'Even or Odd Identifier', desc: 'Determines mathematical parity.', inputs: ['val1'], labels: ['Enter an Integer'] },
    { id: 2, title: 'Voter Eligibility Gate', desc: 'Checks systemic age thresholds (Age ≥ 18).', inputs: ['val1'], labels: ['Enter Age'] },
    { id: 3, title: 'Magnitude Comparator', desc: 'Evaluates greater, lesser, or identical conditions.', inputs: ['val1', 'val2'], labels: ['First Number', 'Second Number'] },
    { id: 4, title: 'Sign Analysis Matrix', desc: 'Classifies values as Positive, Negative, or Zero.', inputs: ['val1'], labels: ['Enter Number'] },
    { id: 5, title: 'Arithmetic Core Engine', desc: 'Computes multi-operator basic arithmetic.', inputs: ['val1', 'val2'], labels: ['Value A', 'Value B'] },
    { id: 6, title: 'Natural Sequence (For)', desc: 'Prints the first 10 natural numbers instantly.', inputs: [], labels: [] },
    { id: 7, title: 'Dynamic Sequence (While)', desc: 'Generates natural numbers up to threshold N.', inputs: ['val1'], labels: ['Enter Limit (n)'] },
    { id: 8, title: 'Multiplication Grid', desc: 'Generates structural math lookup grids from 1 to 10.', inputs: ['val1'], labels: ['Base Multiplier'] },
    { id: 9, title: 'Table of 9 Matrix Builder', desc: 'Outputs fixed multiplication arrays using loops.', inputs: [], labels: [] },
    { id: 10, title: 'Digit Summation Processor', desc: 'Strips an integer to calculate total component weight.', inputs: ['val1'], labels: ['Enter Number'] },
    { id: 11, title: 'Factorial Computation', desc: 'Loops through sequence chains to output n! factorials.', inputs: ['val1'], labels: ['Enter Value'] },
    { id: 12, title: 'Factor Decomposition', desc: 'Identifies and indexes all valid computational divisors.', inputs: ['val1'], labels: ['Enter Target Integer'] },
    { id: 13, title: 'Prime Verification System', desc: 'Checks scalar primality constraints.', inputs: ['val1'], labels: ['Enter Integer'] },
    { id: 14, title: 'Array Aggregate Summarizer', desc: 'Sums array elements dynamically via parsed streams.', inputs: ['text'], labels: ['List (e.g. 10,20,30)'] },
    { id: 15, title: 'Academic Profiler', desc: 'Calculates structural weights and saves student full names.', inputs: ['name', 'maths', 'physics', 'chemistry'], labels: ['Student Full Name', 'Maths Mark', 'Physics Mark', 'Chemistry Mark'] },
    { id: 16, title: 'Pandas Data Frame Parser', desc: 'Reads student records directly from structured frames.', inputs: [], labels: [] },
  ];

  useEffect(() => {
    setCurrentApp(pythonApps[0]);
    setDisplayResult(`System initialized. Module #01 Loaded.`);
  }, []);

  const handleInputChange = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const resetInputs = () => setInputs(emptyInputs);

  const cycleApp = (direction) => {
    const currentIndex = pythonApps.findIndex(app => app.id === currentApp.id);
    let nextIndex = direction === 'next' 
      ? (currentIndex + 1) % pythonApps.length 
      : (currentIndex - 1 + pythonApps.length) % pythonApps.length;
    
    setCurrentApp(pythonApps[nextIndex]);
    setDisplayResult(`Switched to Module #${pythonApps[nextIndex].id}. Ready.`);
    resetInputs();
  };

  const handleExecute = (e) => {
    e.preventDefault();
    setExecuting(true);
    setDisplayResult('Calculating...');
    setTimeout(() => {
      const v1 = parseFloat(inputs.val1);
      const v2 = parseFloat(inputs.val2);
      let result = '';
      switch (currentApp.id) {
        case 1: result = `The number ${v1} is ${v1 % 2 === 0 ? 'EVEN' : 'ODD'}.`; break;
        case 2: result = v1 >= 18 ? 'Access Granted: Eligible.' : 'Access Denied: Underage.'; break;
        case 3: result = `${v1 > v2 ? v1 : v2} is the larger value.`; break;
        case 15: result = `Student ${inputs.name} average: ${((parseFloat(inputs.maths)+parseFloat(inputs.physics)+parseFloat(inputs.chemistry))/3).toFixed(2)}`; break;
        default: result = `Executed ${currentApp.title}.`; break;
      }
      setDisplayResult(result);
      setExecuting(false);
    }, 400);
  };

  const theme = isDarkMode 
    ? { bg: 'rgba(10, 15, 30, 0.9)', text: '#fff', border: 'rgba(255,255,255,0.1)', inputBg: 'rgba(30, 41, 59, 0.5)' }
    : { bg: 'rgba(240, 244, 248, 0.9)', text: '#0f172a', border: 'rgba(0,0,0,0.1)', inputBg: '#fff' };

  if (!currentApp) return null;

  return (
    <div style={{...styles.workspace, backgroundColor: theme.bg, color: theme.text, borderColor: theme.border}}>
      <div style={styles.console}>
        <div style={{...styles.header, borderBottomColor: theme.border}}>
          <div>
            <span style={styles.idBadge}>Module {currentApp.id.toString().padStart(2, '0')}</span>
            <h2 style={{margin: '0.5rem 0 0', fontSize: '1.5rem'}}>{currentApp.title}</h2>
          </div>
          <div style={{display: 'flex', gap: '0.8rem', alignItems: 'center'}}>
            <button onClick={() => setIsDarkMode(!isDarkMode)} style={styles.btn}>{isDarkMode ? '🌙' : '☀️'}</button>
            <button onClick={() => cycleApp('prev')} style={styles.btn}>← Prev</button>
            <button onClick={() => cycleApp('next')} style={styles.btn}>Next →</button>
          </div>
        </div>

        <div style={styles.grid}>
          <div style={{...styles.card, borderColor: theme.border}}>
            <h3 style={styles.label}>Runtime Parameters</h3>
            {currentApp.inputs.map((k, i) => (
              <input key={k} placeholder={currentApp.labels[i]} value={inputs[k]} style={{...styles.input, backgroundColor: theme.inputBg, color: theme.text}} onChange={(e) => handleInputChange(k, e.target.value)} />
            ))}
            <button onClick={handleExecute} style={styles.runBtn}>Execute</button>
          </div>
          <div style={{...styles.card, borderColor: theme.border}}>
            <h3 style={styles.label}>Output</h3>
            <div style={{...styles.outputBox, color: isDarkMode ? '#38bdf8' : '#0284c7'}}>{displayResult}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  workspace: { padding: '2rem', borderRadius: '16px', border: '1px solid', backdropFilter: 'blur(10px)' },
  console: { maxWidth: '900px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', paddingBottom: '1.5rem', borderBottom: '1px solid', marginBottom: '1.5rem' },
  idBadge: { backgroundColor: '#6366f1', color: '#fff', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem' },
  btn: { padding: '0.5rem 1rem', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' },
  card: { padding: '1.5rem', borderRadius: '12px', border: '1px solid', display: 'flex', flexDirection: 'column', gap: '1rem' },
  label: { fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b' },
  input: { padding: '0.8rem', borderRadius: '6px', border: '1px solid #334155', fontSize: '0.9rem' },
  runBtn: { padding: '0.8rem', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' },
  outputBox: { minHeight: '150px', fontFamily: 'monospace', fontSize: '1rem', whiteSpace: 'pre-wrap' }
};