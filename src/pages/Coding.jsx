import { useState, useRef, useMemo } from 'react';
import Button from '../components/Button';
import useLocalStorage from '../hooks/useLocalStorage';
import { codingQuestions } from '../data/codingQuestions';
import '../styles/coding.css';

const categories = ['All', 'Arrays', 'Strings', 'Searching', 'Sorting', 'Recursion', 'Linked Lists', 'Stack', 'Queue'];

function Coding() {
  const [categoryFilter, setCategoryFilter] = useLocalStorage('coding-category-filter', 'All');
  const [searchTerm, setSearchTerm] = useLocalStorage('coding-search-term', '');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [viewedIds, setViewedIds] = useLocalStorage('coding-viewed-ids', []);
  const searchInputRef = useRef(null);

  const filteredQuestions = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return codingQuestions.filter((q) => {
      const matchesCategory = categoryFilter === 'All' || q.category === categoryFilter;
      const matchesSearch =
        q.title.toLowerCase().includes(term) || q.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchTerm]);

  function handleSelectQuestion(q) {
    setSelectedQuestion(q);
    if (!viewedIds.includes(q.id)) {
      setViewedIds((prev) => [...prev, q.id]);
    }
  }

  function handleClearFilters() {
    setCategoryFilter('All');
    setSearchTerm('');
    searchInputRef.current.focus();
  }

  return (
    <section className="coding" aria-label="Coding practice">
      <h2>Coding Questions</h2>

      <div className="coding__filters">
        <label htmlFor="category-select">Category</label>
        <select id="category-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
        </select>

        <label htmlFor="search-input">Search</label>
        <input
          id="search-input"
          ref={searchInputRef}
          type="text"
          placeholder="Search by title or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Button label="Clear Filters" variant="secondary" onClick={handleClearFilters} />
      </div>

      <div className="coding__layout">
        <ul className="question-list">
          {filteredQuestions.length === 0 && <p>No questions match your filters.</p>}
          {filteredQuestions.map((q) => (
            <li key={q.id}>
              <button
                className={`question-list__item ${selectedQuestion?.id === q.id ? 'active' : ''}`}
                onClick={() => handleSelectQuestion(q)}
              >
                <span>{q.title}</span>
                <span className={`badge badge--${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
              </button>
            </li>
          ))}
        </ul>

        {selectedQuestion && (
          <div className="question-detail">
            <h3>{selectedQuestion.title}</h3>
            <p className="question-detail__category">{selectedQuestion.category} &middot; {selectedQuestion.difficulty}</p>
            <p><strong>Problem:</strong> {selectedQuestion.problem}</p>
            <p><strong>Input:</strong> {selectedQuestion.input}</p>
            <p><strong>Output:</strong> {selectedQuestion.output}</p>
            <p><strong>Explanation:</strong> {selectedQuestion.explanation}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Coding;