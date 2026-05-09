import bgImage1 from "../assets/images/mainmenu-bg1.jpg"
import bgImage2 from "../assets/images/mainmenu-bg2.png"
import bgImage3 from "../assets/images/mainmenu-bg3.png"
import bgImage4 from "../assets/images/mainmenu-bg4.jpg"
import bgImage5 from "../assets/images/mainmenu-bg5.jpeg"
import menuMusic from "../assets/musics/main-theme.mp3"

import { useEffect, useState } from "react";
import React from "react";
import { useRef } from "react";
import { tr } from "framer-motion/client";
import { useNavigate } from "react-router-dom";

import "../styles/MainMenu.css"


const backgrounds = [bgImage1, bgImage2, bgImage3, bgImage4, bgImage5];

function MainMenu() {
    const[isPlaying , setIsPlaying] = useState(false);
    const[volume , setVolume] = useState(0.5);
    const[currentIndex , setCurrentIndex] = useState(0);
    const[fade, setFade] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const intervalTime = 10000;
        const fadeDuration = 3000;

        const intervalId = setInterval(() => {
            setFade(false);

            setTimeout(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % backgrounds.length);
                setFade(true);
            },fadeDuration);
        },intervalTime);

        return () => clearInterval(intervalId);
    }, []);



    const audioRef = useRef(null);

    const playMusic = () => {
        if (!audioRef.current){
            audioRef.current = new Audio(menuMusic);
            audioRef.current.loop = true;
            audioRef.current.volume = volume;
        }

        if(!isPlaying) {
            audioRef.current.play();
            setIsPlaying(true);
        }else {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    };

    const changeVolume = (e) => {
        const vol = parseFloat(e.target.value);
        setVolume(vol);
        if(audioRef.current) {
            audioRef.current.volume = vol;
        }
    };


    return (
        <div classname="main-menu">
            <div
                className={`bg-image ${fade ? "fade-in" : "fade-out"}`}
                style={{ backgroundImage: `url(${backgrounds[currentIndex]})` }}
            />

            <div className="upper-section">
                <div className="title-div">
                    <h1 className="title-h1">
                        <span>
                            Watashi
                        </span> 
                        <span>
                            no
                        </span>
                        <span>
                            Laito
                        </span>
                        <span>
                            Nobelu
                        </span>
                        <span>
                            ehe ;)
                        </span>
                    </h1>
                </div>

                <div className="music-div">
                    <div className="music-btn-div">
                        <button 
                            className= {`music-button ${isPlaying ? "playing" : "stopped"}`}
                            onClick={playMusic}
                        >
                            {isPlaying ? "🔊" : "🔈"}
                            {/* {isPlaying ? "Stop Music" : "Play Music"} */}
                        </button>
                    {/* </div> */}
                        {/* <div className="music-vol-div"> */}
                            {/* <label className="volume-control-div"> */}
                                
                                {/* <input className="volume-control"
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={volume}
                                    onChange={changeVolume}
                                /> */}
                            {/* </label> */}
                        </div>
                    </div>
            </div>
            <div className="menu-buttons-div">
                <div className="menu-buttons">
                    <button className="menu-button">
                        New Game
                    </button>
                    <button className="menu-button">
                        Continue
                    </button>
                    <button className="menu-button">
                        Load Game
                    </button>
                    <button className="menu-button">
                        Extras
                    </button>
                    <button 
                    className="menu-button"
                    onClick={() => navigate("/settings")}
                    >
                        Settings
                    </button>
                    <button className="menu-button">
                        Exit
                    </button>
                </div>
            </div>
        </div>
    );
}

export default MainMenu;