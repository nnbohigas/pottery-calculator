function CostBreakdown({ result }) {
  if (!result) {
    return (
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        textAlign: 'center',
        color: '#999'
      }}>
        <p>💡 Introdueix els detalls de la peça per veure el desglossament de costos</p>
      </div>
    );
  }

  const { breakdown, weights } = result;

  const costItems = [
    { label: 'Materials', amount: breakdown.materials, color: '#8b5cf6', icon: '🧱' },
    { label: 'Treball (sou)', amount: breakdown.labor, color: '#ec4899', icon: '⏱️' },
    { label: 'Forn/Energia', amount: breakdown.kiln, color: '#f59e0b', icon: '🔥' },
    { label: 'Embalatge', amount: breakdown.packaging, color: '#10b981', icon: '📦' },
    { label: 'Despeses generals (overhead)', amount: breakdown.overhead, color: '#6366f1', icon: '💼' }
  ];

  const maxAmount = Math.max(...costItems.map(item => item.amount));

  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{
        fontSize: '1.5rem',
        fontWeight: '600',
        marginBottom: '1.5rem',
        color: '#333'
      }}>
        📊 Desglossament de costos
      </h2>

      <div style={{ marginBottom: '1.5rem' }}>
        {costItems.map((item, index) => (
          <div key={index} style={{ marginBottom: '1rem' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.25rem'
            }}>
              <span style={{ fontSize: '14px', color: '#666' }}>
                {item.icon} {item.label}
              </span>
              <span style={{
                fontSize: '16px',
                fontWeight: '600',
                color: item.color
              }}>
                €{item.amount.toFixed(2)}
              </span>
            </div>
            <div style={{
              width: '100%',
              height: '8px',
              background: '#f0f0f0',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${(item.amount / maxAmount) * 100}%`,
                height: '100%',
                background: item.color,
                borderRadius: '4px',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{
        borderTop: '2px solid #e0e0e0',
        paddingTop: '1rem',
        marginTop: '1rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{
            fontSize: '18px',
            fontWeight: '700',
            color: '#333'
          }}>
            Cost total
          </span>
          <span style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#8b5cf6'
          }}>
            €{breakdown.totalCost.toFixed(2)}
          </span>
        </div>
      </div>

      <div style={{
        marginTop: '1.5rem',
        padding: '1rem',
        background: '#f9fafb',
        borderRadius: '6px',
        fontSize: '13px',
        color: '#666'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Pes fresc:</span>
          <span style={{ fontWeight: '600' }}>{weights.wetWeight} kg</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Pes de la peça (cuita):</span>
          <span style={{ fontWeight: '600' }}>{weights.firedWeight} kg</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Pes embalat:</span>
          <span style={{ fontWeight: '600' }}>{weights.packagedWeight} kg</span>
        </div>
      </div>
    </div>
  );
}

export default CostBreakdown;
