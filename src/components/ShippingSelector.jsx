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
        <p>💡 Enter piece details to see shipping options</p>
      </div>
    );
  }

  const { shipping, weights, prices } = result;
  const basePrice = prices.fairPrice; // Using fair price as default

  const shippingZones = [
    {
      key: 'spain',
      label: 'Spain',
      icon: '🇪🇸',
      cost: shipping.spain,
      deliveryTime: '2-3 days'
    },
    {
      key: 'eu',
      label: 'European Union',
      icon: '🇪🇺',
      cost: shipping.eu,
      deliveryTime: '5-7 days'
    },
    {
      key: 'international',
      label: 'International',
      icon: '🌍',
      cost: shipping.international,
      deliveryTime: '10-14 days'
    }
  ];

  const selectedShipping = shippingZones.find(z => z.key === selectedZone);
  const finalPrice = basePrice + selectedShipping.cost;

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
        marginBottom: '0.5rem',
        color: '#333'
      }}>
        📦 Shipping Options
      </h2>
      <p style={{ 
        fontSize: '14px', 
        color: '#666',
        marginBottom: '1rem'
      }}>
        Packaged weight: <strong>{weights.packagedWeight} kg</strong>
      </p>

      {/* Shipping zone buttons */}
      <div style={{ marginBottom: '1.5rem' }}>
        {shippingZones.map((zone) => {
          const isSelected = selectedZone === zone.key;

          return (
            <div
              key={zone.key}
              onClick={() => setSelectedZone(zone.key)}
              style={{
                padding: '1rem',
                marginBottom: '0.75rem',
                borderRadius: '8px',
                border: `2px solid ${isSelected ? '#8b5cf6' : '#e5e7eb'}`,
                background: isSelected ? '#f5f3ff' : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '24px' }}>{zone.icon}</span>
                <div>
                  <div style={{ 
                    fontSize: '16px', 
                    fontWeight: '600',
                    color: isSelected ? '#8b5cf6' : '#333'
                  }}>
                    {zone.label}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {zone.deliveryTime}
                  </div>
                </div>
              </div>
              <div style={{ 
                fontSize: '18px',
                fontWeight: '700',
                color: isSelected ? '#8b5cf6' : '#666'
              }}>
                +€{zone.cost.toFixed(2)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Final price calculation */}
      <div style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '8px',
        color: 'white'
      }}>
        <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '0.5rem' }}>
          Final Retail Price ({selectedShipping.label})
        </div>
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          <div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Base price:</div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>€{basePrice.toFixed(2)}</div>
          </div>
          <div style={{ fontSize: '20px', opacity: 0.8 }}>+</div>
          <div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Shipping:</div>
            <div style={{ fontSize: '16px', fontWeight: '600' }}>€{selectedShipping.cost.toFixed(2)}</div>
          </div>
          <div style={{ fontSize: '20px', opacity: 0.8 }}>=</div>
          <div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Total:</div>
            <div style={{ fontSize: '24px', fontWeight: '700' }}>€{finalPrice.toFixed(2)}</div>
          </div>
        </div>
        <div style={{ 
          fontSize: '12px', 
          opacity: 0.8,
          textAlign: 'center',
          paddingTop: '0.75rem',
          borderTop: '1px solid rgba(255,255,255,0.3)'
        }}>
          💡 This is the price your customer pays
        </div>
      </div>
    </div>
  );
}

export default ShippingSelector;