import React from 'react'
import './Services.css'
import Card from '../Card/Card'

export default function Services() {
  const servicesData = [
    {
      id: 1,
      title: "Import Services",
      image: "https://images.unsplash.com/photo-1721579248996-d8055cb778ab?auto=format&fit=crop&w=400&h=280",
      desc: "We source high-quality food products from trusted suppliers worldwide and handle all aspects of the import process, including documentation, customs clearance, and logistics."
    },
    {
      id: 2,
      title: "Export Services",
      image: "https://images.unsplash.com/photo-1700718008794-3db41f8d6c16?auto=format&fit=crop&w=400&h=280",
      desc: "We help businesses expand their reach by facilitating the export of their products to international markets, ensuring compliance with regulations and timely delivery."
    },
    {
      id: 3,
      title: "Trade Consulting",
      image: "https://images.unsplash.com/photo-1542992015-4a0b729b1385?auto=format&fit=crop&w=400&h=280",
      desc: "Leverage our expertise in international trade to navigate complex regulations, identify new market opportunities, and optimize your supply chain strategies."
    },
    {
      id: 4,
      title: "Quality Assurance",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&h=280",
      desc: "We implement rigorous quality control measures to ensure that all products meet international standards. Our team conducts thorough inspections at various stages."
    },
    {
      id: 5,
      title: "Customer Support",
      image: "https://images.unsplash.com/photo-1626863905121-3b0c0ed7b94c?auto=format&fit=crop&w=400&h=280",
      desc: "Our dedicated customer support team is available to address your inquiries, provide updates on shipments, and resolve any issues promptly to ensure satisfaction."
    },
    {
      id: 6,
      title: "Logistics Management",
      image: "https://images.unsplash.com/photo-1518527989017-5baca7a58d3c?auto=format&fit=crop&w=400&h=280",
      desc: "We coordinate all aspects of transportation to ensure your products are delivered efficiently. Our network of partners enables us to offer comprehensive solutions."
    }
  ];

  return (
    <section className='services-section' id="services">
      <div className="services-header">
        <h2 className="services-title">Our Services</h2>
        <p className="services-subtitle">
          We offer comprehensive trading solutions tailored to meet your specific 
          requirements, ensuring smooth and efficient transactions across international borders.
        </p>
      </div>

      <div className="services-grid">
        {servicesData.map((service) => (
          <Card 
            key={service.id}
            image={service.image}
            title={service.title}
            desc={service.desc}
          />
        ))}
      </div>
    </section>
  )
}