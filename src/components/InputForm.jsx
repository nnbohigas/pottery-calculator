import { useState } from 'react';
import { getTimeSuggestions } from '../utils/storage';
import { loadSettings, saveSettings } from '../utils/settings';
import { BASE_DEFAULTS, getInitialFormData } from '../utils/formDefaults';

// ── Tooltip ────────────────────────────────────────────────────────────────
function Tooltip({ text }) {
  const [visible, setVisible] = useState(false);
  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', marginLeft: '5px' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <span style={{
        width: '15px', height: '15px', borderRadius: '50%',
        background: '#d1d5db', color: '#4b5563',
        fontSize: '10px', fontWeight: '700',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'help', userSelect: 'none', flexShrink: 0,
      }}>?</span>
      {visible && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 8px)',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#1f2937', color: 'white',
          padding: '8px 12px', borderRadius: '6px',
          fontSize: '12px', lineHeight: '1.5', width: '230px',
          zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
          pointerEvents: 'none',
        }}>
          {text}
          <div style={{
            position: 'absolute', top: '100%', left: '50%',
            transform: 'translateX(-50%)',
            width: 0, height: 0,
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: '6px solid #1f2937',
          }} />
        </div>
      )}
    </span>
  );
}

// ── Collapsible section ────────────────────────────────────────────────────
function Section({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      background: 'white', borderRadius: '8px',
      marginBottom: '0.75rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '0.875rem 1.25rem', background: 'none', border: 'none',
          cursor: 'pointer', textAlign: 'left',
        }}
      >
        <span style={{ fontSize: '15px', fontWeight: '600', color: '#374151' }}>{title}</span>
        <span style={{
          display: 'inline-block', fontSize: '12px', color: '#9ca3af',
          transition: 'transform 0.2s ease',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
        }}>▼</span>
      </button>
      <div style={{
        maxHeight: open ? '2000px' : '0',
        overflow: open ? 'visible' : 'hidden',
        transition: 'max-height 0.3s ease',
      }}>
        <div style={{ padding: '0 1.25rem 1.25rem' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ── Two-column field row ───────────────────────────────────────────────────
function FieldRow({ children }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
      gap: '0 1rem',
    }}>
      {children}
    </div>
  );
}

// ── Input primitives (module scope — stable identity across renders) ───────
function NumberInput({ label, value, onChange, min = 0, step = '0.01', unit = '', tooltip = '' }) {
  return (
    <div style={{ marginBottom: '0.875rem' }}>
      <label style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem', fontSize: '13px', color: '#555' }}>
        {label}
        {tooltip && <Tooltip text={tooltip} />}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <input
          type="number" min={min} step={step} value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          style={{ flex: 1, padding: '0.45rem 0.5rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '13px' }}
        />
        {unit && <span style={{ fontSize: '13px', color: '#666', whiteSpace: 'nowrap' }}>{unit}</span>}
      </div>
    </div>
  );
}

function TextInput({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: '0.875rem' }}>
      <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '13px', color: '#555' }}>
        {label}
      </label>
      <input
        type="text" value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', padding: '0.45rem 0.5rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '13px', boxSizing: 'border-box' }}
      />
    </div>
  );
}

