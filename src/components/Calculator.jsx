import React from 'react';
import FieldGroup from './FieldGroup';

const Calculator = ({ state, onChange, onSwap }) => {
  const handleInputChange = (field, e) => {
    onChange(field, e.target.value);
  };

  const handleSelectChange = (field, e) => {
    onChange(field, e.target.value);
  };

  // Atribut untuk field yang read-only (hanya ukuran kertas dan jarak)
  const readonlyProps = {
    readOnly: true,
    style: { backgroundColor: '#f5f5f5', cursor: 'not-allowed' }
  };

  return (
    <>
      {/* 1: UKURAN POTONGAN (EDITABLE) */}
      <FieldGroup label="Ukuran Potongan">
        <div className="row-3">
          <div className="field">
            <label htmlFor="pieceWidth">Lebar</label>
            <div className="field-row">
              <input
                id="pieceWidth"
                type="number"
                min="0.1"
                step="0.1"
                value={state.pieceWidth}
                onChange={(e) => handleInputChange('pieceWidth', e)}
              />
              <select
                id="pieceWidthUnit"
                className="unit-select"
                value={state.pieceWidthUnit}
                onChange={(e) => handleSelectChange('pieceWidthUnit', e)}
              >
                <option value="cm">cm</option>
                <option value="mm">mm</option>
              </select>
            </div>
          </div>

          <button className="swap-button" type="button" onClick={onSwap} title="Tukar lebar dan tinggi">
            ⇄
          </button>

          <div className="field">
            <label htmlFor="pieceHeight">Tinggi</label>
            <div className="field-row">
              <input
                id="pieceHeight"
                type="number"
                min="0.1"
                step="0.1"
                value={state.pieceHeight}
                onChange={(e) => handleInputChange('pieceHeight', e)}
              />
              <select
                id="pieceHeightUnit"
                className="unit-select"
                value={state.pieceHeightUnit}
                onChange={(e) => handleSelectChange('pieceHeightUnit', e)}
              >
                <option value="cm">cm</option>
                <option value="mm">mm</option>
              </select>
            </div>
          </div>
        </div>
      </FieldGroup>

      {/* 2: UKURAN KERTAS (READ-ONLY) */}
      <FieldGroup label="Ukuran Kertas">
        <div className="row-2">
          <div className="field">
            <label htmlFor="paperWidth">Lebar kertas</label>
            <div className="field-row">
              <input
                id="paperWidth"
                type="number"
                min="1"
                step="0.1"
                value={state.paperWidth}
                {...readonlyProps}
              />
              <span className="unit">cm</span>
            </div>
          </div>
          <div className="field">
            <label htmlFor="paperHeight">Tinggi kertas</label>
            <div className="field-row">
              <input
                id="paperHeight"
                type="number"
                min="1"
                step="0.1"
                value={state.paperHeight}
                {...readonlyProps}
              />
              <span className="unit">cm</span>
            </div>
          </div>
        </div>
      </FieldGroup>

      {/* 3: JARAK PEMOTONGAN (READ-ONLY) */}
      <FieldGroup label="Jarak Pemotongan">
        <div className="row-2">
          <div className="field">
            <label htmlFor="kisscut">Jarak kisscut</label>
            <div className="field-row">
              <input
                id="kisscut"
                type="number"
                min="0"
                step="0.1"
                value={state.kisscut}
                {...readonlyProps}
              />
              <span className="unit">cm</span>
            </div>
          </div>
          <div className="field">
            <label htmlFor="diecut">Jarak diecut</label>
            <div className="field-row">
              <input
                id="diecut"
                type="number"
                min="0"
                step="0.1"
                value={state.diecut}
                {...readonlyProps}
              />
              <span className="unit">cm</span>
            </div>
          </div>
        </div>
      </FieldGroup>

      {/* 4: JENIS PEMOTONGAN (EDITABLE) */}
      <FieldGroup label="Jenis Pemotongan">
        <div className="row-2">
          <div className="field">
            <label htmlFor="cutType">Pilih jenis</label>
            <select
              id="cutType"
              value={state.cutType}
              onChange={(e) => handleSelectChange('cutType', e)}
            >
              <option value="kisscut">Kisscut</option>
              <option value="diecut">Diecut</option>
            </select>
          </div>
        </div>
      </FieldGroup>
    </>
  );
};

export default Calculator;