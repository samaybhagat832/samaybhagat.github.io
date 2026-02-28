import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import samay from "../assets/samay.png"
import resume from "../assets/SamayBhagatResume.pdf";

function Profile() {
  return (
    <section id="profile">

      <div className="section__pic-container">
        <img src={samay} alt="profile" />
      </div>

      <div className="section__text">

        <p className="section__text__p1">Hello, I'm</p>

        <h1 className="title">Samay Bhagat</h1>

        <p className="section__text__p2">Software Developer</p>

        <div class="btn-container">

          <a href={resume} target="_blank">
             <button className="btn btn-color-2">Download Resume</button>
          </a>
          
          <a href="#contact">
                <button className="btn btn-color-1">
                 Contact Info
                 </button>
          </a>
        </div>

        <div id="socials-container">

          <a href="https://linkedin.com/in/samay-bhagat-a5410a22b" target="_blank">
            <FaLinkedin className="icon" size={30}/>
          </a>

          <a href="https://github.com/samaybhagat832" target="_blank">
            <FaGithub className="icon" size={30}/>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Profile;