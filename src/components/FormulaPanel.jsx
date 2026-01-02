import React, { useState } from 'react';

const FormulaPanel = ({ state }) => {
  const [copyStatus, setCopyStatus] = useState(false);

  const getFormula = () => {
    const cutType = state.cutType;
    const rowNumber = cutType === 'kisscut' ? 5 : 6;
    return `=INT((A3 + A${rowNumber}) / (A1 + A${rowNumber})) * INT((A4 + A${rowNumber}) / (A2 + A${rowNumber}))`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getFormula());
      setCopyStatus(true);
      setTimeout(() => setCopyStatus(false), 1500);
    } catch (err) {
      console.error('Gagal menyalin teks:', err);
    }
  };

  return (
    <div className="code-panel">
      <div className="code-header">
        <div className="code-title">Rumus Google Sheets</div>
        <button className="btn-copy" onClick={handleCopy} type="button">
          Salin rumus
        </button>
      </div>
      <p className="code-note">
        Tempel rumus ini ke sel Google Sheets Anda (misalnya A7). Untuk lokal Indonesia ganti koma <code>,</code> dengan titik koma <code>;</code>.
      </p>
      <pre><code>{getFormula()}</code></pre>
      <div className={`copy-status ${copyStatus ? 'visible' : ''}`}>
        Rumus berhasil disalin ke clipboard
      </div>
    </div>
  );
};

export default FormulaPanel;