import React from 'react';

const ConversionHistory = ({ history }) => (
  <div className="mt-4">
    <h5>Conversion History</h5>
    {history.length === 0 && <p>No conversions yet.</p>}
    <ul className="list-group">
      {history.map((h, idx) => (
        <li key={idx} className="list-group-item">
          <strong>{h.amount} {h.from}</strong> → <strong>{h.result.toFixed(2)} {h.to}</strong>
          <br />
          Rate: {h.rate.toFixed(4)}, Date: {h.date.slice(0,10)}, Time: {new Date(h.createdAt).toLocaleTimeString()}
        </li>
      ))}
    </ul>
  </div>
);

export default ConversionHistory;
