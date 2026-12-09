import React, { useState } from 'react'
import "./Header.css"

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
      <nav>
        <div className='nav-left'>
          <a href='#Hero'>RANDOM QUOTE</a>
        </div>

        <button
          className='menu-toggle'
          onClick={() => setOpen(!open)}
          aria-label='Menu'
        >
          {open ? "✕" : "☰"}
        </button>

        <div className={`nav-right ${open ? "open" : ""}`}>
          <ul>
            <li><a href='#Hero' onClick={() => setOpen(false)}>Home</a></li>
            <li><a href='#about-hero' onClick={() => setOpen(false)}>About</a></li>
            <li><a href='#faq-container' onClick={() => setOpen(false)}>FAQ</a></li>
          </ul>
        </div>
      </nav>
  );
}