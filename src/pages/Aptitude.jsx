import { useState } from 'react';
import Button from '../components/Button';
import useLocalStorage from '../hooks/useLocalStorage';
import { aptitudeQuestions } from '../data/aptitudeQuestions';
import '../styles/aptitude.css';

function Aptitude({ onQuizComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [bestScore, setBestScore] = useLocalStorage('aptitude-best-score', 0);

  const currentQuestion = aptitudeQuestions[currentIndex];

  function handleSelectOption(option) {
    if (isAnswered) return;
    setSelectedOption(option);
  }

  function handleCheckAnswer() {
    if (!selectedOption) return;
    setIsAnswered(true);
    if (selectedOption === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    const nextIndex = currentIndex + 1;
    if (nextIndex < aptitudeQuestions.length) {
      setCurrentIndex(nextIndex);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
      if (score > bestScore) setBestScore(score);
      if (onQuizComplete) onQuizComplete(score, aptitudeQuestions.length);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  }

  if (showResult) {
    return (
      <section className="aptitude" aria-label="Aptitude result">
        <h2>Quiz Complete</h2>
        <p className="result">You scored {score} out of {aptitudeQuestions.length}</p>
        <p className="result result--best">Best score so far: {bestScore} / {aptitudeQuestions.length}</p>
        <Button label="Try Again" variant="primary" onClick={handleRestart} />
      </section>
    );
  }

  return (
    <section className="aptitude" aria-label="Aptitude practice">
      <h2>Aptitude Practice</h2>
      <p className="aptitude__meta">
        Question {currentIndex + 1} of {aptitudeQuestions.length} &middot; {currentQuestion.category} &middot; {currentQuestion.difficulty}
      </p>

      <div className="question-card">
        <h3>{currentQuestion.question}</h3>
        <ul className="options-list">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOption === option;
            const isCorrect = option === currentQuestion.answer;
            let optionClass = 'option';
            if (isAnswered && isCorrect) optionClass += ' option--correct';
            if (isAnswered && isSelected && !isCorrect) optionClass += ' option--incorrect';
            if (!isAnswered && isSelected) optionClass += ' option--selected';

            return (
              <li key={option}>
                <button className={optionClass} onClick={() => handleSelectOption(option)} disabled={isAnswered}>
                  {option}
                </button>
              </li>
            );
          })}
        </ul>

        {isAnswered && (
          <p className="explanation">
            {selectedOption === currentQuestion.answer ? 'Correct! ' : 'Incorrect. '}
            {currentQuestion.explanation}
          </p>
        )}

        <div className="aptitude__actions">
          {!isAnswered ? (
            <Button label="Check Answer" variant="primary" onClick={handleCheckAnswer} />
          ) : (
            <Button label="Next Question" variant="primary" onClick={handleNext} />
          )}
        </div>
      </div>
    </section>
  );
}

export default Aptitude;