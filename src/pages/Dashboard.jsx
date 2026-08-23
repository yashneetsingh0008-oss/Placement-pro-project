import { Link } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import useLocalStorage from '../hooks/useLocalStorage';
import { aptitudeQuestions } from '../data/aptitudeQuestions';
import { codingQuestions } from '../data/codingQuestions';
import { technicalQuestions } from '../data/technicalQuestions';
import '../styles/dashboard.css';

function Dashboard({ studentName }) {
  const [bestAptitudeScore] = useLocalStorage('aptitude-best-score', 0);
  const [codingViewedIds] = useLocalStorage('coding-viewed-ids', []);
  const [technicalViewedIds] = useLocalStorage('technical-viewed-ids', []);
  const [mockResults] = useLocalStorage('mock-test-results', []);

  const recommendedTopics = [
    { id: 1, label: 'Aptitude', path: '/aptitude', done: bestAptitudeScore === aptitudeQuestions.length },
    { id: 2, label: 'Coding', path: '/coding', done: codingViewedIds.length >= codingQuestions.length },
    { id: 3, label: 'Technical Interview', path: '/technical', done: technicalViewedIds.length >= technicalQuestions.length },
  ].filter((topic) => !topic.done);

  return (
    <section className="dashboard" aria-label="Student dashboard">
      <h2>Welcome back{studentName ? `, ${studentName}` : ''}!</h2>

      <div className="dashboard__progress">
        <ProgressBar label="Aptitude" value={bestAptitudeScore} max={aptitudeQuestions.length} />
        <ProgressBar label="Coding" value={codingViewedIds.length} max={codingQuestions.length} />
        <ProgressBar label="Technical" value={technicalViewedIds.length} max={technicalQuestions.length} />
      </div>

      <div className="dashboard__recent">
        <h3>Recent Mock Tests</h3>
        {mockResults.length === 0 && <p>No mock tests taken yet.</p>}
        <ul>
          {mockResults.slice(-3).reverse().map((r, index) => (
            <li key={index}>{new Date(r.date).toLocaleDateString()}: {r.score}/{r.total}</li>
          ))}
        </ul>
      </div>

      {recommendedTopics.length > 0 && (
        <div className="dashboard__recommended">
          <h3>Recommended Next Steps</h3>
          <ul>
            {recommendedTopics.map((topic) => (
              <li key={topic.id}><Link to={topic.path}>{topic.label}</Link></li>
            ))}
          </ul>
        </div>
      )}

      <Link to="/progress" className="dashboard__link">View Full Progress</Link>
    </section>
  );
}

export default Dashboard;