import React from "react";
import "./Buttons.css";

export default function Buttons({
  onNewQuote,
  onToggleLanguage,
  newLabel,
  languageLabel,
}) {
  return (
    <>
      <div className="buttons">
        <button className="primary-button" onClick={onNewQuote}>
          {newLabel}
        </button>
        <button className="outline-button" onClick={onToggleLanguage}>
          {languageLabel}
        </button>
      </div>
    </>
  );
}
