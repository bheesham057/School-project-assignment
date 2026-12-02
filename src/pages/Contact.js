import React, { useState } from 'react';
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Contact() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Get in touch</span><h1>Contact us</h1></div></section>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <h2>We would love to hear from you</h2>
            <p>Questions about a program or planning a visit? Our office team will be happy to help.</p>
            <div className="contact-item"><FontAwesomeIcon icon={faLocationDot} /><div><strong>Visit</strong><span>14/A, Kilix Home Tower, New York</span></div></div>
            <div className="contact-item"><FontAwesomeIcon icon={faPhone} /><div><strong>Call</strong><a href="tel:+923432423433">+92 343 2423433</a></div></div>
            <div className="contact-item"><FontAwesomeIcon icon={faEnvelope} /><div><strong>Email</strong><a href="mailto:hello@littlelearners.edu">hello@littlelearners.edu</a></div></div>
          </div>
          <form className="form-card" onSubmit={submit}>
            {sent && <div className="form-success" role="status">Thank you! Your message has been prepared for the school office.</div>}
            <label>Full name<input name="name" required placeholder="Your name" /></label>
            <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
            <label>Message<textarea name="message" required rows="5" placeholder="How can we help?" /></label>
            <button className="button button-primary" type="submit">Send message</button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Contact;
