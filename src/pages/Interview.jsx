import { useState } from 'react';
import { hrQuestions } from '../data/interviewQuestions';
import '../styles/interview.css';

function Interview() {
  const [openId, setOpenId] = useState(null);

  function handleSelect(id) {
    setOpenId(openId === id ? null : id);
  }

  return (
    <section className="interview" aria-label="HR interview preparation">
      <h2>HR Interview Preparation</h2>
      <ul className="interview-list">
        {hrQuestions.map((q) => (
          <li key={q.id}>
            <button className="interview-item" onClick={() => handleSelect(q.id)} aria-expanded={openId === q.id}>
              {q.question}
            </button>
            {openId === q.id && <p className="interview-item__tip">{q.tip}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Interview;