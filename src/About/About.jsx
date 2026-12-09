import React from 'react'
import './About.css'

export default function About() {
  return (
    <section id="about-hero">
    <div className="about-label">
      <span></span>
      ABOUT
    </div>
    <h1>A small place for a good line.</h1>
    <p className='description'>
    Random Quote Generator shows you one quote at a time. Press a button, 
    get a new one, and read it in English or in Hindi. 
    </p>
    <div className="about-cards">
      <div className='card'>
        <div class="icon">↻</div>
        <h2>One click, one quote</h2>
        <p>
          Every press of New quote picks aquoteat random 
          from the collection.
        </p>
      </div>
      <div className='card'>
        <div class="icon">◎</div>
        <h2>Words that inspire</h2>
        <p>
        Explore inspiring and meaningful quotes
        that bring a little motivation to your day.
        </p>
      </div>
      <div className='card'>
        <div class="icon">▣</div>
        <h2>Made for reading</h2>
        <p>
          Large type, plenty of space and nothing else 
          on the page to get in the way.
        </p>
      </div>
    </div>
    </section>
  )
};