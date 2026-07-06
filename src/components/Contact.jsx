import React from "react";

function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Contact Me</h2>
          <p className="text-muted">
            Feel free to contact me for projects, internships, or collaboration.
          </p>
        </div>

        <div className="row">

          {/* Contact Information */}
          <div className="col-lg-5 mb-4">

            <div className="card shadow border-0 p-4 mb-4">
              <h4 className="mb-3">Get In Touch</h4>

              <p>
                I'm always interested in discussing new opportunities and
                exciting projects.
              </p>

              <hr />

              <h6>📧 Email</h6>
              <p>sapna@example.com</p>

              <h6>📱 Phone</h6>
              <p>+91 98765 43210</p>

              <h6>📍 Location</h6>
              <p>Lucknow, Uttar Pradesh, India</p>

              <hr />

              <div className="d-flex gap-3">

                <a href="#" className="btn btn-dark">
                  GitHub
                </a>

                <a href="#" className="btn btn-primary">
                  LinkedIn
                </a>

              </div>

            </div>

          </div>

          {/* Contact Form */}
          <div className="col-lg-7">

            <div className="card shadow border-0 p-4">

              <form>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="SAPNA MAURYA"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="sapna@example.com"
                    />
                  </div>

                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    rows="6"
                    className="form-control"
                    placeholder="Write your message..."
                  ></textarea>
                </div>

                <button className="btn btn-primary btn-lg">
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;