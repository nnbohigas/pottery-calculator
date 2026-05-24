import { useState } from 'react';
import { Save, Renew, Settings, Printer } from '@carbon/icons-react';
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
          background: hovered && !disabled ? '#FCEADB' : 'white',
          border: '1px solid #EBE7DD',
          borderRadius: '8px',
          color: disabled ? '#C5BFB8' : '#2B2A28',
          fontSize: '17px',
          width: '40px',
          height: '40px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s, border-color 0.2s',
          boxShadow: '0 1px 2px rgba(43,42,40,0.06)',
          flexShrink: 0,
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
          background: '#2B2A28',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '6px',
          fontSize: '12px',
          whiteSpace: 'nowrap',
          zIndex: 1000,
          pointerEvents: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          fontFamily: "'Inter', system-ui, sans-serif",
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
            borderBottom: '5px solid #2B2A28',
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

  const handleReset = () => setFormKey(k => k + 1);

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
          marginBottom: isMobile ? '1.5rem' : '2rem',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}>
          <div>
            <h1 style={{
              fontFamily: 'Lora, Georgia, serif',
              fontSize: isMobile ? '1.5rem' : '2rem',
              fontWeight: '400',
              color: '#2B2A28',
              lineHeight: 1.3,
              letterSpacing: '-0.5px',
              margin: 0,
            }}>
              Calculadora de preus per a ceràmica
            </h1>
            <p style={{
              fontSize: '0.9rem',
              color: '#6B6763',
              margin: '0.25rem 0 0',
            }}>
              Calcula els costos exactes per a ceràmica artesanal
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <IconButton icon={<Save size={18} />} label="Guardar peça" onClick={handleSave} disabled={!canSave} />
            <IconButton icon={<Renew size={18} />} label="Peça nova" onClick={handleReset} />
            <IconButton icon={<Settings size={18} />} label="Guardar com a valors per defecte" onClick={handleSaveDefaults} />
            <div style={{ width: '1px', height: '24px', background: '#EBE7DD', margin: '0 0.125rem' }} />
            <IconButton icon={<Printer size={18} />} label="Imprimir full de preus" onClick={() => printPriceSheet(currentFormData?.pieceName, calculationResult)} />
          </div>
        </div>

        {/* Main content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '55fr 45fr',
          gap: isMobile ? '1rem' : '1.75rem',
          alignItems: 'start',
        }}>
          <InputForm
            key={formKey}
            onCalculate={handleCalculate}
            onSave={handleSave}
            savedPieces={savedPieces}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <CostBreakdown result={calculationResult} />
            <PriceRecommendations result={calculationResult} />
            <ShippingSelector result={calculationResult} />
          </div>
        </div>

        <SavedPieces pieces={savedPieces} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
