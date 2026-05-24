import { useState } from 'react';
import InputForm from './components/InputForm';
import CostBreakdown from './components/CostBreakdown';
import PriceRecommendations from './components/PriceRecommendations';
import ShippingSelector from './components/ShippingSelector';
import SavedPieces from './components/SavedPieces';
import { calculatePiecePrice } from './utils/calculations';
import { getSavedPieces, savePiece, deletePiece } from './utils/storage';
import { useWindowWidth } from './hooks/useWindowWidth';

function App() {
  const [calculationResult, setCalculationResult] = useState(null);
  const [currentFormData, setCurrentFormData] = useState(null);
  const [savedPieces, setSavedPieces] = useState(() => getSavedPieces());
  const width = useWindowWidth();
  const isMobile = width < 900;

  const handleCalculate = (formData) => {
    const result = calculatePiecePrice(formData);
    setCalculationResult(result);
    setCurrentFormData(formData);
  };

  const handleSave = (formData) => {
    if (!calculationResult) return;
    const updated = savePiece(formData, calculationResult);
    setSavedPieces(updated);
  };

  const handleDelete = (id) => {
    const updated = deletePiece(id);
    setSavedPieces(updated);
  };

  const gridColumns = () => {
    if (isMobile) return '1fr';
    return calculationResult ? '460px 1fr' : '1fr';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: isMobile ? '1rem' : '2rem',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: isMobile ? '1.25rem' : '2rem',
          color: 'white',
        }}>
          <h1 style={{
            fontSize: isMobile ? '1.75rem' : '2.5rem',
            marginBottom: '0.5rem',
            fontWeight: '700',
          }}>
            🎨 Pottery Pricing Calculator
          </h1>
          <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', opacity: 0.9 }}>
            Calculate accurate costs for handmade ceramics
          </p>
        </div>

        {/* Main Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: gridColumns(),
          gap: isMobile ? '1rem' : '2rem',
          alignItems: 'start',
        }}>
          <InputForm
            onCalculate={handleCalculate}
            onSave={handleSave}
            canSave={calculationResult !== null}
            savedPieces={savedPieces}
          />

          {calculationResult && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <CostBreakdown result={calculationResult} />
              <PriceRecommendations
                result={calculationResult}
                pieceName={currentFormData?.pieceName}
              />
              <ShippingSelector result={calculationResult} />
            </div>
          )}
        </div>

        {/* Saved Pieces */}
        <SavedPieces pieces={savedPieces} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
