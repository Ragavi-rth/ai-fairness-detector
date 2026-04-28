import React, { useState, useEffect } from 'react';
import { DOMAINS, getOverallBiasScore, getBiasLevel, fairnessMetrics } from '../data/mockData';

const StatCard = ({ label, value, unit, color, delay }) => (
  <div style={{
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '1.5rem',
    animation: `fadeUp 0.6s ease ${delay}s both`,
    position: 'relative',
    overflow: 'hidden',
  }}>
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 3,
      background: color,
    }} />
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
      {label}
    </div>
    <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: color }}>
      {value}<span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginLeft: 4 }}>{unit}</span>
    </div>
  </div>
);

const DomainCard = ({ domain, onClick, active }) => {
  const score = getOverallBiasScore(domain);
  const level = getBiasLevel(score);
  const metrics = fairnessMetrics[domain];

  return (
    <div
      onClick={() => onClick(domain)}
      style={{
        background: active ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: `1px solid ${active ? 'var(--accent-violet)' : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'all 0.25s',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-bright)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = active ? 'var(--accent-violet)' : 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>{domain}</h3>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 600,
          padding: '0.2rem 0.6rem', borderRadius: 4,
          background: `${level.color}22`, color: level.color,
          border: `1px solid ${level.color}44`,
        }}>{level.label} BIAS</span>
      </div>

      {/* Bias score bar */}
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>BIAS INDEX</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: level.color, fontWeight: 600 }}>
            {(score * 100).toFixed(0)}%
          </span>
        </div>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${score * 100}%`,
            background: `linear-gradient(90deg, ${level.color}, ${level.color}88)`,
            borderRadius: 3, transition: 'width 1s ease',
          }} />
        </div>
      </div>

      {/* Mini metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
        {Object.entries(metrics).slice(0, 4).map(([key, val]) => (
          <div key={key} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>{key.replace(/([A-Z])/g, ' $1').toUpperCase().slice(0, 14)}</span>
            <div style={{ color: 'var(--text-secondary)', marginTop: 2 }}>{(val * 100).toFixed(0)}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Overview = ({ setActiveTab, setSelectedDomain }) => {
  const [activeDomain, setActiveDomain] = useState(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(c => c + Math.floor(Math.random() * 3 + 1));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const handleDomainClick = (domain) => {
    setActiveDomain(domain);
    setSelectedDomain(domain);
    setTimeout(() => setActiveTab('Bias Analysis'), 400);
  };

  const avgBias = DOMAINS.reduce((sum, d) => sum + getOverallBiasScore(d), 0) / DOMAINS.length;

  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* Hero */}
      <div style={{
        maxWidth: 1400, margin: '0 auto', padding: '3rem 2rem 2rem',
        position: 'relative',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute', top: 0, right: 0, width: 600, height: 600,
          background: 'radial-gradient(circle at center, rgba(124,92,252,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ animation: 'fadeUp 0.5s ease both' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-cyan)',
            letterSpacing: '0.15em', marginBottom: '1.25rem',
            padding: '0.3rem 0.8rem', border: '1px solid rgba(0,229,204,0.25)', borderRadius: 4,
          }}>
            <span style={{ animation: 'blink 1.2s infinite' }}>●</span>
            SYSTEM ACTIVE — MONITORING {DOMAINS.length} DECISION DOMAINS
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '1.25rem',
            color: 'var(--text-primary)',
          }}>
            Ensuring Fairness in<br />
            <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent-violet)' }}>
              Automated Decisions
            </span>
          </h1>

          <p style={{
            fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: 'var(--text-secondary)',
            maxWidth: 600, lineHeight: 1.7, marginBottom: '2.5rem',
          }}>
            Computer programs now make life-changing decisions about who gets a job, a bank loan, or
            medical care. This platform detects when AI systems learn from flawed historical data —
            and helps prevent them from repeating discriminatory mistakes.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('Bias Analysis')}
              style={{
                padding: '0.8rem 1.8rem', borderRadius: 8,
                background: 'linear-gradient(135deg, var(--accent-violet), #5a3fc0)',
                border: 'none', color: '#fff', fontFamily: 'var(--font-display)',
                fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(124,92,252,0.35)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.target.style.transform = 'translateY(0)'}
            >
              Analyze Bias →
            </button>
            <button
              onClick={() => setActiveTab('Mitigation')}
              style={{
                padding: '0.8rem 1.8rem', borderRadius: 8,
                background: 'transparent',
                border: '1px solid var(--border-bright)', color: 'var(--text-primary)',
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.background = 'rgba(124,92,252,0.1)'; }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; }}
            >
              View Mitigation Strategies
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem',
          margin: '3rem 0 2rem',
        }}>
          <StatCard label="AVG BIAS INDEX" value={(avgBias * 100).toFixed(0)} unit="%" color="var(--accent-amber)" delay={0.1} />
          <StatCard label="DECISIONS ANALYZED" value={(8420 + counter).toLocaleString()} unit="" color="var(--accent-violet)" delay={0.2} />
          <StatCard label="BIAS FLAGS RAISED" value="1,247" unit="" color="var(--accent-red)" delay={0.3} />
          <StatCard label="DOMAINS MONITORED" value={DOMAINS.length} unit="" color="var(--accent-cyan)" delay={0.4} />
        </div>

        {/* Domain cards */}
        <div style={{ marginBottom: '1rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem',
            color: 'var(--text-secondary)', letterSpacing: '0.1em', marginBottom: '1rem',
            fontFamily: 'var(--font-mono)', textTransform: 'uppercase', fontSize: '0.75rem',
          }}>
            CLICK A DOMAIN TO EXPLORE BIAS PATTERNS
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {DOMAINS.map(domain => (
              <DomainCard
                key={domain}
                domain={domain}
                onClick={handleDomainClick}
                active={activeDomain === domain}
              />
            ))}
          </div>
        </div>

        {/* Info callout */}
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'rgba(255,69,96,0.05)',
          border: '1px solid rgba(255,69,96,0.2)',
          borderRadius: 'var(--radius)',
          display: 'flex', gap: '1rem', alignItems: 'flex-start',
          animation: 'fadeUp 0.6s ease 0.5s both',
        }}>
          <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem', color: '#ff7a95' }}>
              Why This Matters
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7 }}>
              Biased AI systems can perpetuate and amplify historical discrimination at massive scale.
              A hiring algorithm that learns from decades of male-dominated hiring data will systematically
              disadvantage women. A loan model trained on redlined neighborhoods will continue that
              discrimination automatically. This platform provides tools to detect, quantify, and
              mitigate these harmful patterns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
