import { useState } from 'react';
import {
  Information, ChevronDown, Save,
  Dashboard, Cube, Time, Fire, Package, Analytics, ChartLine, Receipt,
} from '@carbon/icons-react';
import { getTimeSuggestions } from '../utils/storage';
import { loadSettings } from '../utils/settings';
import { BASE_DEFAULTS, getInitialFormData } from '../utils/formDefaults';

// ── Design tokens ─────────────────────────────────────────────────────────
const C = {
  text: '#2B2A28',
  textSub: '#7A7470',
  accent: '#D96C2A',
  accentHover: '#C45C1E',
  accentLight: '#FCEADB',
  border: '#EDE8DF',
  inputBorder: '#E8E2D8',
  bg: '#FAF8F5',
  cardBg: '#FFFFFF',
  shadow: '0 1px 3px rgba(43,42,40,0.05)',
  focusShadow: '0 0 0 3px rgba(217,108,42,0.14)',
};

// ── Tooltip ────────────────────────────────────────────────────────────────
function Tooltip({ text }) {
  const [visible, setVisible] = useState(false);
  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', marginLeft: '4px' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <span style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: C.textSub, cursor: 'help', opacity: 0.7,
      }}>
        <Information size={14} />
      </span>
      {visible && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 8px)',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#2B2A28', color: 'white',
          padding: '8px 12px', borderRadius: '6px',
          fontSize: '12px', lineHeight: '1.5', width: '230px',
          zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          pointerEvents: 'none',
          fontFamily: "'Inter', system-ui, sans-serif",
        }}>
          {text}
          <div style={{
            position: 'absolute', top: '100%', left: '50%',
            transform: 'translateX(-50%)',
            width: 0, height: 0,
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: '6px solid #2B2A28',
          }} />
        </div>
      )}
    </span>
  );
}

// ── Collapsible section ────────────────────────────────────────────────────
function Section({ title, icon, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      background: C.cardBg,
      borderRadius: '10px',
      marginBottom: '0.75rem',
      border: `1px solid ${C.border}`,
      boxShadow: C.shadow,
    }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '0.875rem 1.25rem', background: 'none', border: 'none',
          cursor: 'pointer', textAlign: 'left',
        }}
      >
        <span style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          fontSize: '14px', fontWeight: '600', color: C.text,
          fontFamily: "'Inter', system-ui, sans-serif",
        }}>
          {icon && <span style={{ display: 'inline-flex', color: C.textSub }}>{icon}</span>}
          {title}
        </span>
        <span style={{
          display: 'inline-flex', color: C.textSub,
          transition: 'transform 0.2s ease',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          flexShrink: 0,
        }}>
          <ChevronDown size={16} />
        </span>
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
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: '0.875rem' }}>
      <label style={{
        display: 'flex', alignItems: 'center',
        marginBottom: '0.375rem', fontSize: '13px', color: C.textSub,
        fontWeight: '500',
      }}>
        {label}
        {tooltip && <Tooltip text={tooltip} />}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <input
          type="number" min={min} step={step} value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1, padding: '10px 14px',
            border: `1px solid ${focused ? C.accent : C.inputBorder}`,
            borderRadius: '8px', fontSize: '14px',
            fontFamily: "'Inter', system-ui, sans-serif",
            color: C.text, background: 'white',
            boxShadow: focused ? C.focusShadow : 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            outline: 'none',
          }}
        />
        {unit && <span style={{ fontSize: '13px', color: C.textSub, whiteSpace: 'nowrap', minWidth: '28px' }}>{unit}</span>}
      </div>
    </div>
  );
}

function TextInput({ label, value, onChange }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: '0.875rem' }}>
      <label style={{
        display: 'block', marginBottom: '0.375rem',
        fontSize: '13px', color: C.textSub, fontWeight: '500',
      }}>
        {label}
      </label>
      <input
        type="text" value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '10px 14px',
          border: `1px solid ${focused ? C.accent : C.inputBorder}`,
          borderRadius: '8px', fontSize: '14px',
          fontFamily: "'Inter', system-ui, sans-serif",
          color: C.text, background: 'white',
          boxShadow: focused ? C.focusShadow : 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
          outline: 'none', boxSizing: 'border-box',
        }}
      />
    </div>
  );
}

function CheckboxInput({ label, checked, onChange }) {
  return (
    <div style={{ marginBottom: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
      <input
        type="checkbox" checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: C.accent }}
      />
      <label style={{ fontSize: '13px', color: C.text, cursor: 'pointer', fontWeight: '500' }}>{label}</label>
    </div>
  );
}

