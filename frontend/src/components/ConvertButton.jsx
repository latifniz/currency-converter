import React from 'react';

const ConvertButton = ({ handleConvert, loading }) => (
  <div className="d-grid mb-3">
    <button className="btn btn-primary" onClick={handleConvert} disabled={loading}>
      {loading ? 'Converting...' : 'Convert'}
    </button>
  </div>
);

export default ConvertButton;
