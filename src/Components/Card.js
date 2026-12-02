import React from 'react';
import { FaPalette, FaRunning, FaBookOpen, FaMusic, FaGlobe, FaHandsHelping } from 'react-icons/fa';

const offerings = [
  { icon: FaPalette, title: 'Creative Arts', text: 'Painting, craft and imaginative play that build confidence and expression.', color: '#ff9b24' },
  { icon: FaRunning, title: 'Sports & Play', text: 'Safe indoor and outdoor activities for coordination, teamwork and fitness.', color: '#00bbae' },
  { icon: FaBookOpen, title: 'Early Literacy', text: 'Story-led learning that grows vocabulary, listening and early reading skills.', color: '#7456e8' },
  { icon: FaMusic, title: 'Music & Movement', text: 'Rhythm, songs and movement sessions that encourage joyful participation.', color: '#ef6c85' },
  { icon: FaGlobe, title: 'Discovery', text: 'Hands-on science and nature projects that make curiosity part of every day.', color: '#4386d8' },
  { icon: FaHandsHelping, title: 'Life Skills', text: 'Age-appropriate routines that support independence and kindness.', color: '#57a773' },
];

function Card({ limit }) {
  const visibleCards = typeof limit === 'number' ? offerings.slice(0, limit) : offerings;

  return (
    <div className="offering-grid">
      {visibleCards.map(({ icon: Icon, title, text, color }) => (
        <article className="offering-card" key={title}>
          <div className="offering-icon" style={{ backgroundColor: `${color}18`, color }}>
            <Icon aria-hidden="true" />
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export default Card;
