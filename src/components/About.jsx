import React from "react";
import myImg from "../assets/images/one.png";

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">About Me</h2>
          <p className="text-muted">
            Get to know more about me.
          </p>
        </div>

        <div className="row align-items-center">

          {/* Image */}
          <div className="col-lg-5 text-center mb-4 mb-lg-0">
            <img
              src={myImg}
              alt="Sapna Maurya"
              className="img-fluid rounded shadow-lg"
              style={{
                width: "350px",
                height: "450px",
                objectFit: "cover",
                borderRadius: "20px",
              }}
            />
          </div>

          {/* About Content */}
          <div className="col-lg-7">

            <h3 className="fw-bold mb-3">
              Hi, I'm <span className="text-primary">Sapna Maurya</span>
            </h3>

            <p className="text-secondary">
              I am a passionate React JS Developer who enjoys building
              responsive and user-friendly web applications.
              I have a strong foundation in HTML, CSS, JavaScript,
              Bootstrap, and React JS.
            </p>

            <p className="text-secondary">
              I enjoy learning new technologies and solving real-world
              problems through clean and efficient code.
            </p>

            <div className="row mt-4">

              <div className="col-md-6">
                <h5 className="fw-bold">Personal Details</h5>

                <p><strong>Name:</strong> Sapna Maurya</p>

                <p><strong>Role:</strong> React JS Developer</p>

                <p><strong>Email:</strong> youremail@gmail.com</p>

                <p><strong>Location:</strong> India</p>
              </div>

              <div className="col-md-6">
                <h5 className="fw-bold">Education</h5>

                <p>
                  <strong>Bachelor's Degree</strong>
                </p>

                <p>Computer Science / IT</p>

                <p>Frontend Development</p>

                <p>React JS Enthusiast</p>
              </div>

            </div>

            <div className="mt-4">

              <a
                href="#contact"
                className="btn btn-primary me-3"
              >
                Contact Me
              </a>

              <a
                href="#projects"
                className="btn btn-outline-primary"
              >
                My Projects
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;