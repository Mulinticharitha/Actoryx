import React from 'react';
import PythonHub from './components/PythonHub';

export default function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', width: '100vw', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '1450px' }}>
        <PythonHub />
      </div>
    </div>
  );
}