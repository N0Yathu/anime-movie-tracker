import React, { useState } from 'react';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetch(`http://localhost:5000/api/search?query=${encodeURIComponent(query)}`)
      .then(res => res.json())
      .then(data => setResults(data))
      .catch(() => setResults([]));
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto' }}>
      <h2>Search Anime/Movies</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: 20 }}>
        <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..." required style={{ width: '80%', padding: 8 }} />
        <button type="submit" style={{ padding: 9, marginLeft: 5, backgroundColor: '#61dafb', border: 'none', cursor: 'pointer' }}>Search</button>
      </form>
      <ul>
        {results.map(item => (
          <li key={item.id}>{item.title} ({item.type})</li>
        ))}
      </ul>
    </div>
  );
}

export default Search;
