import React from "react";

const Badge = ({ text, color = "blue", pill = false, outline = false }) => {
  const modifierClass = outline ? "badge--outline" : `badge--${color}`;
  const pillClass = pill ? "badge--pill" : "";

  return <span className={`badge ${modifierClass} ${pillClass}`}>{text}</span>;
};

export default Badge;
