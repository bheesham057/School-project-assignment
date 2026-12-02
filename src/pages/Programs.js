import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const programs = [
  { age: '2-3 years', name: 'Toddler Corner', schedule: 'Mon-Fri, 8:30 AM-12:30 PM', text: 'A gentle first step with sensory play, songs and supportive routines.' },
  { age: '3-4 years', name: 'Pre-Nursery', schedule: 'Mon-Fri, 8:30 AM-1:30 PM', text: 'Communication, creativity and social skills through daily guided discovery.' },
  { age: '4-5 years', name: 'Nursery', schedule: 'Mon-Fri, 8:30 AM-2:30 PM', text: 'Balanced early literacy, numeracy and independence in a playful setting.' },
  { age: '5-6 years', name: 'Kindergarten', schedule: 'Mon-Fri, 8:30 AM-2:30 PM', text: 'A confident school-ready year focused on reading, problem-solving and teamwork.' },
];

function Programs() {
  const [active, setActive] = useState(0);
  const program = programs[active];

  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Find the right start</span><h1>Our programs</h1></div></section>
      <section className="section">
        <div className="container program-layout">
          <div className="program-tabs" role="tablist" aria-label="School programs">
            {programs.map((item, index) => (
              <button type="button" role="tab" aria-selected={active === index} key={item.name} onClick={() => setActive(index)} className={active === index ? 'active' : ''}>
                <span>{item.age}</span>{item.name}
              </button>
            ))}
          </div>
          <article className="program-detail" role="tabpanel">
            <span className="eyebrow">{program.age}</span>
            <h2>{program.name}</h2>
            <p>{program.text}</p>
            <div className="schedule"><strong>Schedule</strong><span>{program.schedule}</span></div>
            <Link className="button button-primary" to="/admission">Request admission</Link>
          </article>
        </div>
      </section>
    </>
  );
}

export default Programs;
