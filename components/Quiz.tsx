'use client';

import { useState } from 'react';
import { logEvent } from '@/lib/tracking';

interface QuizProps {
  quizId: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export function Quiz({ quizId, question, options, correctIndex }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState<boolean | null>(null);

  const submit = () => {
    if (selected === null) return;
    const isCorrect = selected === correctIndex;
    setCorrect(isCorrect);
    setSubmitted(true);
    logEvent('quiz_attempt', { quizId, selected, isCorrect });
  };

  return (
    <div>
      <p style={{ fontWeight: 600 }}>{question}</p>
      <div>
        {options.map((opt, idx) => (
          <label key={idx} style={{ display: 'block', margin: '6px 0' }}>
            <input
              type="radio"
              name={quizId}
              value={idx}
              checked={selected === idx}
              onChange={() => setSelected(idx)}
            />{' '}
            {opt}
          </label>
        ))}
      </div>
      <button className="btn" onClick={submit} data-label={`submit_quiz_${quizId}`}>
        Submit
      </button>
      {submitted && (
        <p style={{ marginTop: 8, fontWeight: 600, color: correct ? 'green' : 'crimson' }}>
          {correct ? 'Correct!' : 'Incorrect. Try again.'}
        </p>
      )}
    </div>
  );
}
