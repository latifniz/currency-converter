import React from 'react';

const AmountInput = ({ amount, setAmount }) => (
  <div className="mb-3">
    <label className="form-label">Amount</label>
    <input
      type="number"
      className="form-control"
      value={amount}
      min="0"
      onChange={e => setAmount(Number(e.target.value))}
    />
  </div>
);

export default AmountInput;
