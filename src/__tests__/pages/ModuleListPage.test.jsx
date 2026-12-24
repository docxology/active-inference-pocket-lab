/**
 * @file ModuleListPage.test.jsx — Catalog topic filter tests
 */
import { describe, it, expect } from 'vitest';
import { render, screen, within, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ModuleListPage from '../../pages/ModuleListPage';
import { AppProvider } from '../../contexts/AppContext';

function renderPage() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <ModuleListPage />
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('ModuleListPage topic filter', () => {
  it('populates topic chips from module tags', () => {
    renderPage();
    const group = screen.getByRole('group', { name: 'Filter by topic' });
    const chips = within(group).getAllByRole('button');
    expect(chips.length).toBeGreaterThan(1);
    expect(within(group).getByRole('button', { name: 'all' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(within(group).getByRole('button', { name: 'Action' })).toBeInTheDocument();
  });

  it('renders only modules matching the selected topic', () => {
    renderPage();
    expect(screen.getByRole('button', { name: 'The First Orbit' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Action' }));

    expect(screen.getByRole('button', { name: 'Action' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'The High Road' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'A Recipe for Designing Models' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continuous Flow' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'The First Orbit' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Discrete Worlds' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'all' }));
    expect(screen.getByRole('button', { name: 'The First Orbit' })).toBeInTheDocument();
  });
});
