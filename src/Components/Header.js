import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faClock,
  faEnvelope,
  faPhone,
  faTimes,
} from '@fortawesome/free-solid-svg-icons';
import logo from '../assets/logo.svg';
import '../css/Header.css';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Teachers', to: '/teachers' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <a href="mailto:hello@littlelearners.edu">
              <FontAwesomeIcon icon={faEnvelope} /> hello@littlelearners.edu
            </a>
            <span>
              <FontAwesomeIcon icon={faClock} /> Mon-Fri, 8:00 AM-4:00 PM
            </span>
          </div>
          <a className="topbar-phone" href="tel:+923432423433">
            <FontAwesomeIcon icon={faPhone} /> +92 343 2423433
          </a>
        </div>
      </div>

      <nav className="navbar" aria-label="Primary navigation">
        <div className="container navbar-inner">
          <Link className="brand" to="/" onClick={closeMenu} aria-label="Little Learners home">
            <img src={logo} alt="Little Learners" />
          </Link>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
          </button>

          <div id="main-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
            <Link className="nav-admission" to="/admission" onClick={closeMenu}>
              Apply for admission
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
