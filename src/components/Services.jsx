import React from "react";

function Services() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "I create responsive and modern websites using HTML, CSS, JavaScript and React JS.",
    },
    {
      icon: "⚛️",
      title: "React Development",
      description:
        "Building fast and interactive single-page applications with React JS.",
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description:
        "Designing websites that work perfectly on mobile, tablet and desktop devices.",
    },
    {
      icon: "🎨",
      title: "UI Design",
      description:
        "Creating clean, attractive and user-friendly interfaces with Bootstrap.",
    },
    {
      icon: "🚀",
      title: "Performance Optimization",
      description:
        "Improving website speed, performance and user experience.",
    },
    {
      icon: "🛠️",
      title: "Website Maintenance",
      description:
        "Updating, fixing bugs and maintaining websites for better performance.",
    },
  ];

  return (
    <section id="services" className="py-5 bg-light">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">My Services</h2>
          <p className="text-muted">
            What I can do for you
          </p>
        </div>

        {/* Service Cards */}
        <div className="row">

          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4 mb-4" key={index}>

              <div
                className="card h-100 shadow border-0 text-center p-4 service-card"
                style={{
                  transition: "0.3s",
                  borderRadius: "15px",
                }}
              >
                <div
                  style={{
                    fontSize: "55px",
                  }}
                >
                  {service.icon}
                </div>

                <h4 className="mt-3">
                  {service.title}
                </h4>

                <p className="text-muted">
                  {service.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;