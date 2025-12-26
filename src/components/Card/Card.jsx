import React from 'react';
import './Card.css';

export default function Card({ image, title, desc }) {
  return (
    <div className="card-container">
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-img" />
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
      </div>
    </div>
  )
}