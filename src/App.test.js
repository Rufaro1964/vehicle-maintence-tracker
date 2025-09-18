import { render, screen } from '@testing-library/react';
import App from './App';

test('renders vehicle maintenance tracker header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Vehicle Maintenance Tracker/i);
  expect(headerElement).toBeInTheDocument();
});