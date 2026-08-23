import { useState } from 'react';
import Button from '../components/Button';
import '../styles/about.css';

const faqs = [
  { id: 1, question: 'What is Placement Pro?', answer: 'A platform to practice aptitude, coding, and interview questions for campus placements.' },
  { id: 2, question: 'Is it free?', answer: 'Yes, built as a student project with no paid features.' },
  { id: 3, question: 'Do I need to sign up?', answer: 'A simple frontend login simulation is available for tracking progress.' },
];

function About() {
  const [openId, setOpenId] = useState(null);

  function toggleFaq(id) {
    setOpenId(openId === id ? null : id);
  }

  return (
    <section className="about" aria-label="About Placement Pro">
      <h2>About Placement Pro</h2>
      <p>
        Placement Pro helps students organize their placement preparation
        into aptitude, coding, technical, and HR interview practice.
      </p>

      <div className="faq-list">
        {faqs.map((faq) => (
          <div className="faq-item" key={faq.id}>
            <Button
              label={faq.question}
              variant="secondary"
              onClick={() => toggleFaq(faq.id)}
            />
            {openId === faq.id && <p className="faq-answer">{faq.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;