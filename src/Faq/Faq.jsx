import React from 'react'
import './Faq.css'

export default function Faq() {
  return (
    <section id='faq-container'>
        <div className="faq-label">
      <span></span>
      FAQ
    </div>
    <h1>Questions, answered.</h1>
    <details className='faq-item'>
  <summary> 1. How does the random quote works?</summary>
  <p>Each time you click the New Quote button, the app randomly selects a quote from its collection and displays it on the card.</p>
</details>
    <details className='faq-item'>
  <summary> 2. Can the same quote appear twice in a row?</summary>
  <p>Yes, it's possible. Since quotes are selected randomly, the same quote may appear again by chance.</p>
</details>
    <details className='faq-item'>
  <summary> 3. Where do the quotes come from?</summary>
  <p>The app uses a collection of inspiring, thoughtful, and meaningful quotes from different authors and thinkers.</p>
</details>
    <details className='faq-item'>
  <summary> 4. Can I get a new quote anytime?</summary>
  <p>Absolutely! Just click the New Quote button whenever you want to discover a new thought or inspiration.</p>
</details>
    </section>
  )
}
