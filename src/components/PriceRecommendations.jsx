import { useState } from 'react';

function PriceRecommendations({ result }) {
  const [selectedKey, setSelectedKey] = useState('fira');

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
        <p>💡 Introdueix els detalls de la peça per veure les recomanacions de preu</p>
      </div>
    );
  }

  const { breakdown, vatRate } = result;
  const cost = breakdown.totalCost;
  const vatMult = 1 + vatRate / 100;

  const tiers = [
    {
      key: 'costBase',
      label: 'Cost base',
      description: 'Sense marge',
      subtext: 'Només per referència',
      priceExVat: cost,
      priceIncVat: parseFloat((cost * vatMult).toFixed(2)),
      showIncVat: false,
      color: '#9ca3af',
      bgColor: '#f9fafb',
      icon: '⚪',
    },
    {
      key: 'majorista',
      label: 'Preu majorista',
      description: 'Venda a botigues',
      subtext: `+€${(cost * 0.5).toFixed(2)} benefici (50%)`,
      priceExVat: parseFloat((cost * 1.5).toFixed(2)),
      priceIncVat: parseFloat((cost * 1.5 * vatMult).toFixed(2)),
      showIncVat: false,
      color: '#3b82f6',
      bgColor: '#eff6ff',
      icon: '🏪',
    },
    {
      key: 'fira',
      label: 'PVP fira artesana',
      description: 'Venda directa',
      subtext: `+€${cost.toFixed(2)} benefici (100%)`,
      priceExVat: parseFloat((cost * 2).toFixed(2)),
      priceIncVat: parseFloat((cost * 2 * vatMult).toFixed(2)),
      showIncVat: false,
      color: '#10b981',
      bgColor: '#d1fae5',
      icon: '🏺',
      recommended: true,
    },
    {
      key: 'botiga',
      label: 'PVP botiga',
      description: 'IVA inclòs',
      subtext: `+€${(cost * 1.5).toFixed(2)} benefici (150%)`,
      priceExVat: parseFloat((cost * 2.5).toFixed(2)),
      priceIncVat: parseFloat((cost * 2.5 * vatMult).toFixed(2)),
      showIncVat: true,
      color: '#8b5cf6',
      bgColor: '#ede9fe',
      icon: '🏬',
    },
  ];

  const selected = tiers.find(t => t.key === selectedKey);

  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem', color: '#333' }}>
        💶 Recomanació de preus
      </h2>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '1.5rem' }}>
        Preus per canal de venda · Fes clic per seleccionar
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.875rem' }}>
        {tiers.map((tier) => {
          const isSelected = selectedKey === tier.key;
          const displayPrice = tier.showIncVat ? tier.priceIncVat : tier.priceExVat;

          return (
            <div
              key={tier.key}
              onClick={() => setSelectedKey(tier.key)}
              style={{
                padding: '1rem',
                borderRadius: '8px',
                border: `2px solid ${isSelected ? tier.color : '#e5e7eb'}`,
                background: isSelected ? tier.bgColor : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
                transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.12)' : 'none',
              }}
            >
              {tier.recommended && (
                <div style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '10px',
                  background: tier.color,
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '10px',
                  fontWeight: '600',
                  letterSpacing: '0.03em',
                }}>
                  Recomanat
                </div>
              )}

              <div style={{ fontSize: '20px', marginBottom: '0.375rem' }}>{tier.icon}</div>

              <div style={{ fontSize: '14px', fontWeight: '700', color: tier.color, marginBottom: '2px' }}>
                {tier.label}
              </div>

              <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '0.625rem' }}>
                {tier.description}
              </div>

              <div style={{ fontSize: '20px', fontWeight: '700', color: tier.color }}>
                €{displayPrice.toFixed(2)}
              </div>

              <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '3px' }}>
                {tier.key === 'costBase'
                  ? 'Sense marge de benefici'
                  : tier.showIncVat
                    ? `€${tier.priceExVat.toFixed(2)} sense IVA`
                    : `€${tier.priceIncVat.toFixed(2)} amb IVA (${vatRate}%)`
                }
              </div>

              {tier.key !== 'costBase' && (
                <div style={{ fontSize: '11px', color: '#10b981', marginTop: '4px', fontWeight: '600' }}>
                  {tier.subtext}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary bar */}
      <div style={{
        marginTop: '1.25rem',
        padding: '1rem 1.25rem',
        background: '#f0fdf4',
        borderRadius: '8px',
        border: '1px solid #86efac',
      }}>
        <div style={{ fontSize: '13px', color: '#166534', fontWeight: '600', marginBottom: '0.5rem' }}>
          Seleccionat: {selected?.label}
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'baseline' }}>
          <div>
            <span style={{ fontSize: '20px', color: '#16a34a', fontWeight: '700' }}>
              €{selected?.priceExVat.toFixed(2)}
            </span>
            <span style={{ fontSize: '12px', color: '#4b5563', marginLeft: '4px' }}>sense IVA</span>
          </div>
          {vatRate > 0 && (
            <div>
              <span style={{ fontSize: '16px', color: '#4b5563', fontWeight: '600' }}>
                €{selected?.priceIncVat.toFixed(2)}
              </span>
              <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '4px' }}>
                amb IVA ({vatRate}%)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PriceRecommendations;
