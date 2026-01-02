import React from "react";
import "./LoadingSpinner.css";

const LoadingSpinner = ({ 
  size = "medium", 
  color = "primary", 
  text = "Loading...",
  showText = true 
}) => {
  const spinnerClasses = [
    "spinner",
    `spinner-${size}`,
    `spinner-${color}`
  ].join(" ");

  return (
    <div className="loading-container">
      <div className={spinnerClasses}></div>
      {showText && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
