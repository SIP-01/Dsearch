import { render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';

/* This route test is about lazy route resolution, not live relay connections.
   Keep the app shell's Nostr sync offline so Node's WebSocket implementation
   cannot outlive the jsdom Event realm after the test completes. */
vi.mock('@/components/NostrSync', () => ({ NostrSync: () => null }));
vi.mock('@/components/ReferralCapture', () => ({ ReferralCapture: () => null }));
vi.mock('@/components/auth/LoginArea', () => ({ LoginArea: () => null }));
vi.mock('@/components/SubmitToIndex', () => ({ SubmitToIndex: () => null }));
vi.mock('@/components/NostrProvider', () => ({ default: ({ children }: { children: React.ReactNode }) => children }));
vi.mock('@nostrify/react/login', () => ({ NostrLoginProvider: ({ children }: { children: React.ReactNode }) => children }));


afterEach(() => {
  window.history.replaceState({}, '', '/');
});

test('Open Knowledge Vault ecosystem route renders', async () => {
  window.history.replaceState({}, '', '/knowledge-vault');
  render(<App />);
  const heading = await screen.findByRole('heading', { name: 'Open Knowledge Vault' });
  expect(heading).toBeTruthy();
});
