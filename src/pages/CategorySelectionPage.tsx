import React from 'react';
import { Link } from 'react-router-dom';
import { flashcards } from '../data/flashcards';

const getCategories = () => {
  const categories = new Set<string>();
  flashcards.forEach(card => categories.add(card.category));
  return Array.from(categories);
};

function CategorySelectionPage() {
  const categories = getCategories();

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Select a Category for Study Mode</h1>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        {categories.map(category => (
          <Link
            key={category}
            to={`/study/${category}`}
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '5px',
              width: '200px',
              textTransform: 'capitalize',
            }}
          >
            {category}
          </Link>
        ))}
      </div>
      <Link 
        to="/"
        style={{
          display: 'inline-block',
          padding: '10px 20px',
          marginTop: '20px',
          backgroundColor: '#6c757d',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '5px',
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}

export default CategorySelectionPage;
