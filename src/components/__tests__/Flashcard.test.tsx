import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Flashcard from '../Flashcard';

describe('Flashcard', () => {
  const defaultProps = {
    spanish: 'el gato',
    english: 'the cat'
  };

  test('renders spanish text initially', () => {
    render(<Flashcard {...defaultProps} />);
    expect(screen.getByText('el gato')).toBeInTheDocument();
  });

  test('does not show english text initially', () => {
    render(<Flashcard {...defaultProps} />);
    expect(screen.queryByText('the cat')).not.toBeInTheDocument();
  });

  test('flips to show english text when clicked', () => {
    render(<Flashcard {...defaultProps} />);
    const flashcard = screen.getByText('el gato');

    fireEvent.click(flashcard);

    expect(screen.getByText('the cat')).toBeInTheDocument();
    expect(screen.queryByText('el gato')).not.toBeInTheDocument();
  });

  test('flips back to spanish text when clicked again', () => {
    render(<Flashcard {...defaultProps} />);
    const flashcard = screen.getByText('el gato');

    fireEvent.click(flashcard); // First click - show english
    expect(screen.getByText('the cat')).toBeInTheDocument();

    fireEvent.click(screen.getByText('the cat')); // Second click - show spanish
    expect(screen.getByText('el gato')).toBeInTheDocument();
    expect(screen.queryByText('the cat')).not.toBeInTheDocument();
  });
});