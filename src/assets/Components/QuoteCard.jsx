import { useState, useEffect } from "react";
import "./QuoteCard.css";
import "./Buttons";
import bgVideo from "./BackgroundVideo.mp4";

const backupQuotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Arise, awake, and stop not till the goal is reached.",
    author: "Swami Vivekananda",
  },
  {
    text: "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.",
    author: "A. P. J. Abdul Kalam",
  },
];

export default function QuoteCard() {
  const [quote, setQuote] = useState(backupQuotes[0]);
  const [loading, setLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);

  const [favorites, setFavorites] = useState(() => {
    try{
      return JSON.parse(localStorage.getItem("favQuotes")) || [];
    }catch {
      return[];
    }
  });
  const [showFavs, setShowFavs] = useState(false);
  useEffect(() => {
    localStorage.setItem("favQuotes", JSON.stringify(favorites));
  }, [favorites]);

  async function generateNew() {
    setHasGenerated(true);
    setLoading(true);
    setHistory((prev) =>[...prev, quote]);
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      if (!res.ok) throw new Error("Bad response");
      const data = await res.json();
      setQuote({ text: data.quote, author: data.author });
    } catch (err) {
      console.log("API error:", err);
      const randomIndex = Math.floor(Math.random() * backupQuotes.length);
      setQuote(backupQuotes[randomIndex]);
    }
    setLoading(false);
  }
  function goPrevious() {
    if (history.length === 0)return;
    setQuote(history[history.length - 1]);
    setHistory((prev) => prev.slice(0, -1));
  }

  const isFav = favorites.some((f) => f.text === quote.text);

  function toggleFav(){
    if(isFav){
      setFavorites((prev) => prev.filter((f) => f.text !== quote.text));
    } else{
      setFavorites((prev) => [...prev, quote]);
    }
  }

  function removeFav(text){
    setFavorites((prev) => prev.filter((f) => f.text !== text));
  }

  async function copyQuote(){
    const textToCopy = `"${quote.text}" - ${quote.author}`;
    try{
      await navigator.clipboard.writeText(textToCopy);
    }catch(err){
      const temp = document.createElement("textarea");
      temp.value = textToCopy;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <>
      <section id="Hero">
      <video autoPlay muted loop playsInline className="background-video">
      <source src={bgVideo} type="video/mp4" />
      </video>
        <div className="hero-overlay" />

  <div className="hero-content">
  {favorites.length > 0 && (
  <div className="fav-wrapper">
    <button className="fav-pill" onClick={() => setShowFavs(!showFavs)}>
      <span>
        ♥ Favorites <span className="fav-count">{favorites.length}</span>
      </span>
      <span>{showFavs ? "▴ close" : "▾ open"}</span>
    </button>

    {showFavs && (
      <div className="fav-list">
        {favorites.map((f) => (
          <div className="fav-item" key={f.text}>
            <div>
              <p className="fav-text">{f.text}</p>
              <small>{f.author}</small>
            </div>
            <button className="fav-remove" onClick={() => removeFav(f.text)}>
              Remove
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
)}
        <div className="quote-container">
          <div className="quote-card">
          <button
          className={`heart-btn ${isFav ? "active" : ""}`}
          onClick={toggleFav}
          aria-label="Add to favorites">
              <svg viewBox="0 0 24 24">
              <path d="M12 21s-7-4.6-9.5-9C.9 8.8 2.4 4 6 4c2 0 3.400 1.100 4 2.200h4C14.600 5.100 16 4 18 4c3.600 0 5.100 4.800 3.500 8-2.500 4.400-9.500 9-9.500 9z" />
              </svg>
          </button>
            <div className="quote-mark" aria-hidden="true">
              &ldquo;
            </div>
            <p className="quote-text">{quote.text}</p>
            <div className="quote-author">
              <div className="quote-line"></div>
              <p className="author">{quote.author}</p>
            </div>
          </div>
        </div>
        <div className="buttons">
        <button
        className="btn outline-btn"
        onClick={goPrevious}
        disabled={history.length === 0}
        >
          Previous
        </button>
          <button
            className="btn red-btn"
            onClick={generateNew}
          >
          {hasGenerated ? "Generate New" : "Generate"}
          </button>
          <button className="btn outline-btn" onClick={copyQuote}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        </div>
      </section>
    </>
  );
}
