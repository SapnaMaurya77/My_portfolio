import React from "react";
import myImg from "../assets/images/one.png";

function Hero() {
  return (
    <section
      id="hero"
      className="container py-5"
      style={{ minHeight: "90vh" }}
    >
      <div className="row align-items-center">

        {/* Left Side */}
        <div className="col-lg-6">
          <h4 className="text-primary">Hello, I'm</h4>

          <h1 className="display-3 fw-bold">
            SAPNA <span className="text-primary">MAURYA</span>
          </h1>

          <h3 className="text-secondary mb-4">
            React JS Developer
          </h3>

          <p className="lead">
            I build beautiful, responsive and user-friendly websites
            using React.js, JavaScript, HTML, CSS and Bootstrap.
            I enjoy creating modern web applications and learning
            new technologies.
          </p>

          <div className="mt-4">

            <a href="#contact" className="btn btn-primary btn-lg me-3">
              Hire Me
            </a>

            <a href="#projects" className="btn btn-outline-dark btn-lg">
              View Projects
            </a>

          </div>
        </div>

        {/* Right Side */}
        <div className="col-lg-6 text-center mt-5 mt-lg-0">

          <img
            src={myImg}
            alt="Sapna Maurya"
            className="img-fluid rounded-circle shadow-lg"
            style={{
              width: "370px",
              height: "370px",
              objectFit: "cover",
              border: "8px solid #0d6efd"
            }}
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;