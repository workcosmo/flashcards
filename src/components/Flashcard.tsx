import React, { useState } from 'react';

interface FlashcardProps {
  spanish: string;
  english: string;
}

const Flashcard: React.FC<FlashcardProps> = ({ spanish, english }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      onClick={handleFlip}
      style={{
        border: '1px solid #ccc',
        borderRadius: '10px',
        padding: '20px',
        margin: '20px',
        width: '300px',
        height: '200px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '1.5em',
        cursor: 'pointer',
        backgroundColor: isFlipped ? '#d4edda' : '#f8d7da',
        transition: 'background-color 0.3s ease-in-out',
      }}
    >
      {isFlipped ? english : spanish}
    </div>
  );
};

export default Flashcard;
