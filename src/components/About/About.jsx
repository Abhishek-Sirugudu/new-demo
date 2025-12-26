import React from 'react'
import './About.css'

export default function About() {
  return (
    <section className='about-section' id="about">
      <div className="about-left">
        <h2 className="about-title">About Us</h2>
        
        <p className="about-description">
          Pavan Global Trading FZ LLC is a premier import-export 
          company based in Dubai, UAE. With years of experience in 
          international trade, we have established ourselves as a 
          reliable partner for businesses seeking quality food products 
          from around the world.
        </p>

        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-number">150+</span>
            <span className="stat-label">Happy clients</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">15</span>
            <span className="stat-label">Years of experience</span>
          </div>
        </div>
      </div>

      <div className="about-right">
        <img 
          src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=606&h=496" 
          alt="Our Team" 
          className="about-image" 
        />
      </div>
    </section>
  )
}