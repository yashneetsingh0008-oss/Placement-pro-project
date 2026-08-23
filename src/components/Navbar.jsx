




import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function navLinkClass({ isActive }) {
    return isActive ? 'active' : '';
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" end className="navbar__brand" onClick={closeMenu}>
          Placement<span className="navbar__brand-accent">Pro</span>
        </NavLink>

        <button
          className="navbar__toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <div id="main-nav" className={`navbar__collapse ${isMenuOpen ? 'open' : ''}`}>
          <nav aria-label="Main navigation">
            <ul className="navbar__links">
              <li><NavLink to="/about" className={navLinkClass} onClick={closeMenu}>About</NavLink></li>
              <li><NavLink to="/aptitude" className={navLinkClass} onClick={closeMenu}>Aptitude</NavLink></li>
              <li><NavLink to="/coding" className={navLinkClass} onClick={closeMenu}>Coding</NavLink></li>
              <li><NavLink to="/technical" className={navLinkClass} onClick={closeMenu}>Technical</NavLink></li>
              <li><NavLink to="/interview" className={navLinkClass} onClick={closeMenu}>HR Interview</NavLink></li>
              <li><NavLink to="/companies" className={navLinkClass} onClick={closeMenu}>Companies</NavLink></li>
              <li><NavLink to="/mock-test" className={navLinkClass} onClick={closeMenu}>Mock Test</NavLink></li>
              <li><NavLink to="/progress" className={navLinkClass} onClick={closeMenu}>Progress</NavLink></li>
            </ul>
          </nav>

          <div className="navbar__auth">
            <NavLink to="/login" className="navbar__login" onClick={closeMenu}>Login</NavLink>
            <NavLink to="/dashboard" className="navbar__cta" onClick={closeMenu}>Dashboard</NavLink>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;