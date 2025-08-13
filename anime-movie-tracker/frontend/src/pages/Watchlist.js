import React from 'react';

function Watchlist() {
  const wantToWatch = ['Demon Slayer', 'My Hero Academia'];
  const watching = ['One Piece', 'The Matrix'];
  const completed = ['Naruto', 'Inception'];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Watchlist</h2>

      <section>
        <h3>Want to Watch</h3>
        <ul>
          {wantToWatch.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section>
        <h3>Watching</h3>
        <ul>
          {watching.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>

      <section>
        <h3>Completed</h3>
        <ul>
          {completed.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </section>
    </div>
  );
}

export default Watchlist;