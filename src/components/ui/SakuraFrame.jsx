import React from 'react';
import '../../styles/SakuraFrame.css'; // Import the CSS file

function SakuraFrame() {
  return (
    <div className="sakura-frame">
      <div className="corner corner-top-left"></div>
      <div className="corner corner-top-right"></div>
      <div className="corner corner-bottom-left"></div>
      <div className="corner corner-bottom-right"></div>
      
      <div className="branch branch-top-left"></div>
      <div className="branch branch-top-right"></div>
      <div className="branch branch-bottom-left"></div>
      <div className="branch branch-bottom-right"></div>
      
      {[...Array(20)].map((_, i) => (
        <div key={i} className="petal"></div>
      ))}
    </div>
  );
}

export default SakuraFrame;
