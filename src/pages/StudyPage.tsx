import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { flashcards } from '../data/flashcards';
import Flashcard from '../components/Flashcard';

function StudyPage() {
  const { category } = useParams<{ category: string }>();

  const filteredCards = flashcards.filter(card => card.category === category);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Study: {category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Categories'}</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {filteredCards.length > 0 ? (
          filteredCards.map((card, index) => (
            <Flashcard key={index} spanish={card.spanish} english={card.english} />
          ))
        ) : (
          <p>No flashcards found for this category.</p>
        )}
      </div>
      <Link 
        to="/study-categories"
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
        Back to Categories
      </Link>
    </div>
  );
}

export default StudyPage;