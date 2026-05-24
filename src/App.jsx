import { useState } from 'react';
import InputForm from './components/InputForm';
import CostBreakdown from './components/CostBreakdown';
import PriceRecommendations from './components/PriceRecommendations';
import ShippingSelector from './components/ShippingSelector';
import SavedPieces from './components/SavedPieces';
import { calculatePiecePrice } from './utils/calculations';
import { getSavedPieces, savePiece, deletePiece } from './utils/storage';
import { saveSettings } from './utils/settings';
import { useWindowWidth } from './hooks/useWindowWidth';
import { getInitialFormData } from './utils/formDefaults';
import { printPriceSheet } from './utils/printSheet';

// Icon button with tooltip on hover
function IconButton({ icon, label, onClick, disabled = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={onClick}
        disabled={disabled}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: 'rgba(255,255,255,0.15)',
          border: '1px solid rgba(255,255,255,0.3)',
          borderRadius: '8px',
          color: 'white',
          fontSize: '18px',
          width: '40px',
          height: '40px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.4 : 1,
          transition: 'background 0.15s',
          ...(hovered && !disabled ? { background: 'rgba(255,255,255,0.28)' } : {}),
        }}
        aria-label={label}
      >
        {icon}
      </button>
      {hovered && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#1f2937',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '6px',
          fontSize: '12px',
          whiteSpace: 'nowrap',
          zIndex: 1000,
          pointerEvents: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        }}>
          {label}
          <div style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0, height: 0,
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderBottom: '5px solid #1f2937',
          }} />
        </div>
      )}
    </div>
  );
}

function App() {
  const initialFormData = getInitialFormData();
  const [calculationResult, setCalculationResult] = useState(() => calculatePiecePrice(initialFormData));
  const [currentFormData, setCurrentFormData] = useState(initialFormData);
  const [savedPieces, setSavedPieces] = useState(() => getSavedPieces());
  const [formKey, setFormKey] = useState(0);
  const width = useWindowWidth();
  const isMobile = width < 900;

  const handleCalculate = (formData) => {
    const result = calculatePiecePrice(formData);
    setCalculationResult(result);
    setCurrentFormData(formData);
  };

  const handleSave = () => {
    if (!currentFormData?.pieceName?.trim()) return;
    const updated = savePiece(currentFormData, calculationResult);
    setSavedPieces(updated);
  };

  const handleReset = () => {
    setFormKey(k => k + 1);
  };

  const handleSaveDefaults = () => {
    if (currentFormData) saveSettings(currentFormData);
  };

  const handleDelete = (id) => {
    const updated = deletePiece(id);
    setSavedPieces(updated);
  };

  const canSave = Boolean(currentFormData?.pieceName?.trim());

  return (
    <div style={{ minHeight: '100vh', padding: isMobile ? '1rem' : '2rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: isMobile ? '1.25rem' : '1.75rem',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}>
          <div style={{ color: 'white' }}>
            <h1 style={{
              fontSize: isMobile ? '1.4rem' : '1.75rem',
              fontWeight: '700',
              margin: 0,
              lineHeight: 1.2,
            }}>
              🎨 Calculadora de preus per a ceràmica
            </h1>
            <p style={{
              fontSize: isMobile ? '0.85rem' : '0.95rem',
              opacity: 0.85,
              margin: '0.25rem 0 0',
            }}>
              Calcula els costos exactes per a ceràmica artesanal
            </p>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <IconButton
              icon="💾"
              label="Guardar peça"
              onClick={handleSave}
              disabled={!canSave}
            />
            <IconButton
              icon="🔄"
              label="Peça nova"
              onClick={handleReset}
            />
            <IconButton
              icon="⚙️"
              label="Guardar com a valors per defecte"
              onClick={handleSaveDefaults}
            />
            <div style={{
              width: '1px',
              height: '28px',
              background: 'rgba(255,255,255,0.3)',
              margin: '0 0.25rem',
            }} />
            <IconButton
              icon="🖨️"
              label="Imprimir full de preus"
              onClick={() => printPriceSheet(currentFormData?.pieceName, calculationResult)}
            />
          </div>
        </div>

        {/* Main content — 55/45 on desktop */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '55fr 45fr',
          gap: isMobile ? '1rem' : '2rem',
          alignItems: 'start',
        }}>
          <InputForm
            key={formKey}
            onCalculate={handleCalculate}
            onSave={handleSave}
            savedPieces={savedPieces}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <CostBreakdown result={calculationResult} />
            <PriceRecommendations result={calculationResult} />
            <ShippingSelector result={calculationResult} />
          </div>
        </div>

        {/* Saved pieces */}
        <SavedPieces pieces={savedPieces} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
