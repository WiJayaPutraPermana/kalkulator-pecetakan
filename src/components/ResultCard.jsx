import React from 'react';

const ResultCard = ({ results }) => {
  return (
    <div className="result-card" aria-live="polite">
      <div className="result-label">Total potongan per lembar</div>
      <div className="result-main">
        <div className="result-value">{results.totalPieces}</div>
        <div className="result-sub">{results.orientationNote}</div>
      </div>
      <div className="result-breakdown">
        <div className="chip">
          <span>Horizontal</span>
          <strong>{results.piecesX}</strong>
        </div>
        <div className="chip">
          <span>Vertikal</span>
          <strong>{results.piecesY}</strong>
        </div>
        <div className="chip">
          <span>Potongan</span>
          <strong>{results.pieceSizeLabel}</strong>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;