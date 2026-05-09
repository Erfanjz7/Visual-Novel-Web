// import bg from "../assets/images/mainmenu-bg1.jpg"

// import { useEffect, useState } from "react";
// import React from "react";
// import { useNavigate } from "react-router-dom";

// import '../styles/SettingsScreen.css'
// import Backbutton from "../components/ui/BackButton";

// function SettingsScreen() {

//     return(
//         <div className="settings-screen">
//             <div
//                 className= "bg-image"
//                 style={{ 
//                     backgroundImage: `url(${bg})`,
//                 }}
//             />
//             <div className="upper-section">
//                 <Backbutton className="back-button">
//                     back b mola
//                 </Backbutton>
//             </div>
//             <div className="flipbook-text-scan">
//                 <h1>
//                     Suki dayoooouuuuuu
//                 </h1>
//             </div>
//         </div>
//     );

// }

// export default SettingsScreen;


import React, { useState } from 'react';
import '../styles/SettingsScreen.css'
import Backbutton from "../components/ui/BackButton";
import bg from "../assets/images/mainmenu-bg1.jpg"

const SettingsScreen = () => {
  // Audio Settings
  const [masterVolume, setMasterVolume] = useState(100);
  const [musicVolume, setMusicVolume] = useState(80);
  const [sfxVolume, setSfxVolume] = useState(70);
  const [muteAll, setMuteAll] = useState(false);

  // Text Settings
  const [textSpeed, setTextSpeed] = useState(50);
  const [autoModeSpeed, setAutoModeSpeed] = useState(50);
  const [skipSpeed, setSkipSpeed] = useState(80);
  const [fontSize, setFontSize] = useState(18);
  const [textOpacity, setTextOpacity] = useState(90);

  // Display Settings
  const [fullscreen, setFullscreen] = useState(false);
  const [resolution, setResolution] = useState('1920x1080');
  const [backgroundBlur, setBackgroundBlur] = useState(30);

  // Gameplay Settings
  const [clickToAdvance, setClickToAdvance] = useState(true);
  const [autoMode, setAutoMode] = useState(false);
  const [skipUnread, setSkipUnread] = useState(false);
  const [skipReadOnly, setSkipReadOnly] = useState(true);

  // UI Settings
  const [uiTheme, setUiTheme] = useState('sakura');
  const [textboxStyle, setTextboxStyle] = useState('classic');
  const [language, setLanguage] = useState('english');

  const handleFullscreenToggle = () => {
    setFullscreen(!fullscreen);
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const resetToDefaults = () => {
    setMasterVolume(100);
    setMusicVolume(80);
    setSfxVolume(70);
    setMuteAll(false);
    setTextSpeed(50);
    setAutoModeSpeed(50);
    setSkipSpeed(80);
    setFontSize(18);
    setTextOpacity(90);
    setResolution('1920x1080');
    setBackgroundBlur(30);
    setClickToAdvance(true);
    setAutoMode(false);
    setSkipUnread(false);
    setSkipReadOnly(true);
    setUiTheme('sakura');
    setTextboxStyle('classic');
    setLanguage('english');
  };

  return (
    
    <div className="settings-screen">
        <div
                 className= "bg-image"
                 style={{ 
                     backgroundImage: `url(${bg})`,
                 }}
             />
      <Backbutton to="/main-menu" />
      
      <div className="settings-container">
        <h1 className="settings-title">
          <span className="title-decoration">✿</span>
          Settings
          <span className="title-decoration">✿</span>
        </h1>

        <div className="settings-content">
          {/* Audio Settings */}
          <div className="settings-category">
            <h2 className="category-title">
              <span className="category-icon">🎵</span>
              Audio
            </h2>
            <div className="settings-group">
              <div className="setting-item">
                <label>Master Volume</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={masterVolume}
                    onChange={(e) => setMasterVolume(e.target.value)}
                    disabled={muteAll}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{masterVolume}%</span>
                </div>
              </div>

              <div className="setting-item">
                <label>Music Volume</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={musicVolume}
                    onChange={(e) => setMusicVolume(e.target.value)}
                    disabled={muteAll}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{musicVolume}%</span>
                </div>
              </div>

              <div className="setting-item">
                <label>Sound Effects Volume</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sfxVolume}
                    onChange={(e) => setSfxVolume(e.target.value)}
                    disabled={muteAll}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{sfxVolume}%</span>
                </div>
              </div>

              <div className="setting-item toggle-item">
                <label>Mute All</label>
                <div
                  className={`toggle-switch ${muteAll ? 'active' : ''}`}
                  onClick={() => setMuteAll(!muteAll)}
                >
                  <div className="toggle-slider"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Settings */}
          <div className="settings-category">
            <h2 className="category-title">
              <span className="category-icon">📝</span>
              Text
            </h2>
            <div className="settings-group">
              <div className="setting-item">
                <label>Text Speed</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={textSpeed}
                    onChange={(e) => setTextSpeed(e.target.value)}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{textSpeed}</span>
                </div>
              </div>

              <div className="setting-item">
                <label>Auto Mode Speed</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={autoModeSpeed}
                    onChange={(e) => setAutoModeSpeed(e.target.value)}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{autoModeSpeed}</span>
                </div>
              </div>

              <div className="setting-item">
                <label>Skip Speed</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={skipSpeed}
                    onChange={(e) => setSkipSpeed(e.target.value)}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{skipSpeed}</span>
                </div>
              </div>

              <div className="setting-item">
                <label>Font Size</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="12"
                    max="32"
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{fontSize}px</span>
                </div>
              </div>

              <div className="setting-item">
                <label>Text Opacity</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={textOpacity}
                    onChange={(e) => setTextOpacity(e.target.value)}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{textOpacity}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Display Settings */}
          <div className="settings-category">
            <h2 className="category-title">
              <span className="category-icon">🖥️</span>
              Display
            </h2>
            <div className="settings-group">
              <div className="setting-item toggle-item">
                <label>Fullscreen</label>
                <div
                  className={`toggle-switch ${fullscreen ? 'active' : ''}`}
                  onClick={handleFullscreenToggle}
                >
                  <div className="toggle-slider"></div>
                </div>
              </div>

              <div className="setting-item">
                <label>Resolution</label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  className="sakura-select"
                >
                  <option value="1920x1080">1920 × 1080 (Full HD)</option>
                  <option value="1600x900">1600 × 900</option>
                  <option value="1366x768">1366 × 768</option>
                  <option value="1280x720">1280 × 720 (HD)</option>
                  <option value="2560x1440">2560 × 1440 (2K)</option>
                  <option value="3840x2160">3840 × 2160 (4K)</option>
                </select>
              </div>

              <div className="setting-item">
                <label>Background Blur</label>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={backgroundBlur}
                    onChange={(e) => setBackgroundBlur(e.target.value)}
                    className="sakura-slider"
                  />
                  <span className="slider-value">{backgroundBlur}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Gameplay Settings */}
          <div className="settings-category">
            <h2 className="category-title">
              <span className="category-icon">🎮</span>
              Gameplay
            </h2>
            <div className="settings-group">
              <div className="setting-item toggle-item">
                <label>Click to Advance Text</label>
                <div
                  className={`toggle-switch ${clickToAdvance ? 'active' : ''}`}
                  onClick={() => setClickToAdvance(!clickToAdvance)}
                >
                  <div className="toggle-slider"></div>
                </div>
              </div>

              <div className="setting-item toggle-item">
                <label>Auto Mode</label>
                <div
                  className={`toggle-switch ${autoMode ? 'active' : ''}`}
                  onClick={() => setAutoMode(!autoMode)}
                >
                  <div className="toggle-slider"></div>
                </div>
              </div>

              <div className="setting-item toggle-item">
                <label>Skip Unread Text</label>
                <div
                  className={`toggle-switch ${skipUnread ? 'active' : ''}`}
                  onClick={() => setSkipUnread(!skipUnread)}
                >
                  <div className="toggle-slider"></div>
                </div>
              </div>

              <div className="setting-item toggle-item">
                <label>Skip Read Text Only</label>
                <div
                  className={`toggle-switch ${skipReadOnly ? 'active' : ''}`}
                  onClick={() => setSkipReadOnly(!skipReadOnly)}
                >
                  <div className="toggle-slider"></div>
                </div>
              </div>
            </div>
          </div>

          {/* UI Settings */}
          <div className="settings-category">
            <h2 className="category-title">
              <span className="category-icon">🎨</span>
              Interface
            </h2>
            <div className="settings-group">
              <div className="setting-item">
                <label>UI Theme</label>
                <select
                  value={uiTheme}
                  onChange={(e) => setUiTheme(e.target.value)}
                  className="sakura-select"
                >
                  <option value="sakura">Sakura Pink</option>
                  <option value="autumn">Autumn Leaves</option>
                  <option value="winter">Winter Snow</option>
                  <option value="summer">Summer Sky</option>
                  <option value="dark">Dark Mode</option>
                </select>
              </div>

              <div className="setting-item">
                <label>Textbox Style</label>
                <select
                  value={textboxStyle}
                  onChange={(e) => setTextboxStyle(e.target.value)}
                  className="sakura-select"
                >
                  <option value="classic">Classic</option>
                  <option value="modern">Modern</option>
                  <option value="minimal">Minimal</option>
                  <option value="ornate">Ornate</option>
                </select>
              </div>

              <div className="setting-item">
                <label>Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="sakura-select"
                >
                  <option value="english">English</option>
                  <option value="japanese">日本語</option>
                  <option value="chinese">中文</option>
                  <option value="korean">한국어</option>
                  <option value="spanish">Español</option>
                  <option value="french">Français</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="settings-actions">
          <button className="action-button reset-button" onClick={resetToDefaults}>
            <span className="button-icon">↺</span>
            Reset to Defaults
          </button>
          <button className="action-button apply-button">
            <span className="button-icon">✓</span>
            Apply Changes
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="settings-decoration petal-1"></div>
      <div className="settings-decoration petal-2"></div>
      <div className="settings-decoration petal-3"></div>
      <div className="settings-decoration petal-4"></div>
    </div>
  );
};

export default SettingsScreen;
