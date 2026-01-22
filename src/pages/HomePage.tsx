import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Welcome to Vibe Flashcards!</h1>
      <h2>Please select a mode:</h2>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>
            <Link to="/study-categories" style={{ display: 'inline-block', padding: '10px 15px', margin: '5px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>Study Mode</Link>
          </li>
          <li>
            <Link to="/quiz-categories" style={{ display: 'inline-block', padding: '10px 15px', margin: '5px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>Quiz Mode</Link>
          </li>
          <li>
            <Link to="/stats" style={{ display: 'inline-block', padding: '10px 15px', margin: '5px', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>Stats Page</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default HomePage;
