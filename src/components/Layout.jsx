import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScoreSummary from './ScoreSummary';

function Layout({ latestAptitudeResult }) {
  return (
    <div className="app">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <ScoreSummary latestResult={latestAptitudeResult} />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;