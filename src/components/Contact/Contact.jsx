import React from 'react'
import './Contact.css'

export default function Contact() {
  return (
    <section className='contact-section' id="contact">
      <div className="contact-container">
        
        <div className="contact-left">
          <h2 className="contact-title">Get in touch</h2>
          <p className="contact-desc">
            Have questions or ready to start a partnership? Reach out to our team 
            and we'll be happy to assist you.
          </p>

          <div className="contact-details">
            <div className="detail-item">
              <h4>Phone</h4>
              <p>+971 545676868</p>
            </div>

            <div className="detail-item">
              <h4>Email</h4>
              <p>info@pavanglobaltrading.ae</p>
            </div>

            <div className="detail-item">
              <h4>Business Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 2:00 PM</p>
              <p>Sunday: Closed</p>
            </div>

            <div className="detail-item">
              <h4>Address</h4>
              <p>Sky Courts Towers, Tower F, Flat no 2102,</p>
              <p>Dubai Land, Wadi Al Safa 5,</p>
              <p>Dubai, UAE</p>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <form className="contact-form">
            
            <div className="form-group">
              <label>Name*</label>
              <input type="text" placeholder="Your name" required />
            </div>

            <div className="form-group">
              <label>Last name*</label>
              <input type="text" placeholder="Your last name" required />
            </div>

            <div className="form-group">
              <label>Email*</label>
              <input type="email" placeholder="Your email address" required />
            </div>

            <div className="form-group">
              <label>Message*</label>
              <textarea placeholder="Enter your message" rows="5" required></textarea>
            </div>

            <button type="submit" className="submit-btn">Submit</button>

          </form>
        </div>

      </div>
    </section>
  )
}