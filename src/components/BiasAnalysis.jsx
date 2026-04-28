import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, ReferenceLine,
} from 'recharts';
import { DOMAINS, DEMOGRAPHIC_GROUPS, approvalRates, biasOverTime, featureImportance, getBiasLevel } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1a1a2e', border: '1px solid var(--border)', borderRadius: 8, padding: '0.75rem 1rem',
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
          {p.name}: <strong>{typeof p.value === 'number' ? (p.value > 1 ? `${p.value}%` : (p.value * 100).toFixed(0) + '%') : p.value}</strong>
        </div>
      ))}
    </div>
  );
};

const SectionHeader = ({ title, subtitle }) => (
  <div style={{ marginBottom: '1.5rem' }}>
    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
      {title}
    </h2>
    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{subtitle}</p>
  </div>
);

const BiasAnalysis = ({ selectedDomain }) => {
  const [domain, setDomain] = useState(selectedDomain || DOMAINS[0]);
  const [group, setGroup] = useState(DEMOGRAPHIC_GROUPS[0]);

  const getGroupKeys = () => {
    switch (group) {
      case 'Gender': return ['Male', 'Female', 'NonBinary'];
      case 'Race/Ethnicity': return ['White', 'Black', 'Hispanic', 'Asian'];
      case 'Age': return ['18-30', '31-45', '46-60', '60+'];
      case 'Disability Status': return ['No Disability', 'With Disability'];
      default: return [];
    }
  };

  const groupKeys = getGroupKeys();
  const rates = approvalRates[domain];
  const barData = groupKeys.map(k => ({ name: k, rate: rates[k] || 0 }));

  // Disparity: max - min
  const disparity = Math.max(...barData.map(d => d.rate)) - Math.min(...barData.map(d => d.rate));
  const biasLevel = getBiasLevel(disparity / 100);

  // Feature importance for domain
  const features = featureImportance[domain];

  const COLORS = ['#7c5cfc', '#00e5cc', '#ffb830', '#ff4560', '#00e396'];

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '6rem 2rem 3rem' }}>
      {/* Controls */}
      <div style={{
        display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <SectionHeader
          title="Bias Analysis Dashboard"
          subtitle="Explore approval rate disparities across demographic groups and decision domains."
        />
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Domain selector */}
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
          {/* Group selector */}
          <select
            value={group}
            onChange={e => setGroup(e.target.value)}
            style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: 6,
              fontFamily: 'var(--font-display)', fontSize: '0.85rem', cursor: 'pointer',
            }}
          >
            {DEMOGRAPHIC_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
      </div>

      {/* Disparity Alert */}
      {disparity > 15 && (
        <div style={{
          padding: '1rem 1.5rem', borderRadius: 8, marginBottom: '2rem',
          background: `${biasLevel.color}12`, border: `1px solid ${biasLevel.color}44`,
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          animation: 'fadeUp 0.4s ease both',
        }}>
          <span style={{ fontSize: '1.2rem' }}>⚠️</span>
          <div>
            <strong style={{ color: biasLevel.color }}>{biasLevel.label} Bias Detected</strong>
            <span style={{ color: 'var(--text-secondary)', marginLeft: '0.75rem', fontSize: '0.875rem' }}>
              {disparity.toFixed(0)}% approval rate gap detected across {group} groups in <em>{domain}</em>.
              This exceeds the 80% rule threshold and warrants immediate review.
            </span>
          </div>
        </div>
      )}

      {/* Two column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Approval Rate Bar Chart */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem',
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1rem' }}>
            APPROVAL RATES BY {group.toUpperCase()}
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="name" tick={{ fill: '#8a82b0', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#8a82b0', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={80} stroke="#00e5cc" strokeDasharray="4 4" label={{ value: '80% Rule', fill: '#00e5cc', fontSize: 10, fontFamily: 'var(--font-mono)' }} />
              <Bar dataKey="rate" name="Approval Rate" radius={[4, 4, 0, 0]}>
                {barData.map((entry, i) => (
                  <rect key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: '0.5rem' }}>
            The cyan dashed line represents the 80% Rule (Adverse Impact Ratio). Rates below this suggest discriminatory impact.
          </p>
        </div>

        {/* Trend over time */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem',
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1rem' }}>
            BIAS INDEX TREND (6 MONTHS)
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={biasOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#8a82b0', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 0.8]} tick={{ fill: '#8a82b0', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v * 100).toFixed(0)}%`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-secondary)' }} />
              {DOMAINS.map((d, i) => (
                <Line key={d} type="monotone" dataKey={d} stroke={COLORS[i]} strokeWidth={2}
                  dot={{ r: 3, fill: COLORS[i] }}
                  activeDot={{ r: 5 }}
                  strokeOpacity={domain === d ? 1 : 0.3}
                  strokeWidth={domain === d ? 3 : 1.5}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: '0.5rem' }}>
            Lower is better. Highlighted line = current domain. All domains show gradual improvement.
          </p>
        </div>
      </div>

      {/* Feature Importance */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
          BIAS-DRIVING FEATURES — {domain.toUpperCase()} MODEL
        </div>
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {features.map((f, i) => {
            const riskColor = f.biasRisk === 'High' ? '#ff4560' : f.biasRisk === 'Medium' ? '#ffb830' : '#00e396';
            return (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '220px 1fr 80px', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.6rem', padding: '0.15rem 0.5rem',
                    borderRadius: 3, background: `${riskColor}22`, color: riskColor,
                    border: `1px solid ${riskColor}44`,
                  }}>{f.biasRisk}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{f.feature}</span>
                </div>
                <div style={{ height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${f.importance * 100}%`,
                    background: `linear-gradient(90deg, ${COLORS[i % COLORS.length]}, ${COLORS[i % COLORS.length]}66)`,
                    borderRadius: 4, transition: 'width 0.8s ease',
                  }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'right' }}>
                  {(f.importance * 100).toFixed(0)}%
                </span>
              </div>
            );
          })}
        </div>
        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: '1rem' }}>
          Features marked HIGH are proxy variables that correlate with protected attributes (race, gender, etc.) and can introduce bias even without explicitly using those attributes.
        </p>
      </div>
    </div>
  );
};

export default BiasAnalysis;
