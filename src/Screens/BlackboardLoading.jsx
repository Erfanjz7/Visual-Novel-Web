import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/BlackboardLoading.css';

const BlackboardLoading = ({ dialogue = "Welcome to our story...", navigateTo = '/main-menu' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showBlackboard, setShowBlackboard] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [canClick, setCanClick] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    // Fade in
    setTimeout(() => setIsVisible(true), 100);
    
    // Start blackboard animation after fade in
    setTimeout(() => setShowBlackboard(true), 800);
    
    // Start text animation
    setTimeout(() => setShowText(true), 2000);
    
    // Show prompt and enable clicking
    const textDuration = dialogue.length * 50 + 1000;
    setTimeout(() => {
      setShowPrompt(true);
      setCanClick(true);
    }, 2000 + textDuration);
  }, [dialogue]);

  const handleClick = () => {
    if (!canClick) return;
    
    setIsFadingOut(true);
    setTimeout(() => {
      navigate(navigateTo);
    }, 1000); // Wait for fade out animation
  };

  const chalkParticles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 30 - 10,
    delay: Math.random() * 0.5,
    duration: 1 + Math.random() * 0.5
  }));

  return (
    <div 
      className={`blackboard-loading ${isVisible ? 'visible' : ''} ${isFadingOut ? 'fading-out' : ''}`}
      onClick={handleClick}
    >
      <div className={`blackboard ${showBlackboard ? 'show' : ''}`}>
        <div className="blackboard-content">
          {showText && (
            <>
              <div className="chalk-pen">
                {chalkParticles.map(particle => (
                  <div
                    key={particle.id}
                    className="chalk-dust"
                    style={{
                      left: `${particle.left}px`,
                      animationDelay: `${particle.delay}s`,
                      animationDuration: `${particle.duration}s`
                    }}
                  />
                ))}
              </div>
              <p className="dialogue-text">{dialogue}</p>
            </>
          )}
        </div>
      </div>
      
      {showPrompt && (
        <div className="continue-prompt">
          Click anywhere to continue
        </div>
      )}
    </div>
  );
};

export default BlackboardLoading;
