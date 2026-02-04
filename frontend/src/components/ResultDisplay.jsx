import React from 'react';

const ResultDisplay = ({ result }) => {
  if (!result) return null;

  return (
    <div className="alert alert-success">
      <strong>{result.amount} {result.from}</strong> = <strong>{result.result.toFixed(2)} {result.to}</strong>
      <br />
      Rate: {result.rate.toFixed(4)}, Date: {result.date.slice(0,10)}
    </div>
  );
};

export default ResultDisplay;
