import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">

        <div className="row">

          {/* Portfolio Info */}
          <div className="col-lg-4 mb-4">
            <h3 className="fw-bold text-info">
              SAPNA MAURYA
            </h3>

            <p>
              Frontend Developer passionate about building beautiful,
              responsive, and user-friendly websites using React.js,
              JavaScript, HTML, CSS, and Bootstrap.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-4 mb-4">
            <h4>Quick Links</h4>

            <ul className="list-unstyled">

              <li>
                <a href="#hero" className="text-white text-decoration-none">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="text-white text-decoration-none">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="text-white text-decoration-none">
                  Skills
                </a>
              </li>

              <li>
                <a href="#services" className="text-white text-decoration-none">
                  Services
                </a>
              </li>

              <li>
                <a href="#projects" className="text-white text-decoration-none">
                  Projects
                </a>
              </li>

              <li>
                <a href="#contact" className="text-white text-decoration-none">
                  Contact
                </a>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-4 mb-4">

            <h4>Contact</h4>

            <p>📧 sapna@example.com</p>

            <p>📱 +91 98765 43210</p>

            <p>📍 Lucknow, Uttar Pradesh, India</p>

            <div className="mt-3">

              <a
                href="#"
                className="btn btn-outline-light me-2"
              >
                GitHub
              </a>

              <a
                href="#"
                className="btn btn-info text-white"
              >
                LinkedIn
              </a>

            </div>

          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">

          <p className="mb-0">
            © 2026 SAPNA MAURYA | All Rights Reserved
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;