import React, { useState } from 'react';
import Header from './components/Header';
import Overview from './components/Overview';
import BiasAnalysis from './components/BiasAnalysis';
import FairnessMetrics from './components/FairnessMetrics';
import Mitigation from './components/Mitigation';
import CaseReview from './components/CaseReview';

const App = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedDomain, setSelectedDomain] = useState(null);

  const renderTab = () => {
    switch (activeTab) {
      case 'Overview':
        return <Overview setActiveTab={setActiveTab} setSelectedDomain={setSelectedDomain} />;
      case 'Bias Analysis':
        return <BiasAnalysis selectedDomain={selectedDomain} />;
      case 'Fairness Metrics':
        return <FairnessMetrics />;
      case 'Mitigation':
        return <Mitigation />;
      case 'Case Review':
        return <CaseReview />;
      default:
        return <Overview setActiveTab={setActiveTab} setSelectedDomain={setSelectedDomain} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Background ambient glows */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `
          radial-gradient(ellipse 800px 600px at 10% 20%, rgba(124,92,252,0.04) 0%, transparent 70%),
          radial-gradient(ellipse 600px 400px at 90% 80%, rgba(0,229,204,0.03) 0%, transparent 70%)
        `,
      }} />

      <main style={{ position: 'relative', zIndex: 1 }}>
        {renderTab()}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '1.5rem 2rem',
        maxWidth: 1400, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          UNBIASED AI — Fairness Detection Platform · Educational Demo
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          Data is simulated for demonstration purposes · Real deployments require rigorous validation
        </div>
      </footer>
    </div>
  );
};

export default App;
