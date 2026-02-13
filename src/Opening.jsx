import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import embarkImage from './assets/embark.png'; 
import blurImage from './assets/blur.png'; 
import './App.css';

const REFUSE_TEXTS = [
  "I refuse",
  "Wrong button!",
  "Over here!",
  "Still the wrong one...",
  "Click 'Tell me'!",
  "Are you even trying?",
  "Look to the left!",
  "Warm... warmer...",
  "The other one, silly!",
  "I'm too fast for you.",
  "Okay I'm tired..."
];

const Opening = ({ imageSrc }) => {
  const navigate = useNavigate();
  
  const [showPrompt, setShowPrompt] = useState(false);
  const [refuseStyle, setRefuseStyle] = useState({});
  const [isRefuseVisible, setIsRefuseVisible] = useState(true);
  const [refuseCount, setRefuseCount] = useState(0); 
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    let timer;
    if (showPrompt) {
      timer = setTimeout(() => {
        setIsRefuseVisible(false);
      }, 10000); 
    }
    return () => clearTimeout(timer);
  }, [showPrompt]);

  const handleEmbarkClick = () => {
    setShowPrompt(true);
  };

  const handleConfirmAction = () => {
    setIsTransitioning(true); 

    setTimeout(() => {
      navigate('/reasons'); 
    }, 2000); 
  };

  const runAway = (e) => {
    e.preventDefault(); 
    setRefuseCount((prev) => prev + 1);

    const maxWidth = window.innerWidth - 200; 
    const maxHeight = window.innerHeight - 100;

    const randomX = Math.max(20, Math.floor(Math.random() * maxWidth));
    const randomY = Math.max(20, Math.floor(Math.random() * maxHeight));

    setRefuseStyle({
      position: 'fixed',
      left: `${randomX}px`,
      top: `${randomY}px`,
      transition: 'all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)', 
      zIndex: 1000,
      transform: `rotate(${Math.random() * 10 - 5}deg)`
    });
  };

  const currentRefuseText = REFUSE_TEXTS[Math.min(refuseCount, REFUSE_TEXTS.length - 1)];

  return (
    <div className="opening-container">
      <div className={`black-overlay ${isTransitioning ? 'active' : ''}`} />
      <img 
        src={blurImage} 
        alt="" 
        className={`blur-overlay ${isTransitioning ? 'active' : ''}`} 
      />

      <div className={`opening-fade-in ${isTransitioning ? 'fade-out-content' : ''}`}>
        <div className="opening-card-inner">
          <img 
            src={imageSrc} 
            alt="My Message" 
            className="opening-img" 
          />

          {!showPrompt && (
            <img 
              src={embarkImage} 
              alt="Embark" 
              className="embark-btn"
              onClick={handleEmbarkClick} 
            />
          )}
        </div>

        {showPrompt && (
          <div className="prompt-overlay">
            <div className="prompt-box genshin-popup">
              <div className="genshin-icon-decoration">✨</div>
              <p className="prompt-text">Do you truly wish to know how I feel?</p>
              
              <div className="prompt-buttons">
                <button className="genshin-btn confirm-btn" onClick={handleConfirmAction}>
                  {!isRefuseVisible ? "Just click me!" : "Tell me"}
                </button>
                
                {isRefuseVisible && (
                  <button 
                    className="genshin-btn refuse-btn"
                    style={refuseStyle}
                    onMouseEnter={runAway}
                    onClick={runAway}     
                  >
                    {currentRefuseText}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Opening;