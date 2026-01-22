import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import HomePage from '../HomePage';

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('HomePage', () => {
  test('renders welcome message and subheader', () => {
    renderWithRouter(<HomePage />);

    expect(screen.getByRole('heading', { name: /Welcome to Vibe Flashcards!/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Please select a mode:/i })).toBeInTheDocument();
  });

  test('renders navigation buttons with correct links', () => {
    renderWithRouter(<HomePage />);

    const studyModeLink = screen.getByRole('link', { name: /Study Mode/i });
    const quizModeLink = screen.getByRole('link', { name: /Quiz Mode/i });
    const statsPageLink = screen.getByRole('link', { name: /Stats Page/i });

    expect(studyModeLink).toBeInTheDocument();
    expect(studyModeLink).toHaveAttribute('href', '/study-categories');

    expect(quizModeLink).toBeInTheDocument();
    expect(quizModeLink).toHaveAttribute('href', '/quiz-categories');

    expect(statsPageLink).toBeInTheDocument();
    expect(statsPageLink).toHaveAttribute('href', '/stats');
  });
});