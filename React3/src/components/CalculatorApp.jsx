import React, { useState } from 'react';

export default function CalculatorApp() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  const opSymbols = {
    add: '+',
    subtract: '−',
    multiply: '×',
    divide: '÷',
    modulus: '%'
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (num1.trim() === '' || num2.trim() === '') {
      setError('Please input valid numeric values in both fields.');
      return;
    }

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setError('Invalid number format entered.');
      return;
    }

    if (operation === 'divide' && n2 === 0) {
      setError('Cannot divide by zero.');
      return;
    }
    if (operation === 'modulus' && n2 === 0) {
      setError('Modulus by zero is undefined.');
      return;
    }

    let calculation = 0;
    switch (operation) {
      case 'add': calculation = n1 + n2; break;
      case 'subtract': calculation = n1 - n2; break;
      case 'multiply': calculation = n1 * n2; break;
      case 'divide': calculation = n1 / n2; break;
      case 'modulus': calculation = n1 % n2; break;
      default: return;
    }

    const formattedResult = Number(calculation.toFixed(4));
    setResult(formattedResult);

    // Save calculation to historical audit state array
    const record = {
      id: Date.now(),
      equation: `${n1} ${opSymbols[operation]} ${n2}`,
      answer: formattedResult
    };
    setHistory(prev => [record, ...prev].slice(0, 5));
  };

  const handleClear = () => {
    setNum1('');
    setNum2('');
    setOperation('add');
    setResult(null);
    setError('');
  };

  return (
    <div style={styles.cardContainer}>
      <div style={styles.formSection}>
        <div style={styles.bannerHeader}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff' }}>Workshop 3 — System Calculator</h2>
          <p style={{ color: '#8a99ad', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Input validation, edge cases & conditional rendering
          </p>
        </div>

        {/* Dynamic Operator Grid */}
        <div style={styles.operatorMatrix}>
          {Object.keys(opSymbols).map((op) => (
            <button
              key={op}
              type="button"
              onClick={() => setOperation(op)}
              style={{
                ...styles.opTab,
                ...(operation === op ? styles.opTabActive : {})
              }}
            >
              <span style={{ fontSize: '1.3rem', fontWeight: '700' }}>{opSymbols[op]}</span>
              <span style={styles.opLabel}>{op}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleCalculate} style={styles.formBody}>
          <div style={styles.inputRowGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>First Number</label>
              <input
                type="number"
                step="any"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
                placeholder="e.g. 15"
                style={styles.input}
              />
            </div>

            <div style={styles.operatorDivider}>
              {opSymbols[operation]}
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Second Number</label>
              <input
                type="number"
                step="any"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
                placeholder="e.g. 7"
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.btnRow}>
            <button type="submit" style={styles.primaryBtn}>Calculate</button>
            <button type="button" onClick={handleClear} style={styles.secondaryBtn}>Clear</button>
          </div>
        </form>

        {/* Error State View */}
        {error && (
          <div style={styles.errorAlert}>
            <span style={{ fontWeight: '700' }}>⚠️ System Fault:</span> {error}
          </div>
        )}

        {/* Output Panel View */}
        {result !== null && (
          <div style={styles.resultBox}>
            <div style={styles.resultEquation}>{num1} {opSymbols[operation]} {num2} =</div>
            <div style={styles.resultValue}>{result}</div>
          </div>
        )}
      </div>

      {/* Audit History Sidebar Panel */}
      <div style={styles.previewSection}>
        <div style={{ width: '100%' }}>
          <h4 style={styles.historyTitle}>Session Audit Logs</h4>
          {history.length === 0 ? (
            <div style={styles.emptyPreview}>
              <div style={styles.dashedCircle}>📊</div>
              <p style={{ color: '#8a99ad', fontSize: '0.85rem' }}>No dynamic computational runtime sequences compiled yet.</p>
            </div>
          ) : (
            <div style={styles.historyList}>
              {history.map(item => (
                <div key={item.id} style={styles.historyItem}>
                  <span style={styles.historyEq}>{item.equation}</span>
                  <span style={styles.historyAns}>= {item.answer}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  cardContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)' },
  formSection: { padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  bannerHeader: { borderBottom: '1px solid #334155', paddingBottom: '1rem' },
  operatorMatrix: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.5rem' },
  opTab: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0.75rem 0.25rem', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#94a3b8', cursor: 'pointer', textTransform: 'capitalize', transition: 'all 0.2s' },
  opTabActive: { backgroundColor: '#6366f1', color: '#fff', borderColor: '#818cf8', boxShadow: '0 0 15px rgba(99, 102, 241, 0.35)' },
  opLabel: { fontSize: '0.65rem', fontWeight: '600', letterSpacing: '0.02em', marginTop: '0.2rem' },
  formBody: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  inputRowGrid: { display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 },
  operatorDivider: { fontSize: '1.5rem', fontWeight: '700', color: '#6366f1', paddingTop: '1.25rem' },
  label: { fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.05em', color: '#94a3b8' },
  input: { padding: '0.85rem 1rem', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff', fontSize: '1.1rem', outline: 'none', width: '100%' },
  btnRow: { display: 'flex', gap: '1rem' },
  primaryBtn: { flex: 2, padding: '0.9rem', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' },
  secondaryBtn: { flex: 1, padding: '0.9rem', backgroundColor: '#334155', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' },
  errorAlert: { padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', borderRadius: '8px', color: '#f87171', fontSize: '0.9rem' },
  resultBox: { padding: '1.25rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', border: '1px solid #6366f1', borderRadius: '8px', textAlign: 'center' },
  resultEquation: { fontSize: '0.9rem', color: '#94a3b8', marginBottom: '0.25rem' },
  resultValue: { fontSize: '2.25rem', fontWeight: '800', color: '#38bdf8' },
  previewSection: { backgroundColor: '#0f172a', padding: '2.5rem', display: 'flex', borderLeft: '1px solid #334155' },
  historyTitle: { fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.05em', color: '#94a3b8', marginBottom: '1rem', borderBottom: '1px solid #334155', paddingBottom: '0.5rem' },
  emptyPreview: { textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '3rem' },
  dashedCircle: { width: '50px', height: '50px', border: '2px dashed #334155', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' },
  historyList: { display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  historyItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 1rem', backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #334155' },
  historyEq: { fontSize: '0.95rem', color: '#94a3b8' },
  historyAns: { fontSize: '1rem', fontWeight: '700', color: '#38bdf8' }
};