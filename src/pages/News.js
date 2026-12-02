import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons';

const articles = [
  { date: '18 April 2026', category: 'Community', title: 'Spring family picnic', text: 'Families joined an afternoon of games, storytelling and shared lunch on the school garden.' },
  { date: '06 May 2026', category: 'Learning', title: 'Young scientists week', text: 'Our children explored bubbles, magnets and growing plants through simple, safe investigations.' },
  { date: '22 May 2026', category: 'Wellbeing', title: 'Kindness project begins', text: 'Each class is sharing ways to make school more welcoming through art and everyday acts of care.' },
];

function News() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">School journal</span><h1>News &amp; activities</h1></div></section>
      <section className="section">
        <div className="container news-grid">
          {articles.map((article) => (
            <article className="news-card" key={article.title}>
              <span className="category">{article.category}</span>
              <div className="news-date"><FontAwesomeIcon icon={faCalendarDays} /> {article.date}</div>
              <h2>{article.title}</h2>
              <p>{article.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default News;
