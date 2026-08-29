import React from "react";
import { FaSpinner } from "react-icons/fa";

const Loader = ({ size = 24, text = "" }) => {
  return (
    <div className="loader">
      <FaSpinner className="loader__icon" size={size} />
      {text && <span className="loader__text">{text}</span>}
    </div>
  );
};

export default Loader;