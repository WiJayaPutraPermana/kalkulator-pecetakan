import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';

const WhatsAppModal = ({ state, results, calculation, uploadedImage, layoutRef, onClose, isSharing, setIsSharing }) => {
  const [previewImage, setPreviewImage] = useState(null);
  const [shareError, setShareError] = useState(null);
  const previewRef = useRef(null);

  const generateShareImage = async () => {
    setIsSharing(true);
    setShareError(null);
    
    try {
      // Buat canvas untuk gambar hasil akhir
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Ukuran gambar (landscape untuk WhatsApp)
      canvas.width = 1200;
      canvas.height = 900;
      
      // Background
      ctx.fillStyle = '#f0f4ff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Header dengan gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0, '#3b82f6');
      gradient.addColorStop(1, '#2563eb');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, 120);
      
      // Judul
      ctx.fillStyle = 'white';
      ctx.font = 'bold 32px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HASIL PERHITUNGAN TATA LETAK', canvas.width / 2, 60);
      
      ctx.font = '20px "IBM Plex Sans", sans-serif';
      ctx.fillText('Kalkulator Potongan Lembar', canvas.width / 2, 95);
      
      // Data section
      let yPos = 180;
      
      // Data kiri
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 20px "IBM Plex Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('📏 UKURAN POTONGAN', 80, yPos);
      
      ctx.font = '18px "IBM Plex Sans", sans-serif';
      ctx.fillText(`• Lebar: ${state.pieceWidth} ${state.pieceWidthUnit}`, 100, yPos + 35);
      ctx.fillText(`• Tinggi: ${state.pieceHeight} ${state.pieceHeightUnit}`, 100, yPos + 65);
      ctx.fillText(`• Total: ${results.pieceSizeLabel}`, 100, yPos + 95);
      
      // Data kanan
      ctx.font = 'bold 20px "IBM Plex Sans", sans-serif';
      ctx.fillText('✂️ JENIS PEMOTONGAN', 600, yPos);
      
      ctx.font = '18px "IBM Plex Sans", sans-serif';
      ctx.fillText(`• ${state.cutType === 'kisscut' ? 'Kisscut' : 'Diecut'}`, 620, yPos + 35);
      ctx.fillText(`• Jarak: ${state.cutType === 'kisscut' ? state.kisscut : state.diecut} cm`, 620, yPos + 65);
      
      ctx.font = 'bold 20px "IBM Plex Sans", sans-serif';
      ctx.fillText('📄 HASIL PERHITUNGAN', 600, yPos + 110);
      
      ctx.font = '18px "IBM Plex Sans", sans-serif';
      ctx.fillText(`• Total: ${results.totalPieces} potongan`, 620, yPos + 145);
      ctx.fillText(`• Grid: ${results.piecesX} × ${results.piecesY}`, 620, yPos + 175);
      ctx.fillText(`• Kertas: ${state.paperWidth} × ${state.paperHeight} cm`, 620, yPos + 205);
      
      // Garis pemisah
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(50, 350);
      ctx.lineTo(canvas.width - 50, 350);
      ctx.stroke();
      
      // Capture layout visualisasi
      if (layoutRef.current) {
        try {
          const layoutCanvas = await html2canvas(layoutRef.current, {
            backgroundColor: 'transparent',
            scale: 1.5,
            useCORS: true,
            logging: false
          });
          
          // Hitung ukuran untuk visualisasi
          const layoutWidth = 500;
          const layoutHeight = 300;
          const layoutX = (canvas.width - layoutWidth) / 2;
          const layoutY = 400;
          
          // Gambar layout
          ctx.drawImage(layoutCanvas, layoutX, layoutY, layoutWidth, layoutHeight);
          
          // Border untuk layout
          ctx.strokeStyle = '#3b82f6';
          ctx.lineWidth = 2;
          ctx.strokeRect(layoutX - 5, layoutY - 5, layoutWidth + 10, layoutHeight + 10);
          
          // Label visualisasi
          ctx.fillStyle = '#64748b';
          ctx.font = '16px "IBM Plex Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Visualisasi Tata Letak', canvas.width / 2, layoutY + layoutHeight + 30);
          
          // Footer
          ctx.fillStyle = '#64748b';
          ctx.font = '14px "IBM Plex Sans", sans-serif';
          ctx.fillText('Dibuat dengan Kalkulator Tata Letak', canvas.width / 2, canvas.height - 30);
          ctx.fillText(new Date().toLocaleDateString('id-ID'), canvas.width / 2, canvas.height - 10);
          
        } catch (layoutError) {
          console.warn('Gagal capture layout, menggunakan fallback');
          // Fallback rectangle jika gagal capture
          ctx.fillStyle = '#dbeafe';
          ctx.fillRect(canvas.width / 2 - 250, 400, 500, 300);
          
          ctx.fillStyle = '#3b82f6';
          ctx.font = '24px "IBM Plex Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Visualisasi Tata Letak', canvas.width / 2, 500);
          
          ctx.fillStyle = '#64748b';
          ctx.font = '18px "IBM Plex Sans", sans-serif';
          ctx.fillText(`${results.totalPieces} potongan`, canvas.width / 2, 550);
          ctx.fillText(`Grid ${results.piecesX} × ${results.piecesY}`, canvas.width / 2, 580);
        }
      }
      
      // Convert to data URL
      const imageData = canvas.toDataURL('image/png');
      setPreviewImage(imageData);
      
      // Langsung share setelah generate
      await shareToWhatsApp(imageData);
      
    } catch (error) {
      console.error('Error generating share image:', error);
      setShareError('Gagal membuat gambar untuk dibagikan');
    } finally {
      setIsSharing(false);
    }
  };

  const shareToWhatsApp = async (imageData) => {
    try {
      // Convert base64 to blob
      const blob = await (await fetch(imageData)).blob();
      const file = new File([blob], 'tata-letak.png', { type: 'image/png' });
      
      // Cek apakah Web Share API didukung (mobile)
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Hasil Perhitungan Tata Letak',
          text: `📏 Ukuran: ${state.pieceWidth}${state.pieceWidthUnit} × ${state.pieceHeight}${state.pieceHeightUnit}\n✂️ ${state.cutType === 'kisscut' ? 'Kisscut' : 'Diecut'}\n📄 Total: ${results.totalPieces} potongan\n\nDibuat dengan Kalkulator Tata Letak`,
        });
        onClose(); // Tutup modal setelah berhasil share
        return;
      }
      
      // Untuk desktop: buka WhatsApp Web dengan image
      const whatsappUrl = `https://web.whatsapp.com/`;
      window.open(whatsappUrl, '_blank');
      
      // Tampilkan instruksi untuk upload gambar
      setTimeout(() => {
        if (window.confirm(
          'Buka WhatsApp Web terlebih dahulu\n\n' +
          'Setelah WhatsApp Web terbuka:\n' +
          '1. Pilih kontak atau grup\n' +
          '2. Klik ikon clip (lampirkan)\n' +
          '3. Pilih "Dokumen"\n' +
          '4. Pilih file yang sudah didownload\n\n' +
          'Download gambar sekarang?'
        )) {
          // Download gambar
          const link = document.createElement('a');
          link.href = imageData;
          link.download = `tata-letak-${Date.now()}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      }, 1500);
      
    } catch (error) {
      console.error('Error sharing to WhatsApp:', error);
      
      // Fallback: download saja
      if (window.confirm('Gagal membuka WhatsApp. Download gambar saja?')) {
        const link = document.createElement('a');
        link.href = imageData;
        link.download = `tata-letak-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  };

  const handleShareClick = async () => {
    if (previewImage) {
      await shareToWhatsApp(previewImage);
    } else {
      await generateShareImage();
    }
  };

  return (
    <div className="whatsapp-modal-overlay">
      <div className="whatsapp-modal">
        <div className="modal-header">
          <h3>📱 Bagikan ke WhatsApp</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-content">
          {/* Preview Data */}
          <div className="data-preview">
            <h4>Data yang akan dibagikan:</h4>
            <div className="preview-grid">
              <div className="preview-item">
                <span className="preview-label">Ukuran Potongan:</span>
                <span className="preview-value">{state.pieceWidth} {state.pieceWidthUnit} × {state.pieceHeight} {state.pieceHeightUnit}</span>
              </div>
              <div className="preview-item">
                <span className="preview-label">Jenis Pemotongan:</span>
                <span className="preview-value">{state.cutType === 'kisscut' ? 'Kisscut' : 'Diecut'}</span>
              </div>
              <div className="preview-item">
                <span className="preview-label">Total Potongan:</span>
                <span className="preview-value">{results.totalPieces} buah ({results.piecesX} × {results.piecesY})</span>
              </div>
              {uploadedImage && (
                <div className="preview-item">
                  <span className="preview-label">Gambar:</span>
                  <span className="preview-value">✓ Termasuk</span>
                </div>
              )}
            </div>
          </div>

          {/* Preview Image */}
          <div className="preview-section">
            <div className="image-preview-container" ref={previewRef}>
              <h4>Preview Gambar:</h4>
              {previewImage ? (
                <div className="image-wrapper">
                  <img 
                    src={previewImage} 
                    alt="Preview untuk WhatsApp" 
                    className="preview-image"
                  />
                  <p className="image-note">
                    Gambar akan langsung dibagikan ke WhatsApp
                  </p>
                </div>
              ) : (
                <div className="placeholder-preview">
                  <div className="placeholder-icon">🖼️</div>
                  <p>Gambar akan dibuat otomatis dengan semua data dan visualisasi</p>
                </div>
              )}
              
              {shareError && (
                <div className="error-message">
                  ⚠️ {shareError}
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="info-box">
            <p>📱 <strong>Untuk Mobile:</strong> Akan langsung terbuka aplikasi WhatsApp</p>
            <p>💻 <strong>Untuk Desktop:</strong> Buka WhatsApp Web, lalu upload gambar yang didownload</p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            Batal
          </button>
          <button 
            className="share-btn"
            onClick={handleShareClick}
            disabled={isSharing}
          >
            {isSharing ? (
              <>
                <span className="spinner"></span>
                Membuat gambar...
              </>
            ) : previewImage ? (
              '📤 Bagikan Sekarang'
            ) : (
              '🖼️ Buat & Bagikan'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppModal;