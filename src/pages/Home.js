import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCalendarDays, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import Card from '../Components/Card';
import img1 from '../assets/images/img-2.png';

const stats = [
  ['12+', 'Years of care'],
  ['18', 'Qualified educators'],
  ['240+', 'Happy learners'],
  ['8:1', 'Learning ratio'],
];

const news = [
  { title: 'Spring family picnic', date: '18 April 2026', text: 'An afternoon of games, food and shared memories for our whole school community.' },
  { title: 'Young scientists week', date: '06 May 2026', text: 'Hands-on experiments help our little learners discover how the world works.' },
];

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Admissions open for 2026-27</span>
            <h1>Play, learn &amp; grow together</h1>
            <p>We give every child a safe, joyful place to build confidence, friendships and a lifelong love of learning.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/admission">Apply for admission <FontAwesomeIcon icon={faArrowRight} /></Link>
              <Link className="button button-secondary" to="/programs">Explore programs</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src={img1} alt="Children enjoying a class activity" />
          </div>
        </div>
      </section>

      <section className="stats-section" aria-label="School statistics">
        <div className="container stats-grid">
          {stats.map(([value, label]) => (
            <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Our offerings</span>
            <h2>Learning made meaningful</h2>
            <p>Thoughtfully designed experiences support every area of early childhood development.</p>
          </div>
          <Card limit={6} />
        </div>
      </section>

      <section className="section about-preview">
        <div className="container two-column">
          <div className="preview-art">
            <div className="preview-number"><strong>12</strong><span>years of<br />trusted care</span></div>
          </div>
          <div>
            <span className="eyebrow">Why families choose us</span>
            <h2>A warm start for curious minds</h2>
            <p>Our small classes, experienced teachers and balanced curriculum help children feel known, capable and excited to learn.</p>
            <ul className="check-list">
              <li><FontAwesomeIcon icon={faCheckCircle} /> Child-centered classrooms</li>
              <li><FontAwesomeIcon icon={faCheckCircle} /> Regular parent progress updates</li>
              <li><FontAwesomeIcon icon={faCheckCircle} /> Safe, secure and inclusive campus</li>
            </ul>
            <Link className="text-link" to="/about">Discover our approach <FontAwesomeIcon icon={faArrowRight} /></Link>
          </div>
        </div>
      </section>

      <section className="section news-preview">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">From the school</span>
            <h2>Recent news &amp; activities</h2>
          </div>
          <div className="news-grid">
            {news.map((item) => (
              <article className="news-card" key={item.title}>
                <div className="news-date"><FontAwesomeIcon icon={faCalendarDays} /> {item.date}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="text-link" to="/news">Read update <FontAwesomeIcon icon={faArrowRight} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
