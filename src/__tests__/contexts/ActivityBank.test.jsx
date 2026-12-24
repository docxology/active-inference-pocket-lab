/**
 * @file ActivityBank.test.jsx — Activity Banking context tests
 * @description Tests pause/resume, bookmarks, and session tracking.
 * Uses real localStorage (no mocks per project conventions).
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ActivityBankProvider, useActivityBank } from '../../contexts/ActivityBankContext';

/** Test component that surfaces ActivityBank state */
function TestConsumer() {
  const {
    isPaused,
    bookmark,
    totalMinutes,
    sessions,
    quizzesPassed,
    goodQuestions,
    pause,
    resume,
    setBookmark,
    clearBookmark,
    recordActivity,
    recordQuiz,
    addGoodQuestion,
  } = useActivityBank();

  return (
    <div>
      <p data-testid="is-paused">{isPaused ? 'paused' : 'active'}</p>
      <p data-testid="total-minutes">{totalMinutes}</p>
      <p data-testid="session-count">{sessions.length}</p>
      <p data-testid="quizzes-passed">{quizzesPassed}</p>
      <p data-testid="good-questions">{goodQuestions.length}</p>
      <p data-testid="bookmark">{bookmark ? JSON.stringify(bookmark) : 'none'}</p>
      <button onClick={pause}>Pause</button>
      <button onClick={resume}>Resume</button>
      <button onClick={() => setBookmark(1, 'pulse', 'step-2')}>Bookmark</button>
      <button onClick={clearBookmark}>Clear Bookmark</button>
      <button onClick={() => recordActivity(1, 'pulse', 5)}>Record</button>
      <button onClick={() => recordQuiz(true, 'module-1')}>Pass quiz 1</button>
      <button onClick={() => recordQuiz(true, 'module-2')}>Pass quiz 2</button>
      <button onClick={() => recordQuiz(false, 'module-3')}>Fail quiz 3</button>
      <button onClick={() => addGoodQuestion('What is a prior?', 1)}>Add question</button>
    </div>
  );
}

describe('ActivityBankContext', () => {
  beforeEach(() => {
    localStorage.removeItem('spin_activity_bank');
  });

  it('starts with default state', () => {
    render(
      <ActivityBankProvider>
        <TestConsumer />
      </ActivityBankProvider>,
    );
    expect(screen.getByTestId('is-paused')).toHaveTextContent('active');
    expect(screen.getByTestId('total-minutes')).toHaveTextContent('0');
    expect(screen.getByTestId('bookmark')).toHaveTextContent('none');
  });

  it('pauses and resumes', () => {
    render(
      <ActivityBankProvider>
        <TestConsumer />
      </ActivityBankProvider>,
    );

    act(() => {
      fireEvent.click(screen.getByText('Pause'));
    });
    expect(screen.getByTestId('is-paused')).toHaveTextContent('paused');

    act(() => {
      fireEvent.click(screen.getByText('Resume'));
    });
    expect(screen.getByTestId('is-paused')).toHaveTextContent('active');
  });

  it('sets and clears bookmarks', () => {
    render(
      <ActivityBankProvider>
        <TestConsumer />
      </ActivityBankProvider>,
    );

    act(() => {
      fireEvent.click(screen.getByText('Bookmark'));
    });
    const bookmarkText = screen.getByTestId('bookmark').textContent;
    expect(bookmarkText).toContain('"moduleId":1');
    expect(bookmarkText).toContain('"stream":"pulse"');
    expect(bookmarkText).toContain('"position":"step-2"');

    act(() => {
      fireEvent.click(screen.getByText('Clear Bookmark'));
    });
    expect(screen.getByTestId('bookmark')).toHaveTextContent('none');
  });

  it('records activity and tracks total minutes', () => {
    render(
      <ActivityBankProvider>
        <TestConsumer />
      </ActivityBankProvider>,
    );

    act(() => {
      fireEvent.click(screen.getByText('Record'));
    });
    expect(screen.getByTestId('total-minutes')).toHaveTextContent('5');
    expect(screen.getByTestId('session-count')).toHaveTextContent('1');

    act(() => {
      fireEvent.click(screen.getByText('Record'));
    });
    expect(screen.getByTestId('total-minutes')).toHaveTextContent('10');
    expect(screen.getByTestId('session-count')).toHaveTextContent('2');
  });

  it('persists state to localStorage', () => {
    render(
      <ActivityBankProvider>
        <TestConsumer />
      </ActivityBankProvider>,
    );

    act(() => {
      fireEvent.click(screen.getByText('Record'));
    });

    const stored = JSON.parse(localStorage.getItem('spin_activity_bank'));
    expect(stored).toBeTruthy();
    expect(stored.totalMinutes).toBe(5);
    expect(stored.sessions).toHaveLength(1);
  });

  it('counts each distinct quiz key once and ignores failed attempts', () => {
    render(
      <ActivityBankProvider>
        <TestConsumer />
      </ActivityBankProvider>,
    );

    act(() => {
      fireEvent.click(screen.getByText('Pass quiz 1'));
      fireEvent.click(screen.getByText('Pass quiz 1'));
    });
    expect(screen.getByTestId('quizzes-passed')).toHaveTextContent('1');

    act(() => {
      fireEvent.click(screen.getByText('Fail quiz 3'));
      fireEvent.click(screen.getByText('Pass quiz 2'));
    });
    expect(screen.getByTestId('quizzes-passed')).toHaveTextContent('2');

    const stored = JSON.parse(localStorage.getItem('spin_activity_bank'));
    expect(stored.passedQuizKeys).toEqual(['module-1', 'module-2']);
  });

  it('stores good questions and persists them', () => {
    render(
      <ActivityBankProvider>
        <TestConsumer />
      </ActivityBankProvider>,
    );

    act(() => {
      fireEvent.click(screen.getByText('Add question'));
    });

    expect(screen.getByTestId('good-questions')).toHaveTextContent('1');
    const stored = JSON.parse(localStorage.getItem('spin_activity_bank'));
    expect(stored.goodQuestions).toHaveLength(1);
    expect(stored.goodQuestions[0]).toMatchObject({
      text: 'What is a prior?',
      moduleId: 1,
    });
  });
});
