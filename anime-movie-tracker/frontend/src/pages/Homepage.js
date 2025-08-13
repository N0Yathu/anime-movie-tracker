import React, { useEffect, useState } from 'react';

function Homepage() {
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/trending')
      .then(res => res.json())
      .then(data => setTrending(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1>Welcome to Anime/Movie Tracker</h1>
      <p>Track your favorite anime and movies.</p>
      <h2>Trending Now</h2>
      <ul>
        {trending.map(item => (
          <li key={item.id}>{item.title} ({item.type})</li>
        ))}
      </ul>
    </div>
  );
}

export default Homepage;