function CheckboxInput({ label, checked, onChange }) {
  return (
    <div style={{ marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
      <label style={{ fontSize: '13px', color: '#555', cursor: 'pointer' }}>{label}</label>
    </div>
  );
}

// ── Info box ───────────────────────────────────────────────────────────────
const infoBox = (text) => (
  <div style={{ padding: '0.5rem 0.625rem', background: '#f5f5f5', borderRadius: '4px', fontSize: '12px', color: '#666', marginTop: '0.25rem' }}>
    {text}
  </div>
);

// ── Tooltips ───────────────────────────────────────────────────────────────
const T = {
  wasteFactor: "Percentatge de fang perdut durant la preparació i retall (normalment 10-20%)",
  glazeCost: "Cost total dels esmalts i vernissos aplicats a la peça, incloent preparació i aplicació (normalment 0,50-2 €).",
  hourlyRate: "El que vols guanyar per hora de treball. Recomanat: mínim 15-20 €/h per a artesans, 25-35 €/h per a professionals establerts.",
  kilnKwh: "Energia consumida pel forn en una cocció completa. Un forn elèctric típic usa entre 10 i 15 kWh per cocció.",
  electricityRate: "Preu per kWh que pagues a la teva comercialitzadora. Consulta la factura elèctrica (habitualment entre 0,15 i 0,35 €/kWh).",
  utilities: "Electricitat, aigua, gas i altres serveis del taller que no estan inclosos al lloguer.",
  platformFees: "Quotes o comissions de plataformes com Etsy, Instagram Shop o la teva web (hosting, passarel·la de pagament, etc.).",
  expectedMonthlyOutput: "Nombre de peces que esperes vendre al mes. Serveix per repartir les despeses fixes del taller entre totes les peces.",
  targetMargin: "Percentatge de guany sobre el cost total. Un 40% significa guanyar 0,40 € per cada euro invertit en la peça.",
  vatRate: "Percentatge d'IVA aplicable a la venda (21% estàndard a Espanya).",
};

// ── Component ──────────────────────────────────────────────────────────────
function InputForm({ onCalculate, onSave, savedPieces = [] }) {
  const [formData, setFormData] = useState(getInitialFormData);

  const handleChange = (field, value) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onCalculate(newData);
  };

  const handleResetToDefaults = () => {
    const saved = loadSettings();
    const resetData = saved
      ? { ...BASE_DEFAULTS, ...saved, pieceName: '', wetWeightKg: BASE_DEFAULTS.wetWeightKg, glazeCost: BASE_DEFAULTS.glazeCost, otherMaterials: 0, wheelHours: 0, trimmingHours: 0, glazingHours: 0 }
      : { ...BASE_DEFAULTS };
    setFormData(resetData);
    onCalculate(resetData);
  };

  const timeSuggestions = getTimeSuggestions(formData.pieceName, savedPieces);

  const applyTimeSuggestions = () => {
    const newData = { ...formData, wheelHours: timeSuggestions.avgWheel, trimmingHours: timeSuggestions.avgTrimming, glazingHours: timeSuggestions.avgGlazing };
    setFormData(newData);
    onCalculate(newData);
  };

  const f = formData;

  return (
    <div style={{ width: '100%' }}>

      <Section title="🎨 Detalls de la peça" defaultOpen>
        <TextInput label="Nom de la peça" value={f.pieceName} onChange={v => handleChange('pieceName', v)} />
        <NumberInput label="Pes de fang fresc" value={f.wetWeightKg} onChange={v => handleChange('wetWeightKg', v)} step="0.1" unit="kg" />
      </Section>

      <Section title="🧱 Materials">
        <FieldRow>
          <NumberInput label="Preu del fang per kg" value={f.clayCostPerKg} onChange={v => handleChange('clayCostPerKg', v)} step="0.1" unit="€" />
          <NumberInput label="Factor de residus" value={f.wasteFactor} onChange={v => handleChange('wasteFactor', v)} min={0} step="1" unit="%" tooltip={T.wasteFactor} />
        </FieldRow>
        <FieldRow>
          <NumberInput label="Cost de vernís per peça" value={f.glazeCost} onChange={v => handleChange('glazeCost', v)} step="0.1" unit="€" tooltip={T.glazeCost} />
          <NumberInput label="Altres materials (opcional)" value={f.otherMaterials} onChange={v => handleChange('otherMaterials', v)} step="0.1" unit="€" />
        </FieldRow>
      </Section>

      <Section title="⏱️ Treball i temps">
        {timeSuggestions && (
          <div style={{ marginBottom: '0.875rem', padding: '0.75rem', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '6px', fontSize: '13px' }}>
            <div style={{ fontWeight: '600', color: '#1d4ed8', marginBottom: '6px' }}>
              💡 Basat en {timeSuggestions.count} peça{timeSuggestions.count !== 1 ? 'ces' : ''} "{f.pieceName}" guardada{timeSuggestions.count !== 1 ? 'des' : ''}:
            </div>
            <div style={{ color: '#374151', display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span>Torn: <strong>{timeSuggestions.avgWheel}h</strong></span>
              <span>Refinat: <strong>{timeSuggestions.avgTrimming}h</strong></span>
              <span>Esmaltat: <strong>{timeSuggestions.avgGlazing}h</strong></span>
              <span>Total: <strong>{timeSuggestions.avgTotal}h</strong></span>
            </div>
            <button onClick={applyTimeSuggestions} style={{ background: '#1d4ed8', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 12px', fontSize: '12px', cursor: 'pointer', fontWeight: '600' }}>
              Aplicar mitjanes
            </button>
          </div>
        )}
        <FieldRow>
          <NumberInput label="Temps de torn" value={f.wheelHours} onChange={v => handleChange('wheelHours', v)} step="0.25" unit="h" />
          <NumberInput label="Temps de refinat" value={f.trimmingHours} onChange={v => handleChange('trimmingHours', v)} step="0.25" unit="h" />
        </FieldRow>
        <FieldRow>
          <NumberInput label="Temps d'esmaltat" value={f.glazingHours} onChange={v => handleChange('glazingHours', v)} step="0.25" unit="h" />
          <NumberInput label="Tarifa horària" value={f.hourlyRate} onChange={v => handleChange('hourlyRate', v)} step="1" unit="€/h" tooltip={T.hourlyRate} />
        </FieldRow>
        {infoBox(`Temps total de treball: ${(f.wheelHours + f.trimmingHours + f.glazingHours).toFixed(2)} h`)}
      </Section>

      <Section title="🔥 Forn i energia">
        <FieldRow>
          <NumberInput label="kWh del forn per cocció" value={f.kilnKwh} onChange={v => handleChange('kilnKwh', v)} step="0.5" unit="kWh" tooltip={T.kilnKwh} />
          <NumberInput label="Peces per cocció" value={f.piecesPerFiring} onChange={v => handleChange('piecesPerFiring', v)} min={1} step="1" unit="peces" />
        </FieldRow>
        <NumberInput label="Tarifa d'electricitat" value={f.electricityRate} onChange={v => handleChange('electricityRate', v)} step="0.01" unit="€/kWh" tooltip={T.electricityRate} />
        {infoBox(`Cost del forn per peça: €${((f.kilnKwh * f.electricityRate) / f.piecesPerFiring).toFixed(2)}`)}
      </Section>

      <Section title="📦 Embalatge">
        <div style={{ marginBottom: '0.875rem', padding: '0.75rem', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '6px', fontSize: '12px', color: '#92400e', lineHeight: '1.5' }}>
          💡 Personalitza l'embalatge segons el canal de venda. Per fires: embalatge lleuger (paper, bossa). Per enviaments: protecció extra (capsa resistent, plàstic de bombolles).
        </div>
        <p style={{ fontSize: '12px', color: '#9ca3af', margin: '0 0 0.625rem', fontStyle: 'italic' }}>
          Omple només els materials que utilitzes
        </p>
        <FieldRow>
          <NumberInput label="Paper de seda (opcional)" value={f.tissue} onChange={v => handleChange('tissue', v)} step="0.05" unit="€" />
          <NumberInput label="Plàstic de bombolles (opcional)" value={f.bubbleWrap} onChange={v => handleChange('bubbleWrap', v)} step="0.05" unit="€" />
        </FieldRow>
        <FieldRow>
          <NumberInput label="Bossa (opcional)" value={f.bag ?? 0.15} onChange={v => handleChange('bag', v)} step="0.05" unit="€" />
          <NumberInput label="Capsa (opcional)" value={f.box} onChange={v => handleChange('box', v)} step="0.05" unit="€" />
        </FieldRow>
        <NumberInput label="Adhesius / Etiquetes (opcional)" value={f.stickers} onChange={v => handleChange('stickers', v)} step="0.05" unit="€" />
        {infoBox(`Total embalatge: €${(f.tissue + f.bubbleWrap + (f.bag ?? 0.15) + f.box + f.stickers).toFixed(2)}`)}
      </Section>

      <Section title="💼 Despeses generals">
        <CheckboxInput label="Incloure despeses generals?" checked={f.includeOverhead} onChange={v => handleChange('includeOverhead', v)} />
        {f.includeOverhead && (
          <>
            <FieldRow>
              <NumberInput label="Lloguer mensual" value={f.monthlyRent} onChange={v => handleChange('monthlyRent', v)} step="10" unit="€" />
              <NumberInput label="Subministraments mensuals" value={f.utilities} onChange={v => handleChange('utilities', v)} step="10" unit="€" tooltip={T.utilities} />
            </FieldRow>
            <FieldRow>
              <NumberInput label="Assegurança mensual" value={f.insurance} onChange={v => handleChange('insurance', v)} step="10" unit="€" />
              <NumberInput label="Comissions de plataforma" value={f.platformFees} onChange={v => handleChange('platformFees', v)} step="10" unit="€" tooltip={T.platformFees} />
            </FieldRow>
            <NumberInput label="Producció mensual esperada" value={f.expectedMonthlyOutput} onChange={v => handleChange('expectedMonthlyOutput', v)} min={1} step="1" unit="peces" tooltip={T.expectedMonthlyOutput} />
            {infoBox(`Despeses generals per peça: €${((f.monthlyRent + f.utilities + f.insurance + f.platformFees) / f.expectedMonthlyOutput).toFixed(2)}`)}
          </>
        )}
      </Section>

      <Section title="💰 Estratègia de benefici">
        <NumberInput label="Marge de benefici objectiu" value={f.targetMargin} onChange={v => handleChange('targetMargin', v)} min={0} step="5" unit="%" tooltip={T.targetMargin} />
        <div style={{ padding: '0.5rem 0.625rem', background: '#e8f5e9', borderRadius: '4px', fontSize: '12px', color: '#2e7d32' }}>
          💡 40% = preu just d'artesà · 60-80% = competitiu · 150%+ = luxe/premium
        </div>
      </Section>

      <Section title="🧾 Impostos i venda">
        <NumberInput label="IVA / Impostos" value={f.vatRate} onChange={v => handleChange('vatRate', v)} min={0} step="1" unit="%" tooltip={T.vatRate} />
        {infoBox(`Preu amb IVA = preu base × ${(1 + f.vatRate / 100).toFixed(2)}`)}
      </Section>

      <button
        onClick={onSave}
        disabled={!f.pieceName?.trim()}
        style={{
          width: '100%',
          marginTop: '0.5rem',
          padding: '0.875rem',
          background: f.pieceName?.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e5e7eb',
          color: f.pieceName?.trim() ? 'white' : '#9ca3af',
          border: 'none',
          borderRadius: '8px',
          fontSize: '15px',
          fontWeight: '600',
          cursor: f.pieceName?.trim() ? 'pointer' : 'not-allowed',
          transition: 'opacity 0.15s',
        }}
      >
        💾 Guardar peça
      </button>
      {!f.pieceName?.trim() && (
        <p style={{ textAlign: 'center', fontSize: '12px', color: '#9ca3af', margin: '0.5rem 0 0' }}>
          Afegeix un nom a la peça per poder guardar-la
        </p>
      )}

    </div>
  );
}

export default InputForm;
