import React from "react";
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiMysql } from "react-icons/si";

function Skills() {
  return (
    <section id="experience">

      <p className="section__text__p1">Explore My</p>
      <h1 className="title">Skills</h1>

      <div className="experience-details-container">

        <div className="article-container">

          <article>
            <FaJava className="icon" size={80}/>
            <div>
              <h3>Java</h3>
            </div>
          </article>

          <article>
            <FaPython className="icon"size={80}/>
            <div>
              <h3>Python</h3>
            </div>
          </article>

          <article>
            <SiMysql className="icon" size={80}/>
            <div>
              <h3>SQL</h3>
            </div>
          </article>

          <article>
            <FaHtml5 className="icon" size={80}/>
            <div>
              <h3>HTML</h3>
            </div>
          </article>

          <article>
            <FaCss3Alt className="icon" size={80}/>
            <div>
              <h3>CSS</h3>
            </div>
          </article>

          <article>
            <FaJs className="icon" size={80}/>
            <div>
              <h3>JavaScript</h3>
            </div>
          </article>

          <article>
            <FaReact className="icon"size={80}/>
            <div>
              <h3>React</h3>
            </div>
          </article>

        </div>

      </div>

    </section>
  );
}

export default Skills;