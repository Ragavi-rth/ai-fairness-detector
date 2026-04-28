import React, { useState, useEffect } from 'react';

const Header = ({ activeTab, setActiveTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => { window.removeEventListener('scroll', handleScroll); clearInterval(timer); };
  }, []);

  const tabs = ['Overview', 'Bias Analysis', 'Fairness Metrics', 'Mitigation', 'Case Review'];

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(7,7,13,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(120,100,255,0.15)' : '1px solid transparent',
      transition: 'all 0.3s ease',
      padding: '0 2rem',
    }}>
      <div style={{
        maxWidth: 1400, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 72,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'linear-gradient(135deg, #7c5cfc, #00e5cc)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 800,
          }}>⚖</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              UNBIASED<span style={{ color: 'var(--accent-violet)' }}>AI</span>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              FAIRNESS DETECTION SYSTEM
            </div>
          </div>
        </div>

        {/* Nav Tabs */}
        <nav style={{ display: 'flex', gap: '0.25rem' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '0.4rem 0.9rem',
                borderRadius: 6,
                border: 'none',
                background: activeTab === tab ? 'rgba(124,92,252,0.2)' : 'transparent',
                color: activeTab === tab ? 'var(--accent-violet)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                borderBottom: activeTab === tab ? '2px solid var(--accent-violet)' : '2px solid transparent',
                letterSpacing: '0.01em',
              }}
              onMouseEnter={e => { if (activeTab !== tab) e.target.style.color = 'var(--text-primary)'; }}
              onMouseLeave={e => { if (activeTab !== tab) e.target.style.color = 'var(--text-secondary)'; }}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Clock */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
          <span style={{ color: 'var(--accent-cyan)' }}>●</span>{' '}
          LIVE &nbsp;|&nbsp; {time.toLocaleTimeString()}
        </div>
      </div>
    </header>
  );
};

export default Header;
