function ScoreSummary({ latestResult }) {
  if (!latestResult) return null;

  return (
    <div className="score-summary">
      <p>Last Aptitude Attempt: {latestResult.score} / {latestResult.total}</p>
    </div>
  );
}

export default ScoreSummary;