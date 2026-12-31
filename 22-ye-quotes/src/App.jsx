import { useState } from 'react';

export default function App() {
  const [quote, setQuote] = useState('');

  async function getQuote() {
    const response = await fetch('https://api.kanye.rest');
    const data = await response.json();
    setQuote(data.quote);
  }

  return (
    <div className="container">
        <h1>Ye's Quotes</h1>
        <button onClick={getQuote}>Get a Quote</button>

        {quote && (
          <blockquote>"{quote}"</blockquote>
        )}
    </div>
  );
}