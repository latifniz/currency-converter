import React, { useState, useEffect } from 'react';
import AmountInput from './AmountInput';
import CurrencySelector from './CurrencySelector';
import DatePicker from './DatePicker';
import ConvertButton from './ConvertButton';
import ResultDisplay from './ResultDisplay';
import ConversionHistory from './ConversionHistory';

const CurrencyConverter = () => {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState('');
  const [toCurrency, setToCurrency] = useState('');
  const [amount, setAmount] = useState(1);
  const [date, setDate] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(() => {
  return JSON.parse(localStorage.getItem('conversionHistory') || '[]');
});

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

useEffect(() => {
  fetch(`${API_BASE_URL}/currency/currencies`)
    .then(res => res.json())
    .then(data => {
      const codes = Object.keys(data.data);
      setCurrencies(codes);
      setFromCurrency(codes[0] || '');
      setToCurrency(codes[1] || '');
    });
}, []);

  useEffect(() => {
    localStorage.setItem('conversionHistory', JSON.stringify(history));
  }, [history]);

const handleConvert = async () => {
  if (!fromCurrency || !toCurrency || !amount) return;
  setLoading(true);

  try {
    const url = date
      ? `${API_BASE_URL}/currency/historical?from=${fromCurrency}&to=${toCurrency}&amount=${amount}&date=${date}`
      : `${API_BASE_URL}/currency/convert?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`;

    const res = await fetch(url);
    const data = await res.json();
    setResult(data);

    const newEntry = { ...data, createdAt: new Date().toISOString() };
    setHistory(prev => [newEntry, ...prev]);
  } catch (err) {
    console.error(err);
    alert('Conversion failed. Check backend.');
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="mb-4 text-center">Currency Converter</h2>

              <AmountInput amount={amount} setAmount={setAmount} />

              <div className="row mb-3">
                <div className="col-6">
                  <CurrencySelector
                    label="From"
                    currencies={currencies}
                    selected={fromCurrency}
                    setSelected={setFromCurrency}
                  />
                </div>
                <div className="col-6">
                  <CurrencySelector
                    label="To"
                    currencies={currencies}
                    selected={toCurrency}
                    setSelected={setToCurrency}
                  />
                </div>
              </div>

              <DatePicker date={date} setDate={setDate} />

              <ConvertButton handleConvert={handleConvert} loading={loading} />

              <ResultDisplay result={result} />

              <ConversionHistory history={history} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
