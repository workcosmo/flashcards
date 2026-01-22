import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import StudyPage from '../StudyPage';

// Mock the useParams hook
const mockUseParams = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => mockUseParams(),
}));

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('StudyPage', () => {
  beforeEach(() => {
    mockUseParams.mockClear();
  });

  test('renders animals category flashcards correctly', () => {
    mockUseParams.mockReturnValue({ category: 'animals' });

    renderWithRouter(<StudyPage />);

    expect(screen.getByRole('heading', { name: /Study: Animals/i })).toBeInTheDocument();
    expect(screen.getByText('el gato')).toBeInTheDocument();
    expect(screen.getByText('el perro')).toBeInTheDocument();
    expect(screen.getByText('el pájaro')).toBeInTheDocument();
  });

  test('renders food category flashcards correctly', () => {
    mockUseParams.mockReturnValue({ category: 'food' });

    renderWithRouter(<StudyPage />);

    expect(screen.getByRole('heading', { name: /Study: Food/i })).toBeInTheDocument();
    expect(screen.getByText('la manzana')).toBeInTheDocument();
    expect(screen.getByText('el pan')).toBeInTheDocument();
    expect(screen.getByText('el agua')).toBeInTheDocument();
  });

  test('renders verbs category flashcards correctly', () => {
    mockUseParams.mockReturnValue({ category: 'verbs' });

    renderWithRouter(<StudyPage />);

    expect(screen.getByRole('heading', { name: /Study: Verbs/i })).toBeInTheDocument();
    expect(screen.getByText('correr')).toBeInTheDocument();
    expect(screen.getByText('comer')).toBeInTheDocument();
    expect(screen.getByText('dormir')).toBeInTheDocument();
  });

  test('shows "No flashcards found" message for empty category', () => {
    mockUseParams.mockReturnValue({ category: 'nonexistent' });

    renderWithRouter(<StudyPage />);

    expect(screen.getByRole('heading', { name: /Study: Nonexistent/i })).toBeInTheDocument();
    expect(screen.getByText('No flashcards found for this category.')).toBeInTheDocument();
  });

  test('renders back to categories button', () => {
    mockUseParams.mockReturnValue({ category: 'animals' });

    renderWithRouter(<StudyPage />);

    const backButton = screen.getByRole('link', { name: /Back to Categories/i });
    expect(backButton).toBeInTheDocument();
    expect(backButton).toHaveAttribute('href', '/study-categories');
  });
});