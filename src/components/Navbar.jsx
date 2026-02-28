import React from "react";

function Navbar() {
  return (
    <nav id="desktop-nav">
      <div className="logo">Samay Bhagat</div>

      <div>
        <ul className="nav-links">
          <li><a href="#profile">Home</a></li>
          <li><a href="#about">Education</a></li>
          <li><a href="#experience">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;