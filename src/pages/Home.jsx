import { useNavigate } from 'react-router-dom';
import '../styles/home.css';

const categories = [
  { id: 1, title: 'Aptitude', description: 'Quantitative, logical & verbal practice.', path: '/aptitude' },
  { id: 2, title: 'Coding', description: 'Arrays, strings, sorting, recursion & more.', path: '/coding' },
  { id: 3, title: 'Technical Interview', description: 'OOP, DBMS, OS and core CS questions.', path: '/technical' },
  { id: 4, title: 'HR Interview', description: 'Common questions with sample answers.', path: '/interview' },
  { id: 5, title: 'Companies', description: 'Company-wise preparation guides.', path: '/companies' },
  { id: 6, title: 'Mock Tests', description: 'Timed practice with instant scoring.', path: '/mock-test' },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__badge">🚀 Your Placement Prep Starts Here</span>

          <h1 className="hero__title">
            Prepare Smarter.
            <br />
            <span className="hero__title--accent">Get Placed Faster.</span>
          </h1>

          <p className="hero__subtitle">
            Placement Pro is your all-in-one placement preparation platform — practice aptitude,
            coding, and interviews, and build your career with confidence.
          </p>

          <div className="hero__actions">
            <button className="hero__btn hero__btn--primary" onClick={() => navigate('/aptitude')}>
              Start Preparing &rarr;
            </button>
            <button className="hero__btn hero__btn--secondary" onClick={() => navigate('/about')}>
              Explore Features
            </button>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">500+</span>
              <span className="hero__stat-label">Coding Problems</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-number">10+</span>
              <span className="hero__stat-label">Companies</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-number">1000+</span>
              <span className="hero__stat-label">Students</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features" aria-label="Preparation categories">
        <div className="features__heading">
          <h2>Everything you need to prepare</h2>
          <p>Six focused areas, tracked automatically as you practice.</p>
        </div>

        <div className="features__grid">
          {categories.map((category) => (
            <button key={category.id} className="feature-card" onClick={() => navigate(category.path)}>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <span className="feature-card__arrow" aria-hidden="true">&rarr;</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;




