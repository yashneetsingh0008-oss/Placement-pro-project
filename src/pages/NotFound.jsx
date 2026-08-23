import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found" aria-label="Page not found">
      <h2>404 — Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Go back home</Link>
    </section>
  );
}

export default NotFound;