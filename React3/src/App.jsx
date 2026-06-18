import React from 'react';
import CalculatorApp from './components/CalculatorApp';

export default function App() {
  return (
    <div style={{ padding: '2rem', minHeight: '100vh', backgroundColor: '#0f172a', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '850px' }}>
        <CalculatorApp />
      </div>
    </div>
  );
}