import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the school home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /play, learn/i })).toBeInTheDocument();
});
