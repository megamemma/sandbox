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
        <button onClick={getQuote}>get a quote</button>

        {/* Only on the 1st appearance of quote, animation runs
        for each, needs key */}
        {quote && (
          <blockquote>"{quote}"</blockquote>
        )}
    </div>
  );
}