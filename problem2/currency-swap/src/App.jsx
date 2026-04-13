import './App.css'
import { useFetchCurrency } from './hooks/useFetchCurrency';
import Amount from './components/Amount';
import { useSwapCurrency } from './hooks/useSwapCurrency';
import { useEffect, useState } from 'react';

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const currency = useFetchCurrency();
  const { convertedAmount, swapCurrency, loading } = useSwapCurrency({ amount, from, to });

  useEffect(() => {
    if (currency.length > 0) {
      setFrom(currency[0]);
      setTo(currency[0]);
    }
  }, [currency]);

  useEffect(() => swapCurrency(), [from, to]);

  const handleOnAmountChange = value => setAmount(value);

  return (
    <div
      style={{
        backgroundColor: 'white',
        color: 'black',
        padding: 20,
        borderRadius: 20,
        boxShadow: '0 0 5px 0px rgba(0, 0, 0, 0.2)'
      }}
    >
      <h3
        style={{
          textAlign: 'center',
          margin: 0,
        }}
      >
        Swap
      </h3>

      <div
        style={{
          margin: '20px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <Amount
          title="Amount to send"
          data={currency}
          selected={from}
          onSelected={item => setFrom(item)}
          value={amount}
          disabled={false}
          onAmountChange={value => handleOnAmountChange(value)}
        />

        <Amount
          title="Amount to receive"
          data={currency}
          selected={to}
          onSelected={item => setTo(item)}
          value={convertedAmount}
          disabled={true}
        />
      </div>

      <div
        style={{
          backgroundColor: loading ? 'skyblue' : 'lightgrey',
          width: 'fit-content',
          margin: 'auto',
          padding: '5px 10px',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
        onClick={() => swapCurrency()}
      >
        {loading ? 'SWAPPING...' : 'CONFIRM SWAP'}
      </div>
    </div>
  )
}

export default App;