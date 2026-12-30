import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { Layout } from './Layout';

vi.mock('@/components/auth/LoginArea', () => ({
  LoginArea: () => null,
}));

vi.mock('@/components/SubmitToIndex', () => ({
  SubmitToIndex: () => null,
}));

describe('Layout mobile navigation', () => {
  it('keeps the slide-out menu below the native status bar safe area', () => {
    render(
      <MemoryRouter initialEntries={['/settings']}>
        <Layout><div>Page content</div></Layout>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));

    const panel = document.querySelector('[data-slot="sheet-content"]');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveClass('app-safe-sheet');
  });
});
