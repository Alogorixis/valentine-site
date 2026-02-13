import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Letter.css';
import lineArt2 from './assets/lineart2.png';
import message from './assets/message.png';
import message1 from './assets/message1.png';
import moreBtn from './assets/more.png'; 

const useTypewriter = (text, speed = 30) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text.charAt(index));
        setIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [index, text, speed]);

  return displayText;
};

const Letter = () => {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [elements, setElements] = useState([]); 
  const [showMore, setShowMore] = useState(false); 
  
  const fullText = `Crazy no? It's been about a month na since I first started talking to you. I still remember how I was the one who approached you first and sobrang thankful ako that I did. I never regretted sending that message, even though it was almost midnight that time. Honestly, it's one of the best decisions I've made.

I just want to be clear and honest with you. Gusto talaga kitang i-pursue romantically... I want to be someone special in your life, hopefully your boyfriend. I know long-distance relationships can be hard, and hindi lahat open sa ganun, but I just want to ask if you're willing to try if you're open to the idea of us.

I really like you, Red. I want to get to know you more your thoughts, your dreams, your little habits, everything about you. And I want to assure you that this isn't just infatuation or a random spark. Pinag-isipan ko 'to, and I'm sure about how I feel. I genuinely want to pursue you with sincerity, patience, and pure intentions.`;

  const typewriterText = useTypewriter(fullText, 25);

  useEffect(() => {
    if (typewriterText.length === fullText.length) {
      const moreTimer = setTimeout(() => {
        setShowMore(true);
      }, 5000); 
      return () => clearTimeout(moreTimer);
    }
  }, [typewriterText, fullText]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);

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

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={`letter-page ${loaded ? 'fade-in' : ''}`}>
      <div className="letter-bg-container">
        <img src={lineArt2} alt="" className="letter-lineart" />
      </div>

      <div className="letter-layout">
        <div className="letter-left">
          <div className={`screenshot-frame straight-frame ${loaded ? 'fade-in-delayed-5' : ''}`}>
            <img src={message} alt="First Message" className="screenshot-img" />
          </div>
          <div className={`screenshot-frame straight-frame ${loaded ? 'fade-in-delayed-10' : ''}`}>
            <img src={message1} alt="Reply" className="screenshot-img" />
          </div>
        </div>

        <div className="letter-center">
          <div className="letter-paper genshin-border">
            <p style={{ whiteSpace: 'pre-line' }}>
              {typewriterText}
              {typewriterText.length < fullText.length && <span className="cursor">|</span>}
            </p>

            <div className={`more-btn-container ${showMore ? 'visible' : ''}`}>
              <img 
                src={moreBtn} 
                alt="More" 
                className="more-button-img" 
                onClick={() => navigate('/final')}
              />
            </div>
          </div>
        </div>

        <div className="letter-right-balance" />
      </div>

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

export default Letter;