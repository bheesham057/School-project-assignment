import React, { useState } from 'react';

function Admission() {
  const [submitted, setSubmitted] = useState(false);

  function submit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">2026-27 admissions</span><h1>Admission enquiry</h1></div></section>
      <section className="section">
        <div className="container admission-layout">
          <div>
            <span className="eyebrow">Simple next steps</span>
            <h2>Start your child's learning journey</h2>
            <ol className="admission-steps">
              <li><strong>1</strong><div><b>Submit an enquiry</b><span>Tell us a little about your child.</span></div></li>
              <li><strong>2</strong><div><b>Visit the campus</b><span>Meet teachers and explore a classroom.</span></div></li>
              <li><strong>3</strong><div><b>Complete registration</b><span>Receive the required forms and fee details.</span></div></li>
            </ol>
          </div>
          <form className="form-card" onSubmit={submit}>
            {submitted && <div className="form-success" role="status">Your admission enquiry has been received. The admissions team will contact you.</div>}
            <div className="form-row">
              <label>Child's name<input name="childName" required placeholder="Child's name" /></label>
              <label>Date of birth<input name="birthDate" type="date" required /></label>
            </div>
            <label>Interested program<select name="program" required defaultValue=""><option value="" disabled>Select a program</option><option>Toddler Corner</option><option>Pre-Nursery</option><option>Nursery</option><option>Kindergarten</option></select></label>
            <div className="form-row">
              <label>Parent/guardian name<input name="parentName" required placeholder="Full name" /></label>
              <label>Phone number<input name="phone" type="tel" required placeholder="+92..." /></label>
            </div>
            <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
            <button className="button button-primary" type="submit">Submit enquiry</button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Admission;
