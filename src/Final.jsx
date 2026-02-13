import React, { useState, useEffect } from 'react';
import './Final.css';
import lineArt3 from './assets/lineart3.png';

const useTypewriter = (text, speed = 30) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text.charAt(index));
        setIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (index === text.length && !isTypingComplete) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsTypingComplete(true);
    }
  }, [index, text, speed, isTypingComplete]);

  return { displayText, isTypingComplete };
};

const Final = () => {
  const [loaded, setLoaded] = useState(false);
  const [elements, setElements] = useState([]);
  
  const fullText = `Like this illustration na ginawa ko, one day gusto ko sanang bigyan ka ng violet flowers sa birthdays, special events, Valentine's, Christmas, at kahit sa mga random days lang, it doesnt have to be a grand occasion.

I know the medical field is really hard, and that you'll be even busier than before as you keep moving forward, but worry not I'll still support you and cheer for your tagumpay. I truly mean it. This little and old rafbubu is always here to wish for your success in life.

Siguro one day, yung "I like you" ko ay magiging "I love you" a time when I could cook for you, hug you tightly, kiss you for real, and truly care for you.

Happy Valentine's, Redcedrick Co the future doctor I genuinely like and admire.`;

  const { displayText, isTypingComplete } = useTypewriter(fullText, 25);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true);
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
    <div className={`final-page ${loaded ? 'fade-in' : ''}`}>
      <div className="final-bg-container">
        <img src={lineArt3} alt="Background Art" className="final-lineart" />
      </div>

      <div className="final-layout">
        <div className="final-left-space" />
        <div className="final-right-content">
          <div className="final-paper genshin-border">
            <p style={{ whiteSpace: 'pre-line' }}>
              {displayText}
              {!isTypingComplete && <span className="cursor">|</span>}
            </p>
          </div>
        </div>
      </div>

      {elements.map((el) => (
        <div 
          key={el.id} 
          className="falling-petal white" 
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

export default Final;