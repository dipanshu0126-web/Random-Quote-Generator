import React from 'react'
import './MusicButton.css'
import { useState, useRef, useEffect } from "react";
import bgMusic from "./BackgroundMusic.mp3";

export default function MusicButton() {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;
        audio.volume = 0.4;

        audio.play()
        .then(() => setPlaying(true))
        .catch(() =>{

            const start = () =>{
                audio.play().then(() => setPlaying(true)).catch(() =>{});
                window.removeEventListener("click", start);
                window.removeEventListener("touchstart", start);
            };
            window.addEventListener("click", start);
            window.addEventListener("touchstart", start);
            
        });
    }, []);

    function toggleMusic() {
        const audio = audioRef.current;
        if(playing){
            audio.pause();
            setPlaying(false);
        }else{
            audio.play();
            setPlaying(true);
        }
    }
  return (
    <>
        <audio audio ref={audioRef} src={bgMusic} loop />
        <button
        className="music-btn"
        onClick={toggleMusic}
        aria-label={playing ? "Mute Music" : "Play Music"}
        >
            {playing ? "🔊" : "🔇"}
        </button>
    </>
  )
}
