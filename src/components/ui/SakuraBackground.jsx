// SakuraBackground.jsx
import React, { useEffect, useRef } from 'react';
import '../../styles/SakuraBackground.css';

function SakuraBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Generate sakura petals
    const sakuraCount = 30;
    const sakuraVariants = ['', 'light', 'dark'];
    
    for (let i = 0; i < sakuraCount; i++) {
      const petal = document.createElement('div');
      petal.className = `sakura-petal ${sakuraVariants[Math.floor(Math.random() * sakuraVariants.length)]}`;
      
      // Random horizontal position
      petal.style.left = `${Math.random() * 100}%`;
      
      // Random animation duration (slower fall)
      const duration = 8 + Math.random() * 8; // 8-16 seconds
      petal.style.animationDuration = `${duration}s`;
      
      // Random delay
      petal.style.animationDelay = `${Math.random() * 5}s`;
      
      // Random horizontal drift
      const drift = (Math.random() - 0.5) * 200; // -100px to 100px
      petal.style.setProperty('--drift', `${drift}px`);
      
      // Random size variation
      const scale = 0.7 + Math.random() * 0.6; // 0.7 to 1.3
      petal.style.transform = `scale(${scale})`;
      
      container.appendChild(petal);
    }

    // Generate autumn leaves
    const leafCount = 20;
    const leafVariants = ['', 'orange', 'red', 'yellow', 'brown'];
    
    for (let i = 0; i < leafCount; i++) {
      const leaf = document.createElement('div');
      leaf.className = `autumn-leaf ${leafVariants[Math.floor(Math.random() * leafVariants.length)]}`;
      
      // Random horizontal position
      leaf.style.left = `${Math.random() * 100}%`;
      
      // Random animation duration (medium fall speed)
      const duration = 6 + Math.random() * 6; // 6-12 seconds
      leaf.style.animationDuration = `${duration}s`;
      
      // Random delay
      leaf.style.animationDelay = `${Math.random() * 4}s`;
      
      // Random horizontal drift
      const drift = (Math.random() - 0.5) * 300; // -150px to 150px
      leaf.style.setProperty('--drift', `${drift}px`);
      
      // Random rotation
      const rotation = Math.random() * 720; // 0 to 720 degrees
      leaf.style.setProperty('--rotation', `${rotation}deg`);
      
      // Random size variation
      const scale = 0.6 + Math.random() * 0.8; // 0.6 to 1.4
      leaf.style.transform = `scale(${scale})`;
      
      container.appendChild(leaf);
    }

    // Generate sparkles
    const sparkleCount = 15;
    
    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      
      // Random horizontal position
      sparkle.style.left = `${Math.random() * 100}%`;
      
      // Random animation duration (fast)
      const duration = 4 + Math.random() * 4; // 4-8 seconds
      sparkle.style.animationDuration = `${duration}s`;
      
      // Random delay
      sparkle.style.animationDelay = `${Math.random() * 3}s`;
      
      container.appendChild(sparkle);
    }

    // Cleanup function
    return () => {
      container.innerHTML = '';
    };
  }, []);

  return <div ref={containerRef} className="sakura-background"></div>;
}

export default SakuraBackground;
