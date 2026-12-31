import { useState } from 'react';

export default function App() {
  const [quote, setQuote] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function getQuote() {
    setIsLoading(true); // handle on/off for loading on btn

    const response = await fetch('https://api.kanye.rest');
    const data = await response.json();

    setQuote(data.quote);
    setIsLoading(false);
  }

  return (
    <div className="container">
        <h1>Ye's Quotes</h1>
        <button onClick={getQuote} disabled={isLoading}>
          {isLoading ? 'loading...' : 'get a quote'}
        </button>

        {/* Only on the 1st appearance of quote, animation runs
        for each, needs key */}
        {quote && (
          <blockquote>"{quote}"</blockquote>
        )}
    </div>
  );
}