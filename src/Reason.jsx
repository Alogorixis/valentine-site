import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Reason.css';
import lineArt from './assets/lineart.png'; 
import revealBtn from './assets/reveal.png'; 

const REASONS_DATA = [
  { 
    id: 1, 
    title: "Your Dedication", 
    desc: "You’re always calling yourself lazy, but I see how hard you actually work. Even though you had a lot on your plate, you always made sure to do them on time.",
    note: "It’s okay to be lazy sometimes, baby. Resting is also good for your body."
  },
  { 
    id: 2, 
    title: "Your Mind", 
    desc: "To me, you're actually a smart person. I admire how you get things done even when it's hard, overwhelming, or when you're in a difficult situation.",
    note: "I hope that whenever you need to rant or just need someone to listen, you can always count on me. I’ll be here for you."
  },
  { 
    id: 3, 
    title: "Your Vibe", 
    desc: "You call yourself an introvert, pero you have such a comfortable aura. I really love just vibing with you. Between the jokes, the memes, and those weird “mash-up” words na medyo naiintindihan ko naman, you’re just such a fun person to be around. You always know how to make me laugh, kahit tinatawag mo akong conyo at matanda.",
    note: "I hope that I can also make you smile and laugh."
  },
  { 
    id: 4, 
    title: "Your Charm", 
    desc: "I know you think you’re not pogi, pero for me, you’re incredibly handsome. I really, really like you. I love how you can be super cute one moment, tapos the next ang cool mo na agad. You’re exactly my type…",
    note: "Even if you weren’t, your vibe alone would still make me fall for you."
  },
  { 
    id: 5, 
    title: "Your Heart", 
    desc: "I really admire how much you care about other people. You always look out for them and make sure they’re okay, and that says so much about your heart. You’re so cheerful and supportive, and that warmth you give to others is one of the things I love most about you.",
    note: "I really do like you alot, don't I?"
  }
];

const Reason = () => {
  const navigate = useNavigate();
  const [openIds, setOpenIds] = useState([]);
  const [elements, setElements] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const allOpened = openIds.length === REASONS_DATA.length;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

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
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  const handleRevealClick = () => {
    setIsExiting(true);
    setTimeout(() => {
      navigate('/letter');
    }, 800);
  };

  const toggleReason = (id) => {
    if (isExiting) return;
    setOpenIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className={`reason-page mondstadt-night-wrapper ${isExiting ? 'exit-active' : ''}`}>
      <div className={`lineart-bg ${isVisible ? 'fade-in' : ''} ${isExiting ? 'exit-slide' : ''}`}>
        <img src={lineArt} alt="" className="background-img" />
      </div>

      <div className={`reason-content-layer ${isExiting ? 'exit-slide' : ''}`}>
        <header className={`reason-header ${isVisible ? 'slide-up' : ''}`}>
          <h1>Reasons Why I Like You</h1>
          <p className="instruction-text">Tap each heart to reveal one reason.</p>
        </header>

        <div className="scrollable-reasons">
          {REASONS_DATA.map((reason, index) => {
            const isOpen = openIds.includes(reason.id);
            return (
              <div 
                key={reason.id} 
                className={`reason-box ${isVisible ? 'slide-up' : ''} ${isOpen ? 'active' : ''}`}
                style={{ transitionDelay: isExiting ? '0s' : `${index * 0.15}s` }}
                onClick={() => toggleReason(reason.id)}
              >
                <div className="box-container">
                  <div className="heart-wrapper">
                    <span className="heart-icon">{isOpen ? '♥' : '♡'}</span>
                  </div>
                  
                  <div className="text-stack">
                    <span className="reason-title">{reason.title}</span>
                    {isOpen && (
                      <div className="reason-desc-container">
                        <p className="reason-desc">{reason.desc}</p>
                        <p className="reason-note">
                          {reason.note}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {allOpened && (
            <div className="reveal-container animate-pop-in">
              <img 
                src={revealBtn} 
                alt="Reveal Secret" 
                className="reveal-button-img" 
                onClick={handleRevealClick} 
              />
            </div>
          )}
        </div>
      </div>

      {elements.map((el) => (
        <div 
          key={el.id} 
          className={`falling-petal ${el.type} ${isExiting ? 'exit-fade' : ''}`} 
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

export default Reason;