import Button from '../components/Button';
import useLocalStorage from '../hooks/useLocalStorage';
import { technicalQuestions } from '../data/technicalQuestions';
import '../styles/technical.css';

function Technical() {
  const [viewedIds, setViewedIds] = useLocalStorage('technical-viewed-ids', []);

  function toggleAnswer(id) {
    setViewedIds((prev) =>
      prev.includes(id) ? prev.filter((viewedId) => viewedId !== id) : [...prev, id]
    );
  }

  return (
    <section className="technical" aria-label="Technical interview questions">
      <h2>Technical Interview Questions</h2>
      <div className="technical-list">
        {technicalQuestions.map((q) => (
          <div className="technical-item" key={q.id}>
            <div className="technical-item__header">
              <div>
                <p className="technical-item__question">{q.question}</p>
                <p className="technical-item__meta">{q.category} &middot; {q.difficulty}</p>
              </div>
              <Button
                label={viewedIds.includes(q.id) ? 'Hide Answer' : 'Show Answer'}
                variant="secondary"
                onClick={() => toggleAnswer(q.id)}
              />
            </div>
            {viewedIds.includes(q.id) && <p className="technical-item__answer">{q.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Technical;