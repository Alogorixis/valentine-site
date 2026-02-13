import React, { useEffect, useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Opening from './Opening'; 
import Reason from './Reason'; 
import Letter from './Letter'; 
import Final from './Final'; 
import landingImage from './assets/landing2.png'; 
import letterImage from './assets/letter1.png'; 
import openingImage from './assets/opening.png'; 
import blurImage from './assets/blur.png'; 
import windAudio from './assets/Wind.mp3';

const Home = ({ audioRef, hasStarted, setHasStarted }) => {
  const [elements, setElements] = useState([]);
  const [isOpened, setIsOpened] = useState(false); 
  const [isTransitioning, setIsTransitioning] = useState(false); 
  const imageScale = 1.5; 

  const handleUserInteraction = () => {
    if (!hasStarted && audioRef.current) {
      audioRef.current.play().catch(() => console.log("Audio play blocked until interaction"));
      setHasStarted(true);
    }
  };

  const handleLetterClick = (e) => {
    e.stopPropagation();
    handleUserInteraction();
    setIsTransitioning(true);

    setTimeout(() => {
      setIsOpened(true);
      setTimeout(() => setIsTransitioning(false), 1000);
    }, 2000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();
      setElements((prev) => [...prev, { 
        id, 
        left: Math.random() * 120 - 20, 
        duration: Math.random() * 5 + 5, 
        delay: Math.random() * 2,
        type: 'white' 
      }]);
      setTimeout(() => {
        setElements((prev) => prev.filter((el) => el.id !== id));
      }, 10000); 
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mondstadt-night-wrapper" onClick={handleUserInteraction}>
      <div className={`black-overlay ${isTransitioning ? 'active' : ''}`} />
      <img src={blurImage} alt="" className={`blur-overlay ${isTransitioning ? 'active' : ''}`} />

      {!isOpened ? (
        <div className={`image-container ${isTransitioning ? 'fade-out-content' : ''}`}>
          <img 
            src={landingImage} 
            className="custom-img"
            style={{ transform: `scale(${imageScale})` }} 
            alt="Landing Background"
          />
          <img 
            src={letterImage} 
            className={`center-letter ${isTransitioning ? 'zoom-in-animation' : ''}`}
            onClick={handleLetterClick}
            alt="Clickable Letter"
          />
        </div>
      ) : (
        <Opening imageSrc={openingImage} />
      )}

      {elements.map((el) => (
        <div 
          key={el.id} 
          className={`falling-petal ${el.type}`} 
          style={{ 
            left: `${el.left}vw`, 
            animationDuration: `${el.duration}s`, 
            animationDelay: `${el.delay}s` 
          }}
        />
      ))}
    </div>
  );
};

function App() {
  const audioRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio(windAudio);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={<Home audioRef={audioRef} hasStarted={hasStarted} setHasStarted={setHasStarted} />} 
        />
        <Route path="/reasons" element={<Reason />} />
        <Route path="/letter" element={<Letter />} />
        <Route path="/final" element={<Final />} />
      </Routes>
    </Router>
  );
}

export default App;