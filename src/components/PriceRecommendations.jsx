import { useState } from 'react';
import { DataBase, ShoppingBag, Store, ShoppingCart } from '@carbon/icons-react';

// Earthy tier palette — muted, low-saturation
const TIERS_META = {
  costBase:  { color: '#AAA4A0', bgColor: '#F8F6F3', border: '#EAE5DE' },
  majorista: { color: '#7EAAC0', bgColor: '#EFF5F9', border: '#C8DDE9' },
  fira:      { color: '#8BAD72', bgColor: '#EEF4E8', border: '#C8DABB' },
  botiga:    { color: '#C49878', bgColor: '#F7EFE6', border: '#E5CEBC' },
};

function PriceRecommendations({ result }) {
  const [selectedKey, setSelectedKey] = useState('fira');

  if (!result) {
    return (
      <div style={{
        background: 'white', padding: '1.5rem', borderRadius: '12px',
        border: '1px solid #EBE7DD', boxShadow: '0 1px 3px rgba(43,42,40,0.06)',
        textAlign: 'center', color: '#6B6763', fontSize: '14px',
      }}>
        <p>Introdueix els detalls de la peça per veure les recomanacions de preu</p>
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
      icon: <DataBase size={20} />,
    },
    {
      key: 'majorista',
      label: 'Preu majorista',
      description: 'Venda a botigues',
      subtext: `+€${(cost * 0.5).toFixed(2)} benefici (50%)`,
      priceExVat: parseFloat((cost * 1.5).toFixed(2)),
      priceIncVat: parseFloat((cost * 1.5 * vatMult).toFixed(2)),
      showIncVat: false,
      icon: <ShoppingBag size={20} />,
    },
    {
      key: 'fira',
      label: 'PVP fira artesana',
      description: 'Venda directa',
      subtext: `+€${cost.toFixed(2)} benefici (100%)`,
      priceExVat: parseFloat((cost * 2).toFixed(2)),
      priceIncVat: parseFloat((cost * 2 * vatMult).toFixed(2)),
      showIncVat: false,
      icon: <Store size={20} />,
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
      icon: <ShoppingCart size={20} />,
    },
  ];

  const selected = tiers.find(t => t.key === selectedKey);

  return (
    <div style={{
      background: 'white', padding: '1.5rem', borderRadius: '12px',
      border: '1px solid #EBE7DD', boxShadow: '0 1px 3px rgba(43,42,40,0.06)',
    }}>
      <h2 style={{
        fontFamily: 'Lora, Georgia, serif',
        fontSize: '1.2rem', fontWeight: '400',
        marginBottom: '0.375rem', color: '#2B2A28', lineHeight: 1.3,
      }}>
        Recomanació de preus
      </h2>
      <p style={{ fontSize: '13px', color: '#6B6763', marginBottom: '1.25rem' }}>
        Preus per canal de venda · Fes clic per seleccionar
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
        {tiers.map((tier) => {
          const isSelected = selectedKey === tier.key;
          const meta = TIERS_META[tier.key];
          const displayPrice = tier.showIncVat ? tier.priceIncVat : tier.priceExVat;

          return (
            <div
              key={tier.key}
              onClick={() => setSelectedKey(tier.key)}
              style={{
                padding: '0.875rem',
                borderRadius: '10px',
                border: `1.5px solid ${isSelected ? meta.color : '#EBE7DD'}`,
                background: isSelected ? meta.bgColor : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
              }}
            >
              {tier.recommended && (
                <div style={{
                  position: 'absolute', top: '-9px', right: '10px',
                  background: '#D96C2A', color: 'white',
                  padding: '2px 8px', borderRadius: '10px',
                  fontSize: '10px', fontWeight: '600',
                }}>
                  Recomanat
                </div>
              )}

              <div style={{ display: 'inline-flex', color: meta.color, marginBottom: '0.375rem' }}>{tier.icon}</div>

              <div style={{ fontSize: '13px', fontWeight: '700', color: meta.color, marginBottom: '1px' }}>
                {tier.label}
              </div>
              <div style={{ fontSize: '11px', color: '#6B6763', marginBottom: '0.5rem' }}>
                {tier.description}
              </div>

              <div style={{ fontSize: '19px', fontWeight: '700', color: meta.color }}>
                €{displayPrice.toFixed(2)}
              </div>

              <div style={{ fontSize: '11px', color: '#9B9589', marginTop: '2px' }}>
                {tier.key === 'costBase'
                  ? 'Sense marge de benefici'
                  : tier.showIncVat
                    ? `€${tier.priceExVat.toFixed(2)} sense IVA`
                    : `€${tier.priceIncVat.toFixed(2)} amb IVA (${vatRate}%)`}
              </div>

              {tier.key !== 'costBase' && (
                <div style={{ fontSize: '11px', color: '#D96C2A', marginTop: '3px', fontWeight: '600' }}>
                  {tier.subtext}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary bar */}
      <div style={{
        marginTop: '1rem', padding: '0.875rem 1rem',
        background: '#FEF0E7', borderRadius: '8px', border: '1px solid #F5D0B5',
      }}>
        <div style={{ fontSize: '12px', color: '#6B6763', fontWeight: '600', marginBottom: '0.375rem' }}>
          Seleccionat: {selected?.label}
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'baseline' }}>
          <div>
            <span style={{ fontSize: '20px', color: '#D96C2A', fontWeight: '700' }}>
              €{selected?.priceExVat.toFixed(2)}
            </span>
            <span style={{ fontSize: '12px', color: '#6B6763', marginLeft: '4px' }}>sense IVA</span>
          </div>
          {vatRate > 0 && (
            <div>
              <span style={{ fontSize: '15px', color: '#2B2A28', fontWeight: '600' }}>
                €{selected?.priceIncVat.toFixed(2)}
              </span>
              <span style={{ fontSize: '12px', color: '#6B6763', marginLeft: '4px' }}>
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
