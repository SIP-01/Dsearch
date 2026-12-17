import { render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(() => {
  window.history.replaceState({}, '', '/');
});

test('Open Knowledge Vault ecosystem route renders', async () => {
  window.history.replaceState({}, '', '/knowledge-vault');
  render(<App />);
  const heading = await screen.findByRole('heading', { name: 'Open Knowledge Vault' });
  expect(heading).toBeTruthy();
});
