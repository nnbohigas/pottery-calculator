import { useState } from 'react';
import { printPriceSheet } from '../utils/printSheet';

function PriceRecommendations({ result, pieceName }) {
  const [selectedTier, setSelectedTier] = useState('fairPrice');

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
        <p>💡 Enter piece details to see price recommendations</p>
      </div>
    );
  }

  const { prices, breakdown } = result;

  const priceTiers = [
    {
      key: 'minimumPrice',
      label: 'Minimum',
      description: 'Break-even (0% margin)',
      price: prices.minimumPrice,
      color: '#9ca3af',
      bgColor: '#f3f4f6',
      icon: '⚪'
    },
    {
      key: 'fairPrice',
      label: 'Fair Artisan',
      description: '40% profit margin',
      price: prices.fairPrice,
      color: '#10b981',
      bgColor: '#d1fae5',
      icon: '✅',
      recommended: true
    },
    {
      key: 'marketPrice',
      label: 'Market',
      description: '70% profit margin',
      price: prices.marketPrice,
      color: '#f59e0b',
      bgColor: '#fef3c7',
      icon: '💰'
    },
    {
      key: 'luxuryPrice',
      label: 'Luxury',
      description: '150% profit margin',
      price: prices.luxuryPrice,
      color: '#8b5cf6',
      bgColor: '#ede9fe',
      icon: '⭐'
    }
  ];

  return (
    <div style={{
      background: 'white',
      padding: '2rem',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: '#333',
          margin: 0,
        }}>
          💶 Price Recommendations
        </h2>
        <button
          onClick={() => printPriceSheet(pieceName, result)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.4rem 0.875rem',
            background: 'white',
            color: '#374151',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          🖨️ Print sheet
        </button>
      </div>
      <p style={{
        fontSize: '14px',
        color: '#666',
        marginBottom: '1.5rem'
      }}>
        Click a tier to select your pricing strategy
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '1rem'
      }}>
        {priceTiers.map((tier) => {
          const isSelected = selectedTier === tier.key;
          const profit = tier.price - breakdown.totalCost;
          const margin = ((profit / breakdown.totalCost) * 100).toFixed(0);

          return (
            <div
              key={tier.key}
              onClick={() => setSelectedTier(tier.key)}
              style={{
                padding: '1rem',
                borderRadius: '8px',
                border: `2px solid ${isSelected ? tier.color : '#e5e7eb'}`,
                background: isSelected ? tier.bgColor : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
                transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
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
                  fontSize: '11px',
                  fontWeight: '600'
                }}>
                  RECOMMENDED
                </div>
              )}

              <div style={{ fontSize: '24px', marginBottom: '0.5rem' }}>
                {tier.icon}
              </div>

              <div style={{ 
                fontSize: '16px', 
                fontWeight: '600',
                color: tier.color,
                marginBottom: '0.25rem'
              }}>
                {tier.label}
              </div>

              <div style={{ 
                fontSize: '12px',
                color: '#666',
                marginBottom: '0.75rem'
              }}>
                {tier.description}
              </div>

              <div style={{ 
                fontSize: '22px',
                fontWeight: '700',
                color: tier.color
              }}>
                €{tier.price.toFixed(2)}
              </div>

              {tier.key !== 'minimumPrice' && (
                <div style={{ 
                  fontSize: '12px',
                  color: '#10b981',
                  marginTop: '0.5rem',
                  fontWeight: '600'
                }}>
                  +€{profit.toFixed(2)} profit ({margin}%)
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected tier summary */}
      <div style={{
        marginTop: '1.5rem',
        padding: '1rem',
        background: '#f0fdf4',
        borderRadius: '6px',
        border: '1px solid #86efac'
      }}>
        <div style={{ fontSize: '14px', color: '#166534', fontWeight: '600' }}>
          Selected: {priceTiers.find(t => t.key === selectedTier)?.label}
        </div>
        <div style={{ fontSize: '20px', color: '#16a34a', fontWeight: '700', marginTop: '0.5rem' }}>
          €{priceTiers.find(t => t.key === selectedTier)?.price.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

export default PriceRecommendations;