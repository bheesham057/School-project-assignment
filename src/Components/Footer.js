import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa';

const socialLinks = [
  { label: 'TikTok', icon: FaTiktok, url: 'https://www.tiktok.com/@bheesham057' },
  { label: 'Facebook', icon: FaFacebookF, url: 'https://www.facebook.com/bheesham057' },
  { label: 'Instagram', icon: FaInstagram, url: 'https://www.instagram.com/bheesham057' },
  { label: 'YouTube', icon: FaYoutube, url: 'https://www.youtube.com/@bheesham057' },
  { label: 'GitHub', icon: FaGithub, url: 'https://github.com/bheesham057' },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">Little Learners</p>
          <p>A caring kindergarten community where children learn through play, discovery and belonging.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            <Link to="/about">About us</Link>
            <Link to="/programs">Programs</Link>
            <Link to="/teachers">Teachers</Link>
            <Link to="/news">News</Link>
          </div>
        </div>
        <div className="developer-card">
          <span className="developer-label">DEV BY BHEESHAM057</span>
          <h3>Bheesham Shastri</h3>
          <p>Full-stack developer and UI/UX designer</p>
          <div className="social-links">
            {socialLinks.map(({ label, icon: Icon, url }) => (
              <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; {new Date().getFullYear()} Little Learners</span>
        <span>Developed by <a href="https://github.com/bheesham057" target="_blank" rel="noreferrer">@bheesham057</a></span>
      </div>
    </footer>
  );
}

export default Footer;
