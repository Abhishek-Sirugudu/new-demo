import React from 'react'
import './Hero.css'

export default function Hero() {
  return (
    <section className='hero-section'>
      <div className="hero-left">
        <h1 className="hero-title">
          Your Trusted Partner in <br />
          Global Trading
        </h1>
        
        <p className="hero-description">
          Pavan Global Trading FZ LLC specializes in importing and 
          exporting premium quality food products, connecting markets 
          across the globe with excellence and reliability.
        </p>
        
        <button className="contact-btn">
          Contact Us
        </button>
      </div>

      <div className="hero-right">
        <img 
          src="https://images.unsplash.com/photo-1729502178824-3ddcc5dab46a?auto=format&fit=crop&w=570&h=624" 
          alt="Shipping Port" 
          className="hero-image" 
        />
      </div>
    </section>
  )
}