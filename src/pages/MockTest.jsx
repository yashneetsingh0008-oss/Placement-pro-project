import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import useLocalStorage from '../hooks/useLocalStorage';
import { mockTestQuestions } from '../data/mockTestQuestions';
import '../styles/mocktest.css';

const TEST_DURATION_SECONDS = 5 * 60; // 5 minutes

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function MockTest() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_SECONDS);
  const [results, setResults] = useLocalStorage('mock-test-results', []);
  const navigate = useNavigate();

  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft]);

  function handleSelectOption(questionId, option) {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  }

    function handleSubmit() {
    const unanswered = mockTestQuestions.length - Object.keys(answers).length;
    if (unanswered > 0) {
      const proceed = window.confirm(
        `You have ${unanswered} unanswered question(s). Submit anyway?`
      );
      if (!proceed) return;
    }

    let score = 0;
    mockTestQuestions.forEach((q) => {
      if (answers[q.id] === q.answer) score += 1;
    });

    const result = {
      date: new Date().toISOString(),
      score,
      total: mockTestQuestions.length,
    };

    setResults((prev) => [...prev, result]);
    navigate('/mock-test/results', { state: result });
  }

  const currentQuestion = mockTestQuestions[currentIndex];

  return (
    <section className="mock-test" aria-label="Mock test">
      <div className="mock-test__header">
        <h2>Mock Test</h2>
        <span className="mock-test__timer">Time Left: {formatTime(timeLeft)}</span>
      </div>

      <p className="mock-test__meta">Question {currentIndex + 1} of {mockTestQuestions.length}</p>

      <div className="question-card">
        <h3>{currentQuestion.question}</h3>
        <ul className="options-list">
          {currentQuestion.options.map((option) => (
            <li key={option}>
              <button
                className={`option ${answers[currentQuestion.id] === option ? 'option--selected' : ''}`}
                onClick={() => handleSelectOption(currentQuestion.id, option)}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mock-test__nav">
        <Button
          label="Previous"
          variant="secondary"
          onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
        />
        {currentIndex < mockTestQuestions.length - 1 ? (
          <Button
            label="Next"
            variant="primary"
            onClick={() => setCurrentIndex((prev) => Math.min(prev + 1, mockTestQuestions.length - 1))}
          />
        ) : (
          <Button label="Submit Test" variant="primary" onClick={handleSubmit} />
        )}
      </div>

      <div className="mock-test__palette">
        {mockTestQuestions.map((q, index) => (
          <button
            key={q.id}
            className={`palette-item ${index === currentIndex ? 'active' : ''} ${answers[q.id] ? 'answered' : ''}`}
            onClick={() => setCurrentIndex(index)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

export default MockTest;