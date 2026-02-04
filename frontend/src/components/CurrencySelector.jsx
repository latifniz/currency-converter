import React from 'react';

const CurrencySelector = ({ label, currencies, selected, setSelected }) => (
  <div className="mb-3">
    <label className="form-label">{label}</label>
    <select
      className="form-select"
      value={selected}
      onChange={e => setSelected(e.target.value)}
    >
      {currencies.map(c => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
  </div>
);

export default CurrencySelector;
