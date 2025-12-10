import React from "react";
import "./orbs.css";

function FloatingOrbs({ color }) {
  return (
    <div className="orbs-container">
      <div className="orb orb1" style={{ background: color }} />
      <div className="orb orb2" style={{ background: color, opacity: 0.65 }} />
      <div className="orb orb3" style={{ background: color, opacity: 0.45 }} />
    </div>
  );
}

export default FloatingOrbs;
