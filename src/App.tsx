import { getRandomQuote, type Quote } from "./quoteApi";
import { useEffect, useState } from "react";

function App() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null); // Clear previous errors
    try {
      const data = await getRandomQuote();
      setQuote(data);
    } catch (err) {
      setError("Could not load a quote. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Daily Inspiration</h1>

      {loading && <p>Searching for wisdom...</p>}
      
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {quote && !loading && (
        <div style={{ margin: '20px 0' }}>
          <h2 style={{ fontStyle: 'italic' }}>"{quote.content}"</h2>
          <p>- {quote.author}</p>
        </div>
      )}

      <button onClick={fetchQuote} disabled={loading}>
        {loading ? 'Loading...' : 'New Quote'}
      </button>
    </div>
  );
}

export default App;