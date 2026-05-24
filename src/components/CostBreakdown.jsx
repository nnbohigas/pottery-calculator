function CostBreakdown({ result }) {
  if (!result) {
    return (
      <div style={{
        background: 'white', padding: '1.5rem', borderRadius: '12px',
        border: '1px solid #EDE8DF', boxShadow: '0 1px 3px rgba(43,42,40,0.06)',
        textAlign: 'center', color: '#6B6763', fontSize: '14px',
      }}>
        <p>Introdueix els detalls de la peça per veure el desglossament de costos</p>
      </div>
    );
  }

  const { breakdown, weights } = result;

  const costItems = [
    { label: 'Materials',                  amount: breakdown.materials, color: '#A5BC8E' },
    { label: 'Treball (sou)',               amount: breakdown.labor,     color: '#D4A87A' },
    { label: 'Forn / energia',             amount: breakdown.kiln,      color: '#E0BE78' },
    { label: 'Embalatge',                  amount: breakdown.packaging, color: '#92B8A8' },
    { label: 'Despeses generals (overhead)', amount: breakdown.overhead,  color: '#B0A4BC' },
  ];

  const maxAmount = Math.max(...costItems.map(i => i.amount), 0.01);

  return (
    <div style={{
      background: 'white', padding: '1.5rem', borderRadius: '12px',
      border: '1px solid #EDE8DF', boxShadow: '0 1px 3px rgba(43,42,40,0.06)',
    }}>
      <h2 style={{
        fontFamily: 'Lora, Georgia, serif', fontWeight: '400',
        fontSize: '1.2rem',
        marginBottom: '1.25rem', color: '#2B2A28', lineHeight: 1.3,
      }}>
        Desglossament de costos
      </h2>

      <div style={{ marginBottom: '1.25rem' }}>
        {costItems.map((item, i) => (
          <div key={i} style={{ marginBottom: '0.875rem' }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: '0.25rem',
            }}>
              <span style={{ fontSize: '13px', color: '#6B6763' }}>{item.label}</span>
              <span style={{ fontSize: '14px', fontWeight: '600', color: item.color }}>
                €{item.amount.toFixed(2)}
              </span>
            </div>
            <div style={{
              width: '100%', height: '6px',
              background: '#FAF8F5', borderRadius: '3px', overflow: 'hidden',
            }}>
              <div style={{
                width: `${(item.amount / maxAmount) * 100}%`,
                height: '100%', background: item.color, borderRadius: '3px',
                transition: 'width 0.3s ease',
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{
        borderTop: '1px solid #EDE8DF', paddingTop: '1rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{
          fontFamily: 'Lora, Georgia, serif', fontWeight: '400',
          fontSize: '16px', color: '#2B2A28',
        }}>
          Cost total
        </span>
        <span style={{ fontSize: '22px', fontWeight: '700', color: '#D96C2A' }}>
          €{breakdown.totalCost.toFixed(2)}
        </span>
      </div>

      <div style={{
        marginTop: '1.25rem', padding: '0.875rem 1rem',
        background: '#FAF8F5', borderRadius: '8px',
        fontSize: '13px', color: '#6B6763',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
          <span>Pes fresc</span>
          <span style={{ fontWeight: '600', color: '#2B2A28' }}>{weights.wetWeight} kg</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
          <span>Pes de la peça (cuita)</span>
          <span style={{ fontWeight: '600', color: '#2B2A28' }}>{weights.firedWeight} kg</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Pes embalat</span>
          <span style={{ fontWeight: '600', color: '#2B2A28' }}>{weights.packagedWeight} kg</span>
        </div>
      </div>
    </div>
  );
}

export default CostBreakdown;
