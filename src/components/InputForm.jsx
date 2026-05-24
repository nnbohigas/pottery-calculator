import { useState } from 'react';
import { getTimeSuggestions } from '../utils/storage';
import { loadSettings, saveSettings } from '../utils/settings';

const BASE_DEFAULTS = {
  pieceName: '',
  wetWeightKg: 0.6,
  clayCostPerKg: 4.50,
  wasteFactor: 15,
  glazeCost: 0.80,
  otherMaterials: 0,
  wheelHours: 0,
  trimmingHours: 0,
  glazingHours: 0,
  hourlyRate: 25,
  kilnKwh: 12,
  electricityRate: 0.25,
  piecesPerFiring: 8,
  tissue: 0.30,
  bubbleWrap: 0.25,
  box: 0.75,
  stickers: 0.10,
  includeOverhead: true,
  monthlyRent: 600,
  utilities: 150,
  insurance: 80,
  platformFees: 50,
  expectedMonthlyOutput: 40,
  targetMargin: 40,
};

function getInitialFormData() {
  const saved = loadSettings();
  return saved ? { ...BASE_DEFAULTS, ...saved } : { ...BASE_DEFAULTS };
}

function InputForm({ onCalculate, onSave, canSave, savedPieces = [] }) {
  const [formData, setFormData] = useState(getInitialFormData);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [defaultsFeedback, setDefaultsFeedback] = useState(false);

  const handleChange = (field, value) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onCalculate(newData);
  };

  const handleSave = () => {
    onSave(formData);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const handleSaveDefaults = () => {
    saveSettings(formData);
    setDefaultsFeedback(true);
    setTimeout(() => setDefaultsFeedback(false), 2000);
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
    const newData = {
      ...formData,
      wheelHours: timeSuggestions.avgWheel,
      trimmingHours: timeSuggestions.avgTrimming,
      glazingHours: timeSuggestions.avgGlazing,
    };
    setFormData(newData);
    onCalculate(newData);
  };

  const NumberInput = ({ label, field, min = 0, step = '0.01', unit = '' }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '14px', color: '#555' }}>
        {label}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <input
          type="number"
          min={min}
          step={step}
          value={formData[field]}
          onChange={(e) => handleChange(field, parseFloat(e.target.value) || 0)}
          style={{
            flex: 1,
            padding: '0.5rem',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '14px',
          }}
        />
        {unit && <span style={{ fontSize: '14px', color: '#666' }}>{unit}</span>}
      </div>
    </div>
  );

  const TextInput = ({ label, field }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '14px', color: '#555' }}>
        {label}
      </label>
      <input
        type="text"
        value={formData[field]}
        onChange={(e) => handleChange(field, e.target.value)}
        style={{
          width: '100%',
          padding: '0.5rem',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontSize: '14px',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );

  const CheckboxInput = ({ label, field }) => (
    <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <input
        type="checkbox"
        checked={formData[field]}
        onChange={(e) => handleChange(field, e.target.checked)}
        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
      />
      <label style={{ fontSize: '14px', color: '#555', cursor: 'pointer' }}>{label}</label>
    </div>
  );

  const sectionStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  };

  const sectionTitleStyle = {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#333',
    borderBottom: '2px solid #e0e0e0',
    paddingBottom: '0.5rem',
  };

  const infoBoxStyle = {
    marginTop: '0.5rem',
    padding: '0.5rem',
    background: '#f5f5f5',
    borderRadius: '4px',
    fontSize: '13px',
    color: '#666',
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Piece Details */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>🎨 Piece Details</h3>
        <TextInput label="Piece Name" field="pieceName" />
        <NumberInput label="Wet Clay Weight" field="wetWeightKg" step="0.1" unit="kg" />
      </div>

      {/* Materials */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>🧱 Materials</h3>
        <NumberInput label="Clay Cost per kg" field="clayCostPerKg" step="0.1" unit="€" />
        <NumberInput label="Waste Factor" field="wasteFactor" min={0} max={100} step="1" unit="%" />
        <NumberInput label="Glaze Cost per Piece" field="glazeCost" step="0.1" unit="€" />
        <NumberInput label="Other Materials (optional)" field="otherMaterials" step="0.1" unit="€" />
      </div>

      {/* Labor */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>⏱️ Labor & Time</h3>

        {timeSuggestions && (
          <div style={{
            marginBottom: '1rem',
            padding: '0.75rem 1rem',
            background: '#eff6ff',
            border: '1px solid #bfdbfe',
            borderRadius: '6px',
            fontSize: '13px',
          }}>
            <div style={{ fontWeight: '600', color: '#1d4ed8', marginBottom: '6px' }}>
              💡 Based on {timeSuggestions.count} saved {formData.pieceName} piece{timeSuggestions.count !== 1 ? 's' : ''}:
            </div>
            <div style={{ color: '#374151', display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span>Wheel: <strong>{timeSuggestions.avgWheel}h</strong></span>
              <span>Trimming: <strong>{timeSuggestions.avgTrimming}h</strong></span>
              <span>Glazing: <strong>{timeSuggestions.avgGlazing}h</strong></span>
              <span>Total: <strong>{timeSuggestions.avgTotal}h</strong></span>
            </div>
            <button
              onClick={applyTimeSuggestions}
              style={{
                background: '#1d4ed8',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                padding: '4px 12px',
                fontSize: '12px',
                cursor: 'pointer',
                fontWeight: '600',
              }}
            >
              Apply averages
            </button>
          </div>
        )}

        <NumberInput label="Wheel Time" field="wheelHours" step="0.25" unit="hours" />
        <NumberInput label="Trimming Time" field="trimmingHours" step="0.25" unit="hours" />
        <NumberInput label="Glazing Time" field="glazingHours" step="0.25" unit="hours" />
        <NumberInput label="Hourly Rate" field="hourlyRate" step="1" unit="€/h" />
        <div style={infoBoxStyle}>
          Total labor time: {(formData.wheelHours + formData.trimmingHours + formData.glazingHours).toFixed(2)} hours
        </div>
      </div>

      {/* Kiln & Energy */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>🔥 Kiln & Energy</h3>
        <NumberInput label="Kiln kWh per Firing" field="kilnKwh" step="0.5" unit="kWh" />
        <NumberInput label="Pieces per Firing" field="piecesPerFiring" min={1} step="1" unit="pieces" />
        <NumberInput label="Electricity Rate" field="electricityRate" step="0.01" unit="€/kWh" />
        <div style={infoBoxStyle}>
          Per-piece kiln cost: €{((formData.kilnKwh * formData.electricityRate) / formData.piecesPerFiring).toFixed(2)}
        </div>
      </div>

      {/* Packaging */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>📦 Packaging</h3>
        <NumberInput label="Tissue/Wrap" field="tissue" step="0.05" unit="€" />
        <NumberInput label="Bubble Wrap" field="bubbleWrap" step="0.05" unit="€" />
        <NumberInput label="Box" field="box" step="0.05" unit="€" />
        <NumberInput label="Stickers/Labels" field="stickers" step="0.05" unit="€" />
        <div style={infoBoxStyle}>
          Total packaging: €{(formData.tissue + formData.bubbleWrap + formData.box + formData.stickers).toFixed(2)}
        </div>
      </div>

      {/* Business Overhead */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>💼 Business Overhead</h3>
        <CheckboxInput label="Include overhead in calculations?" field="includeOverhead" />
        {formData.includeOverhead && (
          <>
            <NumberInput label="Monthly Rent" field="monthlyRent" step="10" unit="€" />
            <NumberInput label="Monthly Utilities" field="utilities" step="10" unit="€" />
            <NumberInput label="Monthly Insurance" field="insurance" step="10" unit="€" />
            <NumberInput label="Platform/Website Fees" field="platformFees" step="10" unit="€" />
            <NumberInput label="Expected Monthly Output" field="expectedMonthlyOutput" min={1} step="1" unit="pieces" />
            <div style={infoBoxStyle}>
              Per-piece overhead: €{((formData.monthlyRent + formData.utilities + formData.insurance + formData.platformFees) / formData.expectedMonthlyOutput).toFixed(2)}
            </div>
          </>
        )}
      </div>

      {/* Profit Strategy */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>💰 Profit Strategy</h3>
        <NumberInput label="Target Profit Margin" field="targetMargin" min={0} max={200} step="5" unit="%" />
        <div style={{
          marginTop: '0.5rem',
          padding: '0.5rem',
          background: '#e8f5e9',
          borderRadius: '4px',
          fontSize: '13px',
          color: '#2e7d32',
        }}>
          💡 40% = Fair artisan pricing, 60-80% = Market competitive, 150%+ = Luxury/Premium
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {/* Save piece */}
        <button
          onClick={handleSave}
          disabled={!canSave}
          style={{
            width: '100%',
            padding: '0.875rem',
            background: savedFeedback
              ? '#10b981'
              : canSave
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : '#d1d5db',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '700',
            cursor: canSave ? 'pointer' : 'not-allowed',
            transition: 'background 0.3s ease',
            boxShadow: canSave ? '0 4px 12px rgba(102,126,234,0.4)' : 'none',
          }}
        >
          {savedFeedback ? '✓ Saved!' : canSave ? '💾 Save Piece' : '💾 Save Piece (calculate first)'}
        </button>

        {/* Studio defaults row */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={handleSaveDefaults}
            style={{
              flex: 1,
              padding: '0.6rem',
              background: defaultsFeedback ? '#10b981' : 'white',
              color: defaultsFeedback ? 'white' : '#374151',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {defaultsFeedback ? '✓ Defaults saved!' : '⚙️ Save as defaults'}
          </button>
          <button
            onClick={handleResetToDefaults}
            style={{
              padding: '0.6rem 0.875rem',
              background: 'white',
              color: '#6b7280',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '13px',
              cursor: 'pointer',
            }}
            title="Clear piece fields, keep your saved studio defaults"
          >
            ↺ New piece
          </button>
        </div>
      </div>
    </div>
  );
}

export default InputForm;
