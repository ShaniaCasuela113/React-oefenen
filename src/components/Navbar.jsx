import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">📚 Boekenbibliotheek</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">Over Ons</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
