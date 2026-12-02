import React from 'react';
import { FaEnvelope } from 'react-icons/fa';

const teachers = [
  { initials: 'AM', name: 'Ayesha Malik', role: 'Head of Early Years', focus: 'Play-based learning and family partnerships' },
  { initials: 'RK', name: 'Rohan Khan', role: 'Kindergarten Lead', focus: 'Literacy, inquiry and confident transitions' },
  { initials: 'SN', name: 'Sara Noor', role: 'Nursery Educator', focus: 'Creative arts and social development' },
  { initials: 'HJ', name: 'Hira Javed', role: 'Toddler Educator', focus: 'Routines, sensory play and wellbeing' },
];

function Teachers() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Meet our team</span><h1>People who help children flourish</h1></div></section>
      <section className="section">
        <div className="container">
          <div className="teacher-grid">
            {teachers.map((teacher) => (
              <article className="teacher-card" key={teacher.name}>
                <div className="teacher-avatar">{teacher.initials}</div>
                <h2>{teacher.name}</h2>
                <h3>{teacher.role}</h3>
                <p>{teacher.focus}</p>
                <a href={`mailto:${teacher.name.toLowerCase().replace(' ', '.')}@littlelearners.edu`} aria-label={`Email ${teacher.name}`}><FaEnvelope /> Contact</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Teachers;
