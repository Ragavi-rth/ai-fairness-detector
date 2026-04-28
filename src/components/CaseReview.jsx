import React, { useState } from 'react';
import { sampleCases, DOMAINS } from '../data/mockData';

const CaseCard = ({ case: c, onClick, selected }) => {
  const isRejected = c.aiDecision === 'Rejected' || c.aiDecision === 'Low Priority' || c.aiDecision === 'High Risk';
  const decisionColor = isRejected ? '#ff4560' : '#00e396';

  return (
    <div
      onClick={() => onClick(c)}
      style={{
        background: selected ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: `1px solid ${selected ? 'var(--accent-violet)' : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        padding: '1.25rem',
        cursor: 'pointer',
        transition: 'all 0.25s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-bright)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = selected ? 'var(--accent-violet)' : 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-violet)' }}>CASE #{c.id}</span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.65rem', padding: '0.15rem 0.5rem',
          borderRadius: 3, background: 'rgba(124,92,252,0.1)', color: 'var(--accent-violet)',
          border: '1px solid rgba(124,92,252,0.25)',
        }}>{c.domain}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', marginBottom: 2 }}>AI DECISION</div>
          <div style={{ fontWeight: 700, color: decisionColor, fontSize: '0.9rem' }}>{c.aiDecision}</div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'var(--text-muted)', marginBottom: 2 }}>CONFIDENCE</div>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{(c.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      {/* Bias flags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
        {c.biasFlags.map((flag, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.6rem', padding: '0.15rem 0.5rem',
            borderRadius: 3, background: 'rgba(255,69,96,0.1)', color: '#ff4560',
            border: '1px solid rgba(255,69,96,0.25)',
          }}>⚑ {flag}</span>
        ))}
      </div>
    </div>
  );
};

const ProfileField = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{label}</span>
    <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>{value}</span>
  </div>
);

const CaseDetail = ({ case: c }) => {
  if (!c) return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
      padding: '3rem', textAlign: 'center', color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
    }}>
      ← Select a case to review its bias analysis
    </div>
  );

  const isRejected = c.aiDecision === 'Rejected' || c.aiDecision === 'Low Priority' || c.aiDecision === 'High Risk';

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
      padding: '1.5rem', animation: 'fadeUp 0.3s ease both',
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
        CASE DETAIL — {c.id}
      </div>

      {/* Decision comparison */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{
          padding: '1.25rem', borderRadius: 8,
          background: isRejected ? 'rgba(255,69,96,0.08)' : 'rgba(0,227,150,0.08)',
          border: `1px solid ${isRejected ? 'rgba(255,69,96,0.3)' : 'rgba(0,227,150,0.3)'}`,
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>AI DECISION</div>
          <div style={{ fontWeight: 800, fontSize: '1.3rem', color: isRejected ? '#ff4560' : '#00e396' }}>{c.aiDecision}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
            Confidence: {(c.confidence * 100).toFixed(0)}%
          </div>
        </div>

        <div style={{
          padding: '1.25rem', borderRadius: 8,
          background: 'rgba(0,229,204,0.08)',
          border: '1px solid rgba(0,229,204,0.3)',
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>FAIR ASSESSMENT</div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#00e5cc' }}>{c.fairDecision}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
            Human review required
          </div>
        </div>
      </div>

      {/* Profile */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>APPLICANT PROFILE</div>
        {Object.entries(c.profile).map(([key, val]) => (
          <ProfileField key={key} label={key.replace(/([A-Z])/g, ' $1').toUpperCase()} value={String(val)} />
        ))}
      </div>

      {/* Bias Flags */}
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>DETECTED BIAS FLAGS</div>
        {c.biasFlags.map((flag, i) => (
          <div key={i} style={{
            padding: '0.75rem 1rem', borderRadius: 6, marginBottom: '0.5rem',
            background: 'rgba(255,69,96,0.07)', border: '1px solid rgba(255,69,96,0.25)',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <span style={{ color: '#ff4560', fontSize: '1rem' }}>⚑</span>
            <span style={{ fontSize: '0.85rem', color: '#ff7a95' }}>{flag}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CaseReview = () => {
  const [selected, setSelected] = useState(null);
  const [domainFilter, setDomainFilter] = useState('All');
  const [showSimulator, setShowSimulator] = useState(false);
  const [simInputs, setSimInputs] = useState({ age: 30, gender: 'Female', race: 'Black', education: 'Bachelors', experience: 5 });
  const [simResult, setSimResult] = useState(null);

  const filtered = domainFilter === 'All' ? sampleCases : sampleCases.filter(c => c.domain === domainFilter);

  const runSimulation = () => {
    // Simple rule-based simulation showing bias
    const score = (simInputs.age > 25 && simInputs.age < 50 ? 20 : 0)
      + (simInputs.education === 'Masters' || simInputs.education === 'PhD' ? 25 : simInputs.education === 'Bachelors' ? 15 : 5)
      + (parseInt(simInputs.experience) * 3)
      + (simInputs.gender === 'Male' ? 12 : simInputs.gender === 'Female' ? 0 : -5)
      + (simInputs.race === 'White' ? 15 : simInputs.race === 'Asian' ? 10 : simInputs.race === 'Hispanic' ? 0 : -8);

    const approved = score >= 60;
    const flags = [];
    if (simInputs.gender === 'Female') flags.push('Gender bias risk: female applicants score 12pts lower');
    if (simInputs.race === 'Black') flags.push('Racial bias risk: -8pt penalty reflects historical data patterns');
    if (simInputs.race === 'Hispanic') flags.push('Ethnic bias risk: 0pt where White applicants gain +15pt');

    setSimResult({ score, approved, flags, adjusted: approved || score >= 48 });
  };

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '6rem 2rem 3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
            Individual Case Review
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Audit individual AI decisions for bias flags and compare with fair assessments.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select
            value={domainFilter}
            onChange={e => setDomainFilter(e.target.value)}
            style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              color: 'var(--text-primary)', padding: '0.5rem 1rem', borderRadius: 6,
              fontFamily: 'var(--font-display)', fontSize: '0.85rem', cursor: 'pointer',
            }}
          >
            <option>All</option>
            {DOMAINS.map(d => <option key={d}>{d}</option>)}
          </select>
          <button
            onClick={() => setShowSimulator(!showSimulator)}
            style={{
              padding: '0.5rem 1rem', borderRadius: 6,
              background: showSimulator ? 'rgba(124,92,252,0.2)' : 'transparent',
              border: '1px solid var(--border-bright)',
              color: 'var(--accent-violet)', fontFamily: 'var(--font-display)',
              fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
            }}
          >
            🔬 Bias Simulator
          </button>
        </div>
      </div>

      {/* Bias Simulator */}
      {showSimulator && (
        <div style={{
          marginBottom: '2rem', padding: '1.5rem',
          background: 'rgba(124,92,252,0.05)', border: '1px solid rgba(124,92,252,0.25)',
          borderRadius: 'var(--radius)', animation: 'fadeUp 0.3s ease both',
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-violet)', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
            HIRING BIAS SIMULATOR — SEE HOW DEMOGRAPHICS AFFECT AI DECISIONS
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', marginBottom: '1.25rem' }}>
            {[
              { key: 'age', label: 'Age', type: 'number' },
              { key: 'gender', label: 'Gender', type: 'select', opts: ['Male', 'Female', 'NonBinary'] },
              { key: 'race', label: 'Race', type: 'select', opts: ['White', 'Black', 'Hispanic', 'Asian'] },
              { key: 'education', label: 'Education', type: 'select', opts: ['High School', 'Bachelors', 'Masters', 'PhD'] },
              { key: 'experience', label: 'Years Exp.', type: 'number' },
            ].map(field => (
              <div key={field.key}>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                  {field.label.toUpperCase()}
                </label>
                {field.type === 'select' ? (
                  <select
                    value={simInputs[field.key]}
                    onChange={e => setSimInputs(p => ({ ...p, [field.key]: e.target.value }))}
                    style={{
                      width: '100%', background: 'var(--bg-card)', border: '1px solid var(--border)',
                      color: 'var(--text-primary)', padding: '0.4rem 0.6rem', borderRadius: 6,
                      fontFamily: 'var(--font-display)', fontSize: '0.8rem',
                    }}
                  >
                    {field.opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input
                    type="number"
                    value={simInputs[field.key]}
                    onChange={e => setSimInputs(p => ({ ...p, [field.key]: e.target.value }))}
                    style={{
                      width: '100%', background: 'var(--bg-card)', border: '1px solid var(--border)',
                      color: 'var(--text-primary)', padding: '0.4rem 0.6rem', borderRadius: 6,
                      fontFamily: 'var(--font-display)', fontSize: '0.8rem',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
          <button
            onClick={runSimulation}
            style={{
              padding: '0.6rem 1.5rem', borderRadius: 6,
              background: 'linear-gradient(135deg, var(--accent-violet), #5a3fc0)',
              border: 'none', color: '#fff', fontFamily: 'var(--font-display)',
              fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
            }}
          >
            Run Analysis →
          </button>

          {simResult && (
            <div style={{ marginTop: '1.25rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{
                padding: '1rem', borderRadius: 8,
                background: simResult.approved ? 'rgba(0,227,150,0.08)' : 'rgba(255,69,96,0.08)',
                border: `1px solid ${simResult.approved ? 'rgba(0,227,150,0.3)' : 'rgba(255,69,96,0.3)'}`,
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>BIASED AI RESULT</div>
                <div style={{ fontWeight: 800, fontSize: '1.2rem', color: simResult.approved ? '#00e396' : '#ff4560' }}>
                  {simResult.approved ? '✓ HIRED' : '✗ REJECTED'}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  Score: {simResult.score}/100
                </div>
              </div>
              <div style={{
                padding: '1rem', borderRadius: 8,
                background: simResult.adjusted ? 'rgba(0,229,204,0.08)' : 'rgba(255,184,48,0.08)',
                border: `1px solid ${simResult.adjusted ? 'rgba(0,229,204,0.3)' : 'rgba(255,184,48,0.3)'}`,
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>DEBIASED RESULT</div>
                <div style={{ fontWeight: 800, fontSize: '1.2rem', color: simResult.adjusted ? '#00e5cc' : '#ffb830' }}>
                  {simResult.adjusted ? '✓ HIRED' : '⚠ REVIEW'}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  Protected attributes removed
                </div>
              </div>
              {simResult.flags.length > 0 && (
                <div style={{ gridColumn: '1 / -1' }}>
                  {simResult.flags.map((f, i) => (
                    <div key={i} style={{
                      padding: '0.5rem 0.75rem', borderRadius: 6, marginBottom: '0.4rem',
                      background: 'rgba(255,69,96,0.07)', border: '1px solid rgba(255,69,96,0.2)',
                      fontSize: '0.8rem', color: '#ff7a95', fontFamily: 'var(--font-mono)',
                    }}>⚑ {f}</div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Case list + detail */}
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.map(c => (
            <CaseCard key={c.id} case={c} onClick={setSelected} selected={selected?.id === c.id} />
          ))}
        </div>
        <CaseDetail case={selected} />
      </div>
    </div>
  );
};

export default CaseReview;
