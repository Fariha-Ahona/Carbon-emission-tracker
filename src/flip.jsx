import React from "react";
import { Link } from "react-router-dom";

const FlipCard = ({ imgSrc, title, backText, bgColor, to }) => {
  const cardContent = (
    <div className={`flip-card w-64 h-40 shadow-lg rounded-lg ${bgColor}`}>
      <div className="flip-card-inner transition-transform duration-500 ease-in-out hover:rotate-y-180 relative w-full h-full">
        <div className="flip-card-front absolute w-full h-full flex flex-col justify-center items-center p-4 bg-white rounded-lg backface-hidden">
          <img src={imgSrc} alt={title} className="w-12 h-12 mb-2" />
          <h3 className="text-lg font-bold">{title}</h3>
        </div>
        <div className="flip-card-back absolute w-full h-full flex items-center justify-center p-4 bg-green-700 text-white rounded-lg rotate-y-180 backface-hidden">
          <p>{backText}</p>
        </div>
      </div>
    </div>
  );

  return to ? <Link to={to}>{cardContent}</Link> : cardContent;
};

export default FlipCard;
