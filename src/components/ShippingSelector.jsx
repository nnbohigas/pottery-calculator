import { useState } from 'react';
import { LocationCurrent, Flag, Earth } from '@carbon/icons-react';

function ShippingSelector({ result }) {
  const [selectedZone, setSelectedZone] = useState('spain');

  if (!result) {
    return (
      <div style={{
        background: 'white', padding: '1.5rem', borderRadius: '12px',
        border: '1px solid #EDE8DF', boxShadow: '0 1px 3px rgba(43,42,40,0.06)',
        textAlign: 'center', color: '#6B6763', fontSize: '14px',
      }}>
        <p>Introdueix els detalls per veure les opcions d'enviament</p>
      </div>
    );
  }

  const { shipping, weights, prices } = result;
  const basePrice = prices.fairPrice;

  const zones = [
    { key: 'spain',         label: 'Local',         icon: <LocationCurrent size={18} />, cost: shipping.spain,         delivery: 'Barcelona / Catalunya' },
    { key: 'eu',            label: 'Nacional',       icon: <Flag size={18} />,            cost: shipping.eu,            delivery: 'Resta d\'Espanya' },
    { key: 'international', label: 'Internacional',  icon: <Earth size={18} />,           cost: shipping.international, delivery: 'Fora d\'Espanya' },
  ];

  const selected = zones.find(z => z.key === selectedZone);
  const finalPrice = basePrice + selected.cost;

  return (
    <div style={{
      background: 'white', padding: '1.5rem', borderRadius: '12px',
      border: '1px solid #EDE8DF', boxShadow: '0 1px 3px rgba(43,42,40,0.06)',
    }}>
      <h2 style={{
        fontFamily: 'Lora, Georgia, serif',
        fontSize: '1.2rem', fontWeight: '400',
        marginBottom: '0.375rem', color: '#2B2A28', lineHeight: 1.3,
      }}>
        Enviament
      </h2>
      <p style={{ fontSize: '13px', color: '#6B6763', marginBottom: '1.25rem' }}>
        Pes embalat: <strong style={{ color: '#2B2A28' }}>{weights.packagedWeight} kg</strong>
      </p>

      {/* Tab bar */}
      <div style={{
        display: 'flex',
        borderRadius: '8px',
        overflow: 'hidden',
        border: '1px solid #EDE8DF',
        marginBottom: '1rem',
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
                borderLeft: i > 0 ? '1px solid #EBE7DD' : 'none',
                background: isSelected ? '#D96C2A' : 'white',
                color: isSelected ? 'white' : '#6B6763',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: isSelected ? '600' : '400',
                transition: 'background 0.2s, color 0.2s',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: '2px',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              <span style={{ display: 'inline-flex' }}>{zone.icon}</span>
              <span>{zone.label}</span>
            </button>
          );
        })}
      </div>

      {/* Selected zone detail */}
      <div style={{
        padding: '0.875rem 1rem',
        background: '#FEF0E7', borderRadius: '8px',
        border: '1px solid #F5D0B5',
        marginBottom: '1rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#D96C2A', fontWeight: '600' }}>
            {selected.icon} {selected.label}
          </div>
          <div style={{ fontSize: '12px', color: '#7A7470', marginTop: '2px' }}>
            {selected.delivery}
          </div>
        </div>
        <div style={{ fontSize: '22px', fontWeight: '700', color: '#D96C2A' }}>
          +€{selected.cost.toFixed(2)}
        </div>
      </div>

      {/* Final price summary */}
      <div style={{
        padding: '1.125rem',
        background: '#2B2A28',
        borderRadius: '10px', color: 'white',
      }}>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '0.75rem' }}>
          Preu de venda final · {selected.label}
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', gap: '0.5rem',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Preu base</div>
            <div style={{ fontSize: '15px', fontWeight: '600' }}>€{basePrice.toFixed(2)}</div>
          </div>
          <div style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)' }}>+</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Enviament</div>
            <div style={{ fontSize: '15px', fontWeight: '600' }}>€{selected.cost.toFixed(2)}</div>
          </div>
          <div style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)' }}>=</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Total client</div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#C8D4B8' }}>€{finalPrice.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShippingSelector;
