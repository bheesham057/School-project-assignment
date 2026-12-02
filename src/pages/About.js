import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF, FaGithub, FaInstagram, FaTiktok, FaYoutube,
} from 'react-icons/fa';

const socials = [
  ['TikTok', FaTiktok, 'https://www.tiktok.com/@bheesham057'],
  ['Facebook', FaFacebookF, 'https://www.facebook.com/bheesham057'],
  ['Instagram', FaInstagram, 'https://www.instagram.com/bheesham057'],
  ['YouTube', FaYoutube, 'https://www.youtube.com/@bheesham057'],
  ['GitHub', FaGithub, 'https://github.com/bheesham057'],
];

function About() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Our story</span><h1>About Little Learners</h1></div></section>
      <section className="section">
        <div className="container two-column">
          <div>
            <span className="eyebrow">Growing together</span>
            <h2>Childhood deserves care, curiosity and room to shine</h2>
            <p>Little Learners is a welcoming early education community for children ages 2-6. We combine purposeful play, social development and strong foundations in literacy and numeracy.</p>
            <p>Our teachers observe each child's interests and create an inclusive learning environment where progress is celebrated at every pace.</p>
            <Link className="button button-primary" to="/contact">Meet the school</Link>
          </div>
          <div className="values-grid">
            {[['01', 'Safety', 'Thoughtful routines and secure spaces'], ['02', 'Joy', 'Learning experiences that feel exciting'], ['03', 'Respect', 'Every child and family belongs'], ['04', 'Growth', 'Progress through encouragement']].map(([num, title, text]) => (
              <article key={title}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section developer-section">
        <div className="container">
          <div className="developer-profile">
            <div className="developer-avatar">BS</div>
            <div>
              <span className="developer-label">DEV BY BHEESHAM057</span>
              <h2>Bheesham Shastri</h2>
              <p className="role">Full-stack developer and UI/UX designer</p>
              <p>I build accessible, responsive and practical digital experiences that combine clean design with reliable engineering.</p>
            </div>
            <div className="developer-socials">
              {socials.map(([label, Icon, url]) => (
                <a href={url} target="_blank" rel="noreferrer" key={label} aria-label={label}><Icon /><span>{label}</span></a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
