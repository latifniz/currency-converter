import React from 'react';

const DatePicker = ({ date, setDate }) => (
  <div className="mb-3">
    <label className="form-label">Date (optional)</label>
    <input
      type="date"
      className="form-control"
      value={date}
      onChange={e => setDate(e.target.value)}
    />
  </div>
);

export default DatePicker;
