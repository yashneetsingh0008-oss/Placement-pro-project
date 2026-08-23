import ProgressBar from '../components/ProgressBar';
import useLocalStorage from '../hooks/useLocalStorage';
import { aptitudeQuestions } from '../data/aptitudeQuestions';
import { codingQuestions } from '../data/codingQuestions';
import { technicalQuestions } from '../data/technicalQuestions';
import '../styles/progress.css';

function Progress() {
  const [bestAptitudeScore] = useLocalStorage('aptitude-best-score', 0);
  const [codingViewedIds] = useLocalStorage('coding-viewed-ids', []);
  const [technicalViewedIds] = useLocalStorage('technical-viewed-ids', []);
  const [mockResults] = useLocalStorage('mock-test-results', []);

  const mockTestsCompleted = mockResults.length;
  const averageMockScore = mockTestsCompleted > 0
    ? (mockResults.reduce((sum, r) => sum + r.score / r.total, 0) / mockTestsCompleted) * 100
    : 0;

  const overallProgress = Math.round(
    ((bestAptitudeScore / aptitudeQuestions.length) +
      (codingViewedIds.length / codingQuestions.length) +
      (technicalViewedIds.length / technicalQuestions.length) +
      (mockTestsCompleted > 0 ? 1 : 0)) / 4 * 100
  );

  return (
    <section className="progress-page" aria-label="Progress tracking">
      <h2>Your Progress</h2>
      <p className="progress-page__overall">Overall Progress: {overallProgress}%</p>

      <ProgressBar label="Aptitude (best score)" value={bestAptitudeScore} max={aptitudeQuestions.length} />
      <ProgressBar label="Coding Questions Attempted" value={codingViewedIds.length} max={codingQuestions.length} />
      <ProgressBar label="Technical Questions Completed" value={technicalViewedIds.length} max={technicalQuestions.length} />

      <div className="progress-page__mock">
        <p>Mock Tests Completed: {mockTestsCompleted}</p>
        <p>Average Mock Test Score: {averageMockScore.toFixed(1)}%</p>
      </div>
    </section>
  );
}

export default Progress;