// ── Info box ───────────────────────────────────────────────────────────────
const infoBox = (text) => (
  <div style={{
    padding: '0.625rem 0.875rem',
    background: C.accentLight, borderRadius: '6px',
    fontSize: '12px', color: C.textSub,
    marginTop: '0.375rem', lineHeight: 1.5,
  }}>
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

  const timeSuggestions = getTimeSuggestions(formData.pieceName, savedPieces);

  const applyTimeSuggestions = () => {
    const newData = {
      ...formData,
      wheelHours: timeSuggestions.avgWheel,
      trimmingHours: timeSuggestions.avgTrimming,
      glazingHours: timeSuggestions.avgGlazing,
    };
    setFormData(newData);
    onCalculate(newData);
  };

  const f = formData;

  return (
    <div style={{ width: '100%' }}>

      <Section title="Detalls de la peça" icon={<Dashboard size={16} />} defaultOpen>
        <TextInput label="Nom de la peça" value={f.pieceName} onChange={v => handleChange('pieceName', v)} />
        <NumberInput label="Pes de fang fresc" value={f.wetWeightKg} onChange={v => handleChange('wetWeightKg', v)} step="0.1" unit="kg" />
      </Section>

      <Section title="Materials" icon={<Cube size={16} />}>
        <FieldRow>
          <NumberInput label="Preu del fang per kg" value={f.clayCostPerKg} onChange={v => handleChange('clayCostPerKg', v)} step="0.1" unit="€" />
          <NumberInput label="Factor de residus" value={f.wasteFactor} onChange={v => handleChange('wasteFactor', v)} min={0} step="1" unit="%" tooltip={T.wasteFactor} />
        </FieldRow>
        <FieldRow>
          <NumberInput label="Cost de vernís per peça" value={f.glazeCost} onChange={v => handleChange('glazeCost', v)} step="0.1" unit="€" tooltip={T.glazeCost} />
          <NumberInput label="Altres materials (opcional)" value={f.otherMaterials} onChange={v => handleChange('otherMaterials', v)} step="0.1" unit="€" />
        </FieldRow>
      </Section>

      <Section title="Treball i temps" icon={<Time size={16} />}>
        {timeSuggestions && (
          <div style={{
            marginBottom: '0.875rem', padding: '0.75rem',
            background: C.accentLight, border: `1px solid ${C.border}`,
            borderRadius: '8px', fontSize: '13px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600', color: C.text, marginBottom: '6px' }}>
              <Information size={14} />
              Basat en {timeSuggestions.count} peça{timeSuggestions.count !== 1 ? 'ces' : ''} "{f.pieceName}" guardada{timeSuggestions.count !== 1 ? 'des' : ''}:
            </div>
            <div style={{ color: C.textSub, display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span>Torn: <strong style={{ color: C.text }}>{timeSuggestions.avgWheel}h</strong></span>
              <span>Refinat: <strong style={{ color: C.text }}>{timeSuggestions.avgTrimming}h</strong></span>
              <span>Esmaltat: <strong style={{ color: C.text }}>{timeSuggestions.avgGlazing}h</strong></span>
              <span>Total: <strong style={{ color: C.text }}>{timeSuggestions.avgTotal}h</strong></span>
            </div>
            <button
              onClick={applyTimeSuggestions}
              style={{
                background: C.accent, color: 'white', border: 'none',
                borderRadius: '6px', padding: '5px 14px',
                fontSize: '12px', cursor: 'pointer', fontWeight: '600',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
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

      <Section title="Forn i energia" icon={<Fire size={16} />}>
        <FieldRow>
          <NumberInput label="kWh del forn per cocció" value={f.kilnKwh} onChange={v => handleChange('kilnKwh', v)} step="0.5" unit="kWh" tooltip={T.kilnKwh} />
          <NumberInput label="Peces per cocció" value={f.piecesPerFiring} onChange={v => handleChange('piecesPerFiring', v)} min={1} step="1" unit="peces" />
        </FieldRow>
        <NumberInput label="Tarifa d'electricitat" value={f.electricityRate} onChange={v => handleChange('electricityRate', v)} step="0.01" unit="€/kWh" tooltip={T.electricityRate} />
        {infoBox(`Cost del forn per peça: €${((f.kilnKwh * f.electricityRate) / f.piecesPerFiring).toFixed(2)}`)}
      </Section>

      <Section title="Embalatge" icon={<Package size={16} />}>
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: '8px',
          marginBottom: '0.875rem', padding: '0.75rem',
          background: C.accentLight, border: `1px solid ${C.border}`,
          borderRadius: '8px', fontSize: '12px', color: C.textSub, lineHeight: '1.6',
        }}>
          <span style={{ display: 'inline-flex', flexShrink: 0, marginTop: '1px' }}><Information size={14} /></span>
          Personalitza l'embalatge segons el canal de venda. Per fires: embalatge lleuger (paper, bossa). Per enviaments: protecció extra (capsa resistent, plàstic de bombolles).
        </div>
        <p style={{ fontSize: '12px', color: C.textSub, margin: '0 0 0.625rem', fontStyle: 'italic' }}>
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

      <Section title="Despeses generals" icon={<Analytics size={16} />}>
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

      <Section title="Estratègia de benefici" icon={<ChartLine size={16} />}>
        <NumberInput label="Marge de benefici objectiu" value={f.targetMargin} onChange={v => handleChange('targetMargin', v)} min={0} step="5" unit="%" tooltip={T.targetMargin} />
        {infoBox('100% = fira artesana (recomanat) · 150% = botiga · 50% = majorista')}
      </Section>

      <Section title="Impostos i venda" icon={<Receipt size={16} />}>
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
          background: f.pieceName?.trim() ? C.accent : C.border,
          color: f.pieceName?.trim() ? 'white' : C.textSub,
          border: 'none',
          borderRadius: '8px',
          fontSize: '15px',
          fontWeight: '600',
          cursor: f.pieceName?.trim() ? 'pointer' : 'not-allowed',
          transition: 'background 0.2s',
          fontFamily: "'Inter', system-ui, sans-serif",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        <Save size={18} />
        Guardar peça
      </button>
      {!f.pieceName?.trim() && (
        <p style={{ textAlign: 'center', fontSize: '12px', color: C.textSub, margin: '0.5rem 0 0' }}>
          Afegeix un nom a la peça per poder guardar-la
        </p>
      )}

    </div>
  );
}

export default InputForm;
