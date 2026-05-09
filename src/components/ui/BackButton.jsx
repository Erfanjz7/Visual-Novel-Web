import { useEffect, useState } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import  "../../styles/BackButton.css"

const Backbutton = ({ to, className = ''}) => {
    const navigate = useNavigate();

    const handleBack = () =>{
        if(to){
            navigate(to);
        } else {
            navigate(-1);
        }
    };




    return(
        <button onClick={handleBack} className="back-button">
            <span className="back-arrow">←</span>
            <span className="back-text">Back</span>
        </button>
    );
};


export default Backbutton;