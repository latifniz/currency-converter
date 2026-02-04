import React, { useState } from 'react';

const DatePicker = ({ date, setDate }) => {
  // yesterday's date in YYYY-MM-DD format
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const maxDate = yesterday.toISOString().split('T')[0];

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const selectedDate = e.target.value;

    if (selectedDate > maxDate) {
      setError('Future or today’s date not allowed. Using latest rate.');
      setDate(''); // fallback to latest
    } else {
      setError('');
      setDate(selectedDate);
    }
  };

  return (
    <div className="mb-3">
      <label>Date (optional) — use this for historical data</label>
      <input
        type="date"
        className="form-control"
        value={date}
        max={maxDate}           // only allow up to yesterday
        onChange={handleChange}
      />
      {error && <small className="text-warning">{error}</small>}
    </div>
  );
};

export default DatePicker;
