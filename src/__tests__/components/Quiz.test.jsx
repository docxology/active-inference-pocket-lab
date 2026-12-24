/**
 * @file Quiz.test.jsx — Registry-driven quiz render smoke test
 */
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Quiz from '../../components/interactive/Quiz';
import HearthPage from '../../pages/HearthPage';
import { ActivityBankProvider, useActivityBank } from '../../contexts/ActivityBankContext';
import { AppProvider } from '../../contexts/AppContext';
import { getModuleById } from '../../data/modules';

function QuizCounter() {
  const { quizzesPassed } = useActivityBank();
  return <p data-testid="quizzes-passed">{quizzesPassed}</p>;
}

function answerCorrectly(quiz) {
  const region = screen.getByRole('region', { name: 'Retrieval' });
  const questions = within(region).getAllByRole('listitem');
  quiz.forEach((question, index) => {
    const buttons = within(questions[index]).getAllByRole('button');
    fireEvent.click(buttons[question.correctIndex]);
  });
}

describe('Quiz', () => {
  it('renders module 1 registry quiz without crashing', () => {
    const { quiz } = getModuleById(1);
    render(
      <ActivityBankProvider>
        <Quiz questions={quiz} title="Retrieval" moduleId={1} />
      </ActivityBankProvider>,
    );
    expect(screen.getByRole('region', { name: 'Retrieval' })).toBeInTheDocument();
    expect(screen.getByText(quiz[0].prompt)).toBeInTheDocument();
  });

  it('counts a retaken module quiz only once and counts a distinct module', () => {
    const moduleOne = getModuleById(1);
    const moduleTwo = getModuleById(2);
    const view = render(
      <ActivityBankProvider>
        <Quiz questions={moduleOne.quiz} title="Retrieval" moduleId={1} />
        <QuizCounter />
      </ActivityBankProvider>,
    );

    answerCorrectly(moduleOne.quiz);
    fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));
    expect(screen.getByTestId('quizzes-passed')).toHaveTextContent('1');

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    answerCorrectly(moduleOne.quiz);
    fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));
    expect(screen.getByTestId('quizzes-passed')).toHaveTextContent('1');

    view.rerender(
      <ActivityBankProvider>
        <Quiz key="module-2" questions={moduleTwo.quiz} title="Retrieval" moduleId={2} />
        <QuizCounter />
      </ActivityBankProvider>,
    );
    answerCorrectly(moduleTwo.quiz);
    fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));
    expect(screen.getByTestId('quizzes-passed')).toHaveTextContent('2');
  });

  it('does not earn the 5 Quizzes Hearth badge by retaking one module quiz', () => {
    const { quiz } = getModuleById(1);
    render(
      <MemoryRouter>
        <AppProvider>
          <ActivityBankProvider>
            <Quiz questions={quiz} title="Retrieval" moduleId={1} />
            <HearthPage />
          </ActivityBankProvider>
        </AppProvider>
      </MemoryRouter>,
    );

    for (let attempt = 0; attempt < 5; attempt += 1) {
      answerCorrectly(quiz);
      fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));
      if (attempt < 4) fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    }

    expect(screen.getByText('First Quiz').closest('.hearth-page__badge')).toHaveClass('earned');
    expect(screen.getByText('5 Quizzes').closest('.hearth-page__badge')).not.toHaveClass('earned');
  });

  it('records a good question from a finished quiz and earns the Hearth badge', () => {
    const { quiz } = getModuleById(1);
    render(
      <MemoryRouter>
        <AppProvider>
          <ActivityBankProvider>
            <Quiz questions={quiz} title="Retrieval" moduleId={1} />
            <HearthPage />
          </ActivityBankProvider>
        </AppProvider>
      </MemoryRouter>,
    );

    answerCorrectly(quiz);
    fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));
    fireEvent.change(screen.getByLabelText('Was there a question that unlocked something?'), {
      target: { value: 'What makes a prior useful?' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Keep question' }));

    const stored = JSON.parse(localStorage.getItem('spin_activity_bank'));
    expect(stored.goodQuestions[0]).toMatchObject({
      text: 'What makes a prior useful?',
      moduleId: 1,
    });
    const badge = screen.getByText('Good Question').closest('.hearth-page__badge');
    expect(badge).toHaveClass('earned');
  });

  it('clears the good-question confirmation and input on retake and avoids duplicates', () => {
    const { quiz } = getModuleById(1);
    render(
      <ActivityBankProvider>
        <Quiz questions={quiz} title="Retrieval" moduleId={1} />
      </ActivityBankProvider>,
    );

    answerCorrectly(quiz);
    fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));
    fireEvent.change(screen.getByLabelText('Was there a question that unlocked something?'), {
      target: { value: 'What makes a prior useful?' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Keep question' }));
    expect(screen.getByText('Saved to your Hearth.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    answerCorrectly(quiz);
    fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));

    expect(screen.queryByText('Saved to your Hearth.')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Was there a question that unlocked something?')).toHaveValue('');

    fireEvent.change(screen.getByLabelText('Was there a question that unlocked something?'), {
      target: { value: 'What makes a prior useful?' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Keep question' }));
    expect(JSON.parse(localStorage.getItem('spin_activity_bank')).goodQuestions).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    answerCorrectly(quiz);
    fireEvent.click(screen.getByRole('button', { name: 'Check my thinking' }));
    fireEvent.change(screen.getByLabelText('Was there a question that unlocked something?'), {
      target: { value: 'How does precision shape beliefs?' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Keep question' }));

    expect(screen.getByText('Saved to your Hearth.')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('spin_activity_bank')).goodQuestions).toHaveLength(2);
  });
});
