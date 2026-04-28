import React, { useState } from 'react';
import { mitigationTechniques } from '../data/mockData';

const categoryColors = {
  'Pre-processing': '#00e5cc',
  'In-processing': '#7c5cfc',
  'Post-processing': '#ffb830',
};

const complexityColors = {
  Low: '#00e396',
  Medium: '#ffb830',
  High: '#ff4560',
};

const MitigationCard = ({ technique, selected, onClick }) => {
  const catColor = categoryColors[technique.category];
  const compColor = complexityColors[technique.complexity];

  return (
    <div
      onClick={() => onClick(technique)}
      style={{
        background: selected ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: `1px solid ${selected ? catColor : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'all 0.25s',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = catColor; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 30px ${catColor}22`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = selected ? catColor : 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: catColor,
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.5rem' }}>{technique.icon}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{technique.name}</div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: catColor, marginTop: 2,
            }}>{technique.category.toUpperCase()}</div>
          </div>
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.6rem', padding: '0.2rem 0.5rem',
          borderRadius: 4, background: `${compColor}15`, color: compColor,
          border: `1px solid ${compColor}33`,
        }}>{technique.complexity}</span>
      </div>

      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
        {technique.description}
      </p>

      {/* Effectiveness bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)' }}>EFFECTIVENESS</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: catColor, fontWeight: 600 }}>
            {technique.effectiveness}%
          </span>
        </div>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${technique.effectiveness}%`,
            background: `linear-gradient(90deg, ${catColor}, ${catColor}88)`,
            borderRadius: 3,
          }} />
        </div>
      </div>
    </div>
  );
};

const PipelineStage = ({ stage, techniques, color }) => (
  <div style={{
    flex: 1,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '1.25rem',
    position: 'relative',
  }}>
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 3,
      background: color, borderRadius: '12px 12px 0 0',
    }} />
    <div style={{
      fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: color,
      letterSpacing: '0.1em', marginBottom: '0.75rem',
    }}>{stage.toUpperCase()}</div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {techniques.map(t => (
        <div key={t.id} style={{
          padding: '0.6rem 0.75rem', borderRadius: 6,
          background: `${color}10`, border: `1px solid ${color}25`,
          fontSize: '0.8rem', color: 'var(--text-secondary)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span>{t.icon} {t.name}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color }}>{t.effectiveness}%</span>
        </div>
      ))}
    </div>
  </div>
);

const Mitigation = () => {
  const [selected, setSelected] = useState(null);

  const handleClick = (t) => setSelected(prev => prev?.id === t.id ? null : t);

  const preProcess = mitigationTechniques.filter(t => t.category === 'Pre-processing');
  const inProcess = mitigationTechniques.filter(t => t.category === 'In-processing');
  const postProcess = mitigationTechniques.filter(t => t.category === 'Post-processing');

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '6rem 2rem 3rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
          Bias Mitigation Strategies
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Techniques are applied at three stages of the ML pipeline. Each trades off different fairness criteria.
        </p>
      </div>

      {/* Pipeline Overview */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
        padding: '1.5rem', marginBottom: '2rem',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
          ML PIPELINE — WHERE BIAS IS ADDRESSED
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'stretch' }}>
          <PipelineStage stage="Pre-processing" techniques={preProcess} color="#00e5cc" />
          {/* Arrow */}
          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>→</div>
          </div>
          <PipelineStage stage="In-processing (Training)" techniques={inProcess} color="#7c5cfc" />
          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>→</div>
          </div>
          <PipelineStage stage="Post-processing" techniques={postProcess} color="#ffb830" />
        </div>
      </div>

      {/* Technique Cards Grid */}
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '1rem' }}>
          CLICK ANY TECHNIQUE TO LEARN MORE
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {mitigationTechniques.map(t => (
            <MitigationCard
              key={t.id}
              technique={t}
              selected={selected?.id === t.id}
              onClick={handleClick}
            />
          ))}
        </div>
      </div>

      {/* Expanded detail */}
      {selected && (
        <div style={{
          marginTop: '1.5rem',
          padding: '1.5rem',
          background: `${categoryColors[selected.category]}08`,
          border: `1px solid ${categoryColors[selected.category]}33`,
          borderRadius: 'var(--radius)',
          animation: 'fadeUp 0.3s ease both',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: categoryColors[selected.category] }}>
              {selected.icon} {selected.name}
            </h3>
            <button onClick={() => setSelected(null)} style={{
              background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem',
            }}>✕</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>HOW IT WORKS</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {selected.description}
              </p>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>KEY STATS</div>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {[
                  { label: 'Category', value: selected.category },
                  { label: 'Complexity', value: selected.complexity, color: complexityColors[selected.complexity] },
                  { label: 'Effectiveness', value: `${selected.effectiveness}%`, color: categoryColors[selected.category] },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.label}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: item.color || 'var(--text-primary)' }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Warning */}
      <div style={{
        marginTop: '2rem', padding: '1.25rem',
        background: 'rgba(255,184,48,0.05)', border: '1px solid rgba(255,184,48,0.2)',
        borderRadius: 'var(--radius)',
      }}>
        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#ffb830', marginBottom: '0.5rem' }}>
          ⚡ Important: No Silver Bullet
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Every mitigation technique involves trade-offs. Improving one fairness metric can worsen another
          (the fairness impossibility theorem). Mitigation techniques also often reduce overall model accuracy.
          The right balance depends on legal requirements, ethical priorities, and the specific harms being addressed.
          Technical solutions alone are insufficient — organizational accountability, human oversight,
          and community engagement are equally essential.
        </p>
      </div>
    </div>
  );
};

export default Mitigation;
