import React from "react";

function Projects() {
  return (
    <section id="projects">

      <p className="section__text__p1">Browse My Recent</p>
      <h1 className="title">Projects</h1>

      <div className="about-containers">

        <div className="details-container color-container">

          <h2 className="project-title">Phishing URL Detection</h2>

          <p>
            Uses Random Forest ML algorithm for URL classification.
            Accuracy: 97%. Classifies URLs as safe or unsafe.
          </p>
            {/* <div className="btn-container">
            <a href="https://github.com">
              <button className="btn btn-color-2 project-btn">GitHub</button>
            </a>
          </div> */}
          

        </div>

        <div className="details-container color-container">

          <h2 className="project-title">Cloth Renting Website</h2>

          <p>
            Built with HTML, CSS, JavaScript and React.
            Allows users to browse and rent clothes online.
          </p>
              {/* <div className="btn-container">
            <a href="https://github.com">
              <button className="btn btn-color-2 project-btn">GitHub</button>
            </a>
          </div> */}
         

        </div>

        <div className="details-container color-container">

          <h2 className="project-title">AI-ML Video Dehazing</h2>

          <p>
            Uses Dark Channel Prior and OpenCV to remove fog/haze
            from real-time video input.
          </p>

          {/* <div className="btn-container">
            <a href="https://github.com">
              <button className="btn btn-color-2 project-btn">GitHub</button>
            </a>
          </div> */}

        </div>

      </div>

    </section>
  );
}

export default Projects;