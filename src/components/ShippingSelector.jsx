import { useState } from 'react';

function ShippingSelector({ result }) {
  const [selectedZone, setSelectedZone] = useState('spain');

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
        <p>💡 Introdueix els detalls per veure les opcions d'enviament</p>
      </div>
    );
  }

  const { shipping, weights, prices } = result;
  const basePrice = prices.fairPrice;

  const zones = [
    { key: 'spain',         label: 'Local',         icon: '📍', cost: shipping.spain,         delivery: 'Barcelona / Catalunya' },
    { key: 'eu',            label: 'Nacional',      icon: '🇪🇸', cost: shipping.eu,            delivery: 'Resta d\'Espanya' },
    { key: 'international', label: 'Internacional', icon: '🌍', cost: shipping.international, delivery: 'Fora d\'Espanya' },
  ];

  const selected = zones.find(z => z.key === selectedZone);
  const finalPrice = basePrice + selected.cost;

  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem', color: '#333' }}>
        📦 Enviament
      </h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '1.25rem' }}>
        Pes embalat: <strong>{weights.packagedWeight} kg</strong>
      </p>

      {/* Tab bar */}
      <div style={{
        display: 'flex',
        borderRadius: '8px',
        overflow: 'hidden',
        border: '1px solid #e5e7eb',
        marginBottom: '1.25rem',
      }}>
        {zones.map((zone, i) => {
          const isSelected = selectedZone === zone.key;
          return (
            <button
              key={zone.key}
              onClick={() => setSelectedZone(zone.key)}
              style={{
                flex: 1,
                padding: '0.625rem 0.5rem',
                border: 'none',
                borderLeft: i > 0 ? '1px solid #e5e7eb' : 'none',
                background: isSelected ? '#8b5cf6' : 'white',
                color: isSelected ? 'white' : '#4b5563',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: isSelected ? '600' : '400',
                transition: 'background 0.15s, color 0.15s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
              }}
            >
              <span style={{ fontSize: '16px' }}>{zone.icon}</span>
              <span>{zone.label}</span>
            </button>
          );
        })}
      </div>

      {/* Selected zone detail */}
      <div style={{
        padding: '1rem',
        background: '#faf5ff',
        borderRadius: '8px',
        border: '1px solid #e9d5ff',
        marginBottom: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: '13px', color: '#7c3aed', fontWeight: '600' }}>
            {selected.icon} {selected.label}
          </div>
          <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>
            Entrega estimada: {selected.delivery}
          </div>
        </div>
        <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6' }}>
          +€{selected.cost.toFixed(2)}
        </div>
      </div>

      {/* Final price summary */}
      <div style={{
        padding: '1.25rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '8px',
        color: 'white',
      }}>
        <div style={{ fontSize: '13px', opacity: 0.85, marginBottom: '0.75rem' }}>
          Preu de venda final ({selected.label})
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', opacity: 0.75 }}>Preu base</div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>€{basePrice.toFixed(2)}</div>
          </div>
          <div style={{ fontSize: '18px', opacity: 0.7 }}>+</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', opacity: 0.75 }}>Enviament</div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>€{selected.cost.toFixed(2)}</div>
          </div>
          <div style={{ fontSize: '18px', opacity: 0.7 }}>=</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', opacity: 0.75 }}>Total</div>
            <div style={{ fontSize: '22px', fontWeight: '700' }}>€{finalPrice.toFixed(2)}</div>
          </div>
        </div>
        <div style={{
          fontSize: '11px',
          opacity: 0.75,
          textAlign: 'center',
          marginTop: '0.75rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid rgba(255,255,255,0.25)',
        }}>
          💡 Aquest és el preu que paga el teu client
        </div>
      </div>
    </div>
  );
}

export default ShippingSelector;
