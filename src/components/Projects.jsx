import React from "react";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Personal Portfolio",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
      description:
        "A modern responsive portfolio website built using React.js and Bootstrap.",
      tech: "React • Bootstrap • CSS",
      github: "https://github.com/",
      demo: "https://vercel.com/",
    },
    {
      id: 2,
      title: "Student Management System",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
      description:
        "A web application to manage student records with CRUD functionality.",
      tech: "React • JavaScript",
      github: "https://github.com/",
      demo: "https://vercel.com/",
    },
    {
      id: 3,
      title: "Weather App",
      image:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800",
      description:
        "A weather forecast application that fetches live weather data using an API.",
      tech: "React • API",
      github: "https://github.com/",
      demo: "https://vercel.com/",
    },
  ];

  return (
    <section id="projects" className="py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">My Projects</h2>
          <p className="text-muted">
            Here are some of my recent projects.
          </p>
        </div>

        <div className="row">

          {projects.map((project) => (
            <div className="col-md-6 col-lg-4 mb-4" key={project.id}>

              <div className="card h-100 shadow project-card">

                <img
                  src={project.image}
                  className="card-img-top"
                  alt={project.title}
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body">

                  <h4>{project.title}</h4>

                  <p>{project.description}</p>

                  <span className="badge bg-primary mb-3">
                    {project.tech}
                  </span>

                  <div className="d-flex justify-content-between">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-dark"
                    >
                      GitHub
                    </a>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      Live Demo
                    </a>

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;