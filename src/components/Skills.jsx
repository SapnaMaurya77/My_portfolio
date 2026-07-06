import React from "react";

function Skills() {
  const skills = [
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "Bootstrap", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React JS", level: 85 },
    { name: "Git & GitHub", level: 80 },
  ];

  return (
    <section id="skills" className="py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">My Skills</h2>
          <p className="text-muted">
            Technologies I use to build responsive web applications.
          </p>
        </div>

        <div className="row">

          {/* Progress Bars */}
          <div className="col-lg-6">

            {skills.map((skill, index) => (
              <div className="mb-4" key={index}>

                <div className="d-flex justify-content-between">
                  <strong>{skill.name}</strong>
                  <span>{skill.level}%</span>
                </div>

                <div className="progress" style={{ height: "10px" }}>
                  <div
                    className="progress-bar bg-primary"
                    role="progressbar"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>

              </div>
            ))}

          </div>

          {/* Skill Cards */}
          <div className="col-lg-6">

            <div className="row">

              <div className="col-6 mb-4">
                <div className="card shadow text-center p-3 h-100">
                  <h3>🌐</h3>
                  <h5>Frontend</h5>
                  <p className="text-muted">
                    HTML, CSS, Bootstrap
                  </p>
                </div>
              </div>

              <div className="col-6 mb-4">
                <div className="card shadow text-center p-3 h-100">
                  <h3>⚛️</h3>
                  <h5>React JS</h5>
                  <p className="text-muted">
                    Components, Props, Hooks
                  </p>
                </div>
              </div>

              <div className="col-6 mb-4">
                <div className="card shadow text-center p-3 h-100">
                  <h3>💻</h3>
                  <h5>JavaScript</h5>
                  <p className="text-muted">
                    ES6, DOM, API Integration
                  </p>
                </div>
              </div>

              <div className="col-6 mb-4">
                <div className="card shadow text-center p-3 h-100">
                  <h3>🔧</h3>
                  <h5>Tools</h5>
                  <p className="text-muted">
                    Git, GitHub, VS Code
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;