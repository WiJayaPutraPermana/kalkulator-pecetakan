import React, { useState, useMemo, useRef } from 'react';
import Calculator from './components/Calculator';
import LayoutVisualizer from './components/LayoutVisualizer';
import FormulaPanel from './components/FormulaPanel';
import ResultCard from './components/ResultCard';
import ImageUploader from './components/ImageUploader';
import WhatsAppModal from './components/WhatsAppModal';
import './styles.css';

function App() {
  const [state, setState] = useState({
    pieceWidth: '5',
    pieceHeight: '5',
    pieceWidthUnit: 'cm',
    pieceHeightUnit: 'cm',
    paperWidth: '43',
    paperHeight: '29.5',
    kisscut: '0.3',
    diecut: '0.5',
    cutType: 'kisscut'
  });

  // State untuk gambar
  const [uploadedImage, setUploadedImage] = useState(null);
  // State untuk modal WhatsApp
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  
  // Ref untuk capture visualisasi
  const layoutRef = useRef(null);

  const convertToCm = (value, unit) => {
    const numValue = parseFloat(value) || 0;
    return unit === 'mm' ? numValue / 10 : numValue;
  };

  // Gunakan useMemo untuk menghitung hasil hanya ketika state berubah
  const { results, calculation } = useMemo(() => {
    const {
      pieceWidth,
      pieceHeight,
      pieceWidthUnit,
      pieceHeightUnit,
      paperWidth,
      paperHeight,
      kisscut,
      diecut,
      cutType
    } = state;

    const w = convertToCm(pieceWidth, pieceWidthUnit);
    const h = convertToCm(pieceHeight, pieceHeightUnit);
    const pw = parseFloat(paperWidth) || 0;
    const ph = parseFloat(paperHeight) || 0;
    const kiss = parseFloat(kisscut) || 0;
    const die = parseFloat(diecut) || 0;
    const spacing = cutType === 'kisscut' ? kiss : die;

    let piecesX = 0;
    let piecesY = 0;

    if (w > 0 && h > 0 && pw > 0 && ph > 0) {
      piecesX = Math.floor((pw + spacing) / (w + spacing));
      piecesY = Math.floor((ph + spacing) / (h + spacing));
    }

    const total = piecesX * piecesY;

    const results = {
      totalPieces: total,
      piecesX,
      piecesY,
      pieceSizeLabel: `${w.toFixed(2)} × ${h.toFixed(2)} cm`,
      orientationNote: `berdasarkan grid ${piecesX} × ${piecesY}`,
      pieceWidth: w,
      pieceHeight: h
    };

    const calculation = { pw, ph, w, h, spacing, piecesX, piecesY };

    return { results, calculation };
  }, [state]);

  const handleChange = (field, value) => {
    setState(prev => ({ ...prev, [field]: value }));
  };

  const swapPieceSize = () => {
    setState(prev => ({
      ...prev,
      pieceWidth: prev.pieceHeight,
      pieceHeight: prev.pieceWidth,
      pieceWidthUnit: prev.pieceHeightUnit,
      pieceHeightUnit: prev.pieceWidthUnit
    }));
  };

  // Handler untuk upload gambar
  const handleImageUpload = (image) => {
    setUploadedImage(image);
  };

  // Handler untuk hapus gambar
  const handleRemoveImage = () => {
    setUploadedImage(null);
  };

  // Handler langsung share ke WhatsApp
  const handleDirectWhatsAppShare = () => {
    setShowWhatsAppModal(true);
  };

  // Handler untuk tutup modal WhatsApp
  const handleCloseWhatsAppModal = () => {
    setShowWhatsAppModal(false);
    setIsSharing(false);
  };

  return (
    <>
      <main className="page">
        <section className="shell">
          <div className="shell-inner">
            {/* KALKULATOR */}
            <div className="calculator-container">
              <div>
                <header>
                  <div className="tag">
                    <span className="tag-dot"></span>
                    <span>Pembantu tata letak Google Sheets</span>
                  </div>
                  <h1>Penghitung & visualisasi <span>potongan di lembar</span></h1>
                  <p className="subtitle">
                    Atur ukuran potongan, lalu ukuran kertas, lalu jarak dan jenis pemotongan. 
                    Tata letak dan rumus Google Sheets akan diperbarui otomatis.
                  </p>
                </header>

                <Calculator
                  state={state}
                  onChange={handleChange}
                  onSwap={swapPieceSize}
                />

                <ImageUploader
                  onImageUpload={handleImageUpload}
                  onRemoveImage={handleRemoveImage}
                  hasImage={!!uploadedImage}
                />

                <ResultCard results={results} />

                {/* Tombol Kirim ke WhatsApp */}
                <div className="whatsapp-section">
                  <button 
                    className="whatsapp-btn"
                    onClick={handleDirectWhatsAppShare}
                  >
                    📱 Share ke WhatsApp
                  </button>
                  <p className="whatsapp-note">
                    Bagikan hasil visualisasi langsung ke WhatsApp
                  </p>
                </div>
              </div>

              <FormulaPanel state={state} />
            </div>

            {/* VISUALISASI TATA LETAK */}
            <div className="layout-container" aria-label="Visualisasi tata letak potongan di atas kertas">
              <div className="layout-title">
                Visualisasi Tata Letak
                {uploadedImage && (
                  <span className="image-badge">+ Gambar</span>
                )}
              </div>
              <div ref={layoutRef}>
                <LayoutVisualizer 
                  calculation={calculation} 
                  uploadedImage={uploadedImage}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modal WhatsApp */}
      {showWhatsAppModal && (
        <WhatsAppModal
          state={state}
          results={results}
          calculation={calculation}
          uploadedImage={uploadedImage}
          layoutRef={layoutRef}
          onClose={handleCloseWhatsAppModal}
          isSharing={isSharing}
          setIsSharing={setIsSharing}
        />
      )}
    </>
  );
}

export default App;