import React from 'react'
import "./Header.css"

export default function Header() {
  return (
      <nav>
        <div className='nav-left'>
          <a href='#Hero'>RANDOM QUOTE</a>
        </div>
        <div className='nav-right'>
          <ul>
            <li><a href='#Hero'>Home</a></li>
            <li><a href='#about-hero'>About</a></li>
            <li><a href='#faq-container'>FAQ</a></li>
          </ul>
        </div>
      </nav>
  );
}
