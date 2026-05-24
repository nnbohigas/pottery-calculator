export function printPriceSheet(pieceName, result) {
  const name = pieceName?.trim() || 'Peça sense nom';
  const { breakdown, prices, weights, shipping } = result;
  const date = new Date().toLocaleDateString('ca-ES', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  const costRows = [
    ['Materials', breakdown.materials],
    ['Treball', breakdown.labor],
    ['Forn / Energia', breakdown.kiln],
    ['Embalatge', breakdown.packaging],
    ['Despeses Generals', breakdown.overhead],
  ].filter(([, v]) => v > 0);

  const html = `<!DOCTYPE html>
<html lang="ca">
<head>
  <meta charset="UTF-8">
  <title>Full de Preus – ${name}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Lora, Georgia, 'Times New Roman', serif;
      color: #1a1a1a;
      background: white;
      padding: 40px;
      max-width: 620px;
      margin: 0 auto;
    }
    h1 { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #888; margin-bottom: 6px; }
    h2 { font-size: 28px; font-weight: 700; color: #1a1a1a; margin-bottom: 4px; }
    .date { font-size: 13px; color: #888; margin-bottom: 32px; }
    .section { margin-bottom: 28px; }
    .section-title {
      font-size: 10px; letter-spacing: 2px; text-transform: uppercase;
      color: #888; border-bottom: 1px solid #e5e7eb;
      padding-bottom: 6px; margin-bottom: 14px;
    }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 6px 0; font-size: 14px; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    .total-row td { font-weight: 700; font-size: 16px; border-top: 1px solid #1a1a1a; padding-top: 10px; margin-top: 4px; }
    .prices-grid {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .price-card {
      border: 1px solid #e5e7eb; border-radius: 8px;
      padding: 14px 16px;
    }
    .price-card.recommended { border-color: #10b981; background: #f0fdf4; }
    .price-label { font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #888; margin-bottom: 4px; }
    .price-desc { font-size: 12px; color: #666; margin-bottom: 8px; }
    .price-value { font-size: 22px; font-weight: 700; color: #1a1a1a; }
    .price-card.recommended .price-value { color: #059669; }
    .recommended-badge {
      display: inline-block; background: #10b981; color: white;
      font-size: 9px; letter-spacing: 1px; text-transform: uppercase;
      padding: 2px 7px; border-radius: 10px; margin-bottom: 6px;
    }
    .shipping-table td { font-size: 13px; }
    .weights-row { display: flex; gap: 24px; }
    .weight-item { font-size: 14px; }
    .weight-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #888; margin-bottom: 2px; }
    .footer {
      margin-top: 36px; padding-top: 16px; border-top: 1px solid #e5e7eb;
      font-size: 11px; color: #aaa; text-align: center; letter-spacing: 1px;
    }
    @media print {
      body { padding: 20px; }
    }
  </style>
</head>
<body>
  <h1>Full de Preus de Ceràmica</h1>
  <h2>${escapeHtml(name)}</h2>
  <div class="date">Generat el ${date}</div>

  <div class="section">
    <div class="section-title">Costos de Producció</div>
    <table>
      <tbody>
        ${costRows.map(([label, val]) => `
          <tr><td>${label}</td><td>€${val.toFixed(2)}</td></tr>
        `).join('')}
        <tr class="total-row"><td>Cost Total</td><td>€${breakdown.totalCost.toFixed(2)}</td></tr>
      </tbody>
    </table>
  </div>

  <div class="section">
    <div class="section-title">Nivells de Preu</div>
    <div class="prices-grid">
      <div class="price-card">
        <div class="price-label">Mínim</div>
        <div class="price-desc">Punt d'equilibri · 0% marge</div>
        <div class="price-value">€${prices.minimumPrice.toFixed(2)}</div>
      </div>
      <div class="price-card recommended">
        <div class="recommended-badge">Recomanat</div>
        <div class="price-label">Just d'Artesà</div>
        <div class="price-desc">40% marge de benefici</div>
        <div class="price-value">€${prices.fairPrice.toFixed(2)}</div>
      </div>
      <div class="price-card">
        <div class="price-label">Mercat</div>
        <div class="price-desc">70% marge de benefici</div>
        <div class="price-value">€${prices.marketPrice.toFixed(2)}</div>
      </div>
      <div class="price-card">
        <div class="price-label">Luxe</div>
        <div class="price-desc">150% marge de benefici</div>
        <div class="price-value">€${prices.luxuryPrice.toFixed(2)}</div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Pes</div>
    <div class="weights-row">
      <div class="weight-item">
        <div class="weight-label">Argila fresca</div>
        <div>${weights.wetWeight} kg</div>
      </div>
      <div class="weight-item">
        <div class="weight-label">Després de la cocció</div>
        <div>${weights.firedWeight} kg</div>
      </div>
      <div class="weight-item">
        <div class="weight-label">Embalat</div>
        <div>${weights.packagedWeight} kg</div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Costos d'Enviament (afegits al preu de venda)</div>
    <table class="shipping-table">
      <tbody>
        <tr><td>🇪🇸 Espanya (2-3 dies)</td><td>€${shipping.spain.toFixed(2)}</td></tr>
        <tr><td>🇪🇺 Unió Europea (5-7 dies)</td><td>€${shipping.eu.toFixed(2)}</td></tr>
        <tr><td>🌍 Internacional (10-14 dies)</td><td>€${shipping.international.toFixed(2)}</td></tr>
      </tbody>
    </table>
  </div>

  <div class="footer">Calculat amb Calculadora de Ceràmica · ${date}</div>

  <script>window.onload = () => { window.print(); }<\/script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=700,height=900');
  if (win) {
    win.document.write(html);
    win.document.close();
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
