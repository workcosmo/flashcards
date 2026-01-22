import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CategorySelectionPage from '../CategorySelectionPage';

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('CategorySelectionPage', () => {
  test('renders page header', () => {
    renderWithRouter(<CategorySelectionPage />);

    expect(screen.getByRole('heading', { name: /Select a Category for Study Mode/i })).toBeInTheDocument();
  });

  test('renders category links for all available categories', () => {
    renderWithRouter(<CategorySelectionPage />);

    const animalsLink = screen.getByRole('link', { name: /animals/i });
    const foodLink = screen.getByRole('link', { name: /food/i });
    const verbsLink = screen.getByRole('link', { name: /verbs/i });

    expect(animalsLink).toBeInTheDocument();
    expect(animalsLink).toHaveAttribute('href', '/study/animals');

    expect(foodLink).toBeInTheDocument();
    expect(foodLink).toHaveAttribute('href', '/study/food');

    expect(verbsLink).toBeInTheDocument();
    expect(verbsLink).toHaveAttribute('href', '/study/verbs');
  });

  test('renders back to home button', () => {
    renderWithRouter(<CategorySelectionPage />);

    const backButton = screen.getByRole('link', { name: /Back to Home/i });
    expect(backButton).toBeInTheDocument();
    expect(backButton).toHaveAttribute('href', '/');
  });
});