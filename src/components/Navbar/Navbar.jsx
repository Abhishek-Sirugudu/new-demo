import React from 'react'
import './Navbar.css'

export default function Navbar() {
    return (
        <nav className='nav-bar'>
            <div className="nav-left">
                <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/mxB4QWroREiqZZW4/pavan_logo-removebg-preview-5vbTcby7sH7DNO6I.png" alt="Pavan Global Logo" className="logo-img" />
            </div>
            
            <div className="nav-right">
                <ul className="nav-links">
                    <li><a href="#home" className="active">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#products">Products</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="#services">Services</a></li>
                </ul>
            </div>
        </nav>
    )
}