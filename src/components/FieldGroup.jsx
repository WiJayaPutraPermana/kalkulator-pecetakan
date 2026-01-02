import React from 'react';

const FieldGroup = ({ label, children }) => {
  return (
    <div className="field-group">
      <div className="group-label">{label}</div>
      {children}
    </div>
  );
};

export default FieldGroup;