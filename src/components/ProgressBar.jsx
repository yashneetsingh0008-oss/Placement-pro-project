import '../styles/progressbar.css';

function ProgressBar({ label, value, max }) {
  const percentage = max > 0 ? Math.round((value / max) * 100) : 0;

  return (
    <div className="progress-bar">
      <div className="progress-bar__label">
        <span>{label}</span>
        <span>{value} / {max}</span>
      </div>
      <div className="progress-bar__track">
        <div className="progress-bar__fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;