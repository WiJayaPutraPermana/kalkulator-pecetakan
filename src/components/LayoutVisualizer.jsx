import React, { useState, useEffect } from 'react';

const MAX_PAPER_DISPLAY_WIDTH = 420;
const MAX_PAPER_DISPLAY_HEIGHT = 300;

const LayoutVisualizer = ({ calculation, uploadedImage }) => {
  const [containerSize, setContainerSize] = useState({ width: 420, height: 300 });

  // Update container size on resize
  useEffect(() => {
    const updateSize = () => {
      const container = document.querySelector('.layout-container');
      if (container) {
        const width = Math.min(420, container.clientWidth - 40);
        setContainerSize({ width, height: 300 });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  if (!calculation) {
    return (
      <>
        <div className="paper" style={{ width: '100%', height: '300px' }}>
          {uploadedImage && (
            <div className="image-preview">
              <img 
                src={uploadedImage} 
                alt="Gambar upload" 
                className="uploaded-image"
              />
            </div>
          )}
        </div>
        <div className="layout-info">Menghitung tata letak...</div>
      </>
    );
  }

  const { pw, ph, w, h, spacing, piecesX, piecesY } = calculation;

  const renderPieces = () => {
    // Calculate scale based on available container space
    const scaleX = containerSize.width / pw;
    const scaleY = containerSize.height / ph;
    const scale = Math.min(scaleX, scaleY);

    const displayPaperW = pw * scale;
    const displayPaperH = ph * scale;

    if (piecesX === 0 || piecesY === 0) {
      return (
        <>
          <div
            className="paper"
            style={{
              width: `${displayPaperW}px`,
              height: `${displayPaperH}px`,
              margin: '0 auto'
            }}
          >
            {uploadedImage && (
              <div className="image-preview">
                <img 
                  src={uploadedImage} 
                  alt="Gambar upload" 
                  className="uploaded-image"
                />
              </div>
            )}
          </div>
          <div className="layout-info">
            Tidak ada potongan yang muat dengan dimensi saat ini.
          </div>
        </>
      );
    }

    const pieces = [];
    const pieceWidth = w * scale;
    const pieceHeight = h * scale;
    const spacingScaled = spacing * scale;

    // Create pieces with image inside each piece
    for (let row = 0; row < piecesY; row++) {
      for (let col = 0; col < piecesX; col++) {
        const x = col * (pieceWidth + spacingScaled);
        const y = row * (pieceHeight + spacingScaled);
        
        // Pastikan potongan tidak keluar dari area kertas
        if (x + pieceWidth <= displayPaperW && y + pieceHeight <= displayPaperH) {
          pieces.push(
            <div
              key={`${row}-${col}`}
              className="piece"
              style={{
                width: `${pieceWidth}px`,
                height: `${pieceHeight}px`,
                left: `${x}px`,
                top: `${y}px`,
                position: 'absolute',
                overflow: 'hidden'
              }}
              title={`Potongan ${col + 1}, ${row + 1}\nUkuran: ${w.toFixed(2)} × ${h.toFixed(2)} cm`}
            >
              {/* Border/outline untuk kotak */}
              <div className="piece-border"></div>
              
              {/* Gambar di dalam kotak kecil */}
              {uploadedImage && (
                <div 
                  className="piece-image-container"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    padding: '2px'
                  }}
                >
                  <img 
                    src={uploadedImage} 
                    alt="Gambar potongan" 
                    className="piece-image"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: '2px'
                    }}
                  />
                </div>
              )}
            </div>
          );
        }
      }
    }

    return (
      <>
        <div
          className="paper"
          style={{
            width: `${displayPaperW}px`,
            height: `${displayPaperH}px`,
            margin: '0 auto',
            position: 'relative',
            backgroundColor: 'var(--bg-alt)'
          }}
        >
          {pieces}
        </div>
        <div className="layout-info">
          Tata letak diskalakan {scale.toFixed(2)}× untuk kertas {pw} × {ph} cm.
          {uploadedImage && ' Gambar ditampilkan di setiap kotak potongan.'}
        </div>
      </>
    );
  };

  return renderPieces();
};

export default LayoutVisualizer;