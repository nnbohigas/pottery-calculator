import { useState } from 'react';

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('ca-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function exportCSV(pieces) {
  const headers = [
    'Nom', 'Data Guardada',
    'Materials (€)', 'Treball (€)', 'Forn (€)', 'Embalatge (€)', 'Despeses Generals (€)', 'Cost Total (€)',
    'Preu Mínim (€)', 'Preu Just (€)', 'Preu Mercat (€)', 'Preu Luxe (€)',
    'Hores de Treball', 'Hores de Torn', 'Hores de Refinat', 'Hores d\'Esmaltat',
    'Pes Fresc (kg)', 'Pes Cuit (kg)',
  ];

  const rows = pieces.map(p => [
    `"${p.name.replace(/"/g, '""')}"`,
    `"${formatDate(p.savedAt)}"`,
    p.result.breakdown.materials.toFixed(2),
    p.result.breakdown.labor.toFixed(2),
    p.result.breakdown.kiln.toFixed(2),
    p.result.breakdown.packaging.toFixed(2),
    p.result.breakdown.overhead.toFixed(2),
    p.result.breakdown.totalCost.toFixed(2),
    p.result.prices.minimumPrice.toFixed(2),
    p.result.prices.fairPrice.toFixed(2),
    p.result.prices.marketPrice.toFixed(2),
    p.result.prices.luxuryPrice.toFixed(2),
    p.result.laborHours,
    p.inputs.wheelHours,
    p.inputs.trimmingHours,
    p.inputs.glazingHours,
    p.result.weights.wetWeight,
    p.result.weights.firedWeight,
  ]);

  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `peces-ceramica-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function buildAnalytics(pieces) {
  const groups = {};
  for (const p of pieces) {
    const key = p.name.toLowerCase().trim();
    if (!groups[key]) groups[key] = { displayName: p.name, pieces: [] };
    groups[key].pieces.push(p);
  }

  return Object.values(groups).map(({ displayName, pieces: ps }) => {
    const count = ps.length;
    const avg = (fn) => parseFloat((ps.reduce((s, p) => s + fn(p), 0) / count).toFixed(2));
    return {
      name: displayName,
      count,
      avgCost: avg(p => p.result.breakdown.totalCost),
      avgFairPrice: avg(p => p.result.prices.fairPrice),
      avgLaborHours: avg(p => p.result.laborHours),
      avgWheel: avg(p => p.inputs.wheelHours),
      avgTrimming: avg(p => p.inputs.trimmingHours),
      avgGlazing: avg(p => p.inputs.glazingHours),
      avgMargin: parseFloat(
        (ps.reduce((s, p) => {
          const profit = p.result.prices.fairPrice - p.result.breakdown.totalCost;
          return s + (profit / p.result.breakdown.totalCost) * 100;
        }, 0) / count).toFixed(1)
      ),
    };
  }).sort((a, b) => b.count - a.count);
}

function PieceRow({ piece, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const { result } = piece;

  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      overflow: 'hidden',
      marginBottom: '0.75rem',
    }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto auto auto auto',
          alignItems: 'center',
          gap: '1rem',
          padding: '0.875rem 1rem',
          background: 'white',
          cursor: 'pointer',
        }}
        onClick={() => setExpanded(e => !e)}
      >
        <div>
          <div style={{ fontWeight: '600', color: '#333', fontSize: '15px' }}>{piece.name}</div>
          <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>{formatDate(piece.savedAt)}</div>
        </div>
        <ColStat label="Cost" value={`€${result.breakdown.totalCost.toFixed(2)}`} color="#8b5cf6" />
        <ColStat label="Preu just" value={`€${result.prices.fairPrice.toFixed(2)}`} color="#10b981" />
        <ColStat label="Treball" value={`${result.laborHours}h`} color="#555" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '12px', color: '#9ca3af' }}>{expanded ? '▲' : '▼'}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(piece.id); }}
            style={{
              background: '#fee2e2',
              color: '#dc2626',
              border: 'none',
              borderRadius: '4px',
              padding: '4px 8px',
              fontSize: '12px',
              cursor: 'pointer',
              fontWeight: '600',
            }}
          >
            Eliminar
          </button>
        </div>
      </div>

      {expanded && (
        <div style={{
          borderTop: '1px solid #f3f4f6',
          padding: '1rem',
          background: '#fafafa',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '0.75rem',
          fontSize: '13px',
        }}>
          <Detail label="Materials" value={`€${result.breakdown.materials.toFixed(2)}`} />
          <Detail label="Treball" value={`€${result.breakdown.labor.toFixed(2)}`} />
          <Detail label="Forn" value={`€${result.breakdown.kiln.toFixed(2)}`} />
          <Detail label="Embalatge" value={`€${result.breakdown.packaging.toFixed(2)}`} />
          <Detail label="Despeses generals" value={`€${result.breakdown.overhead.toFixed(2)}`} />
          <Detail label="Pes fresc" value={`${result.weights.wetWeight} kg`} />
          <Detail label="Pes cuit" value={`${result.weights.firedWeight} kg`} />
          <Detail label="Temps de torn" value={`${piece.inputs.wheelHours}h`} />
          <Detail label="Temps de refinat" value={`${piece.inputs.trimmingHours}h`} />
          <Detail label="Temps d'esmaltat" value={`${piece.inputs.glazingHours}h`} />
          <Detail label="Preu mínim" value={`€${result.prices.minimumPrice.toFixed(2)}`} />
          <Detail label="Preu de mercat" value={`€${result.prices.marketPrice.toFixed(2)}`} />
        </div>
      )}
    </div>
  );
}

function ColStat({ label, value, color }) {
  return (
    <div style={{ textAlign: 'right' }}>
      <div style={{ fontSize: '11px', color: '#9ca3af' }}>{label}</div>
      <div style={{ fontWeight: '700', color: color || '#333', fontSize: '15px' }}>{value}</div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <div style={{ color: '#9ca3af', marginBottom: '2px' }}>{label}</div>
      <div style={{ fontWeight: '600', color: '#374151' }}>{value}</div>
    </div>
  );
}

function AnalyticsView({ pieces }) {
  const groups = buildAnalytics(pieces);

  if (groups.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af', fontSize: '14px' }}>
        Guarda diverses peces amb el mateix nom per veure l'analítica.
      </div>
    );
  }

  const thStyle = {
    padding: '0.5rem 0.75rem',
    textAlign: 'left',
    fontSize: '12px',
    fontWeight: '600',
    color: '#6b7280',
    borderBottom: '1px solid #e5e7eb',
    whiteSpace: 'nowrap',
  };
  const tdStyle = {
    padding: '0.625rem 0.75rem',
    fontSize: '13px',
    color: '#374151',
    borderBottom: '1px solid #f3f4f6',
  };

  return (
    <div>
      <p style={{ fontSize: '13px', color: '#9ca3af', margin: '0 0 1rem' }}>
        Mitjanes agrupades per nom de peça de totes les entrades guardades.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ background: '#f9fafb' }}>
              <th style={thStyle}>Tipus de peça</th>
              <th style={{ ...thStyle, textAlign: 'center' }}>#</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Cost mitjà</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Preu just mitjà</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Marge mitjà</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Treball mitjà</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Torn</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Refinat</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Esmaltat</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <tr key={g.name} style={{ background: 'white' }}>
                <td style={{ ...tdStyle, fontWeight: '600', color: '#111' }}>{g.name}</td>
                <td style={{ ...tdStyle, textAlign: 'center' }}>
                  <span style={{
                    background: '#ede9fe', color: '#7c3aed',
                    borderRadius: '12px', padding: '1px 8px',
                    fontSize: '12px', fontWeight: '600',
                  }}>{g.count}</span>
                </td>
                <td style={{ ...tdStyle, textAlign: 'right', color: '#8b5cf6', fontWeight: '600' }}>€{g.avgCost}</td>
                <td style={{ ...tdStyle, textAlign: 'right', color: '#10b981', fontWeight: '600' }}>€{g.avgFairPrice}</td>
                <td style={{ ...tdStyle, textAlign: 'right' }}>{g.avgMargin}%</td>
                <td style={{ ...tdStyle, textAlign: 'right', fontWeight: '600' }}>{g.avgLaborHours}h</td>
                <td style={{ ...tdStyle, textAlign: 'right', color: '#6b7280' }}>{g.avgWheel}h</td>
                <td style={{ ...tdStyle, textAlign: 'right', color: '#6b7280' }}>{g.avgTrimming}h</td>
                <td style={{ ...tdStyle, textAlign: 'right', color: '#6b7280' }}>{g.avgGlazing}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SavedPieces({ pieces, onDelete }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('pieces');

  const sectionStyle = {
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    marginTop: '2rem',
  };

  const tabStyle = (active) => ({
    padding: '0.5rem 1rem',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    background: 'none',
    color: active ? '#7c3aed' : '#6b7280',
    borderBottom: active ? '2px solid #7c3aed' : '2px solid transparent',
    transition: 'all 0.15s ease',
  });

  return (
    <div style={sectionStyle}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1.25rem 1.5rem',
          cursor: 'pointer',
          borderBottom: collapsed ? 'none' : '1px solid #f3f4f6',
        }}
        onClick={() => setCollapsed(c => !c)}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '700', color: '#333' }}>
            💾 Peces Guardades
          </h2>
          {pieces.length > 0 && (
            <span style={{
              background: '#ede9fe', color: '#7c3aed',
              borderRadius: '12px', padding: '2px 10px',
              fontSize: '13px', fontWeight: '600',
            }}>
              {pieces.length}
            </span>
          )}
        </div>
        <span style={{ color: '#9ca3af', fontSize: '14px' }}>{collapsed ? '▼ Mostrar' : '▲ Amagar'}</span>
      </div>

      {!collapsed && (
        <div style={{ padding: '0 1.5rem 1.5rem' }}>
          {pieces.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af', fontSize: '14px' }}>
              Encara no hi ha peces guardades. Calcula una peça i fes clic a "Guardar Peça" per començar.
            </div>
          ) : (
            <>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '1.25rem',
              }}>
                <div style={{ display: 'flex' }}>
                  <button style={tabStyle(activeTab === 'pieces')} onClick={(e) => { e.stopPropagation(); setActiveTab('pieces'); }}>
                    Peces
                  </button>
                  <button style={tabStyle(activeTab === 'analytics')} onClick={(e) => { e.stopPropagation(); setActiveTab('analytics'); }}>
                    Analítica
                  </button>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); exportCSV(pieces); }}
                  style={{
                    padding: '0.4rem 0.875rem',
                    background: 'white',
                    color: '#374151',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  ↓ Exportar CSV
                </button>
              </div>

              {activeTab === 'pieces' && (
                <>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '1rem',
                    marginBottom: '1.25rem',
                    padding: '1rem',
                    background: '#f9fafb',
                    borderRadius: '8px',
                  }}>
                    <StatCard label="Total de peces" value={pieces.length} />
                    <StatCard label="Cost total mitjà" value={`€${(pieces.reduce((s, p) => s + p.result.breakdown.totalCost, 0) / pieces.length).toFixed(2)}`} />
                    <StatCard label="Preu just mitjà" value={`€${(pieces.reduce((s, p) => s + p.result.prices.fairPrice, 0) / pieces.length).toFixed(2)}`} />
                    <StatCard label="Treball mitjà" value={`${(pieces.reduce((s, p) => s + p.result.laborHours, 0) / pieces.length).toFixed(2)}h`} />
                  </div>

                  {pieces.map(piece => (
                    <PieceRow key={piece.id} piece={piece} onDelete={onDelete} />
                  ))}
                </>
              )}

              {activeTab === 'analytics' && <AnalyticsView pieces={pieces} />}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '4px' }}>{label}</div>
      <div style={{ fontSize: '18px', fontWeight: '700', color: '#374151' }}>{value}</div>
    </div>
  );
}

export default SavedPieces;
