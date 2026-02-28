import React from "react";

function Education() {
  return (
    <section id="about">

      <p className="section__text__p1">Get To Know More</p>
      <h1 className="title">Education</h1>

      <div className="about-containers">

        <div className="details-container">
          <h3>B.Tech</h3>
          <p>
            Nutan College Of Engineering And Research <br />
            Talegaon, Pune <br />
            2021 – 2025 <br />
            CGPA: 7.46
          </p>
        </div>

        <div className="details-container">
          <h3>12th</h3>
          <p>
            People College Of Science <br />
            Yavatmal <br />
            2020 – 2021 <br />
            Percentage: 97.50%
          </p>
        </div>

        <div className="details-container">
          <h3>10th</h3>
          <p>
            Vishwa Bharti Vidya Mandir School <br />
            Yavatmal <br />
            2018 – 2019 <br />
            Percentage: 90.60%
          </p>
        </div>

      </div>

    </section>
  );
}

export default Education;