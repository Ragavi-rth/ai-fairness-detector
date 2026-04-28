import React, { useState } from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell,
} from 'recharts';
import { DOMAINS, fairnessMetrics, getBiasLevel } from '../data/mockData';

const metricInfo = {
  demographicParity: {
    label: 'Demographic Parity',
    description: 'Measures the difference in positive outcome rates across groups. A score of 0 means equal approval rates.',
    threshold: 0.1,
    lowerBetter: true,
  },
  equalizedOdds: {
    label: 'Equalized Odds Diff',
    description: 'Both true positive and false positive rates should be equal across groups. Lower difference = fairer.',
    threshold: 0.1,
    lowerBetter: true,
  },
  calibration: {
    label: 'Calibration Score',
    description: 'How well predicted probabilities match actual outcomes across groups. Higher = better calibrated.',
    threshold: 0.8,
    lowerBetter: false,
  },
  individualFairness: {
    label: 'Individual Fairness',
    description: 'Similar individuals should receive similar decisions. Score reflects consistency.',
    threshold: 0.8,
    lowerBetter: false,
  },
  counterfactualFairness: {
    label: 'Counterfactual Fairness',
    description: 'Would the decision change if the person\'s race/gender were different? Higher = more fair.',
    threshold: 0.8,
    lowerBetter: false,
  },
};

const MetricCard = ({ metricKey, value, domain }) => {
  const info = metricInfo[metricKey];
  const isGood = info.lowerBetter ? value <= info.threshold : value >= info.threshold;
  const color = isGood ? '#00e396' : value > 0.3 && info.lowerBetter ? '#ff4560' : '#ffb830';

  return (
    <div style={{
      background: 'var(--bg-card)', border: `1px solid ${isGood ? 'rgba(0,227,150,0.15)' : 'rgba(255,69,96,0.15)'}`,
      borderRadius: 'var(--radius)', padding: '1.25rem',
      transition: 'all 0.25s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${color}22`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{info.label}</span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.65rem', padding: '0.15rem 0.5rem',
          borderRadius: 3, background: isGood ? 'rgba(0,227,150,0.1)' : 'rgba(255,69,96,0.1)',
          color: isGood ? '#00e396' : '#ff4560',
          border: `1px solid ${isGood ? 'rgba(0,227,150,0.3)' : 'rgba(255,69,96,0.3)'}`,
        }}>
          {isGood ? '✓ PASS' : '✗ FAIL'}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', marginBottom: '0.75rem' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', color }}>
          {(value * 100).toFixed(0)}
        </span>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.3rem' }}>%</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
          threshold: {(info.threshold * 100).toFixed(0)}%
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden', marginBottom: '0.75rem' }}>
        <div style={{
          height: '100%', width: `${value * 100}%`,
          background: color, borderRadius: 2,
        }} />
      </div>

      <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        {info.description}
      </p>
    </div>
  );
};

const FairnessMetrics = () => {
  const [domain, setDomain] = useState(DOMAINS[0]);
  const metrics = fairnessMetrics[domain];

  // Radar data (normalize so lower-better metrics are inverted for radar)
  const radarData = [
    { metric: 'Dem. Parity', value: Math.round((1 - metrics.demographicParity) * 100) },
    { metric: 'Equal Odds', value: Math.round((1 - metrics.equalizedOdds) * 100) },
    { metric: 'Calibration', value: Math.round(metrics.calibration * 100) },
    { metric: 'Indiv. Fair.', value: Math.round(metrics.individualFairness * 100) },
    { metric: 'Counterfact.', value: Math.round(metrics.counterfactualFairness * 100) },
  ];

  // Cross-domain comparison bar chart
  const comparisonData = DOMAINS.map(d => {
    const m = fairnessMetrics[d];
    const overallFairness = Math.round(
      ((1 - m.demographicParity) + (1 - m.equalizedOdds) + m.calibration + m.individualFairness + m.counterfactualFairness) / 5 * 100
    );
    return { domain: d.split(' ')[0], score: overallFairness };
  });

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '6rem 2rem 3rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
            Fairness Metrics
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Multiple fairness definitions, because fairness is multi-dimensional — no single metric tells the full story.
          </p>
        </div>
        <select
          value={domain}
          onChange={e => setDomain(e.target.value)}
          style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: 6,
            fontFamily: 'var(--font-display)', fontSize: '0.85rem', cursor: 'pointer',
          }}
        >
          {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Two-column: Metrics + Radar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Metric cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {Object.entries(metrics).map(([key, val]) => (
            <MetricCard key={key} metricKey={key} value={val} domain={domain} />
          ))}
        </div>

        {/* Radar chart */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
          padding: '1.5rem', display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1rem' }}>
            FAIRNESS PROFILE — {domain.toUpperCase()}
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis
                dataKey="metric"
                tick={{ fill: '#8a82b0', fontSize: 10, fontFamily: 'var(--font-mono)' }}
              />
              <Radar
                name="Fairness"
                dataKey="value"
                stroke="#7c5cfc"
                fill="#7c5cfc"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
          <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
            Higher = more fair on each axis. (Lower-better metrics are inverted for display.)
          </p>
        </div>
      </div>

      {/* Cross-domain comparison */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
          OVERALL FAIRNESS SCORE — CROSS-DOMAIN COMPARISON (HIGHER IS BETTER)
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={comparisonData} layout="vertical" barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fill: '#8a82b0', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
            <YAxis type="category" dataKey="domain" tick={{ fill: '#8a82b0', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} width={80} />
            <Tooltip
              formatter={(v) => [`${v}%`, 'Fairness Score']}
              contentStyle={{ background: '#1a1a2e', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}
            />
            <Bar dataKey="score" radius={[0, 4, 4, 0]}>
              {comparisonData.map((entry, i) => {
                const color = entry.score >= 70 ? '#00e396' : entry.score >= 55 ? '#ffb830' : '#ff4560';
                return <Cell key={i} fill={color} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Fairness definitions note */}
      <div style={{
        marginTop: '1.5rem',
        padding: '1.25rem',
        background: 'rgba(124,92,252,0.05)',
        border: '1px solid rgba(124,92,252,0.2)',
        borderRadius: 'var(--radius)',
      }}>
        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--accent-violet)', marginBottom: '0.5rem' }}>
          ℹ️ Note on Fairness Impossibility
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          It is mathematically impossible to satisfy all fairness criteria simultaneously when base rates differ across groups
          (Chouldechova, 2017; Kleinberg et al., 2016). This is known as the <em>fairness impossibility theorem</em>.
          Choosing which fairness criteria to prioritize is an ethical and legal decision that must involve affected communities,
          domain experts, and policymakers — not just data scientists.
        </p>
      </div>
    </div>
  );
};

export default FairnessMetrics;
