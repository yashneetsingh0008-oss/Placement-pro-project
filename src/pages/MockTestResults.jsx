import { useLocation, Link } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import '../styles/mocktest.css';

function MockTestResults() {
  const location = useLocation();
  const [results] = useLocalStorage('mock-test-results', []);

  // If the user navigated here right after submitting, location.state has the result.
  // If they came back later (e.g. refreshed), fall back to the most recent saved result.
  const result = location.state || results[results.length - 1];

  if (!result) {
    return (
      <section className="mock-test-results" aria-label="Mock test results">
        <h2>No Results Yet</h2>
        <p>You haven't completed a mock test yet.</p>
        <Link to="/mock-test">Take a Mock Test</Link>
      </section>
    );
  }

  return (
    <section className="mock-test-results" aria-label="Mock test results">
      <h2>Mock Test Results</h2>
      <p className="result">You scored {result.score} out of {result.total}</p>
      <p className="mock-test-results__date">
        Taken on {new Date(result.date).toLocaleString()}
      </p>
      <Link to="/mock-test">Take Another Test</Link>
    </section>
  );
}

export default MockTestResults;