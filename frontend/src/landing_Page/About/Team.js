
import React from "react";

function Team() {
  return (
    <div className="container">
      {/* Section Heading */}
      <div className="row p-3 mt-4 mt-md-5 border-top">
        <div className="col-12">
          <h1 className="text-center">People</h1>
        </div>
      </div>

      {/* Team Content */}
      <div
        className="row p-3 text-muted align-items-center"
        style={{ lineHeight: "1.8", fontSize: "1.1rem" }}
      >
        {/* Profile */}
        <div className="col-12 col-md-5 col-lg-4 p-3 text-center">
          <img
            src="media/images/shravan.png"
            alt="Shravan Thakare - Founder of Kubera"
            className="img-fluid rounded-circle"
            style={{
              width: "100%",
              maxWidth: "280px",
              aspectRatio: "1 / 1",
              objectFit: "cover",
            }}
          />

          <h4 className="mt-4 mt-md-5">Shravan Thakare</h4>
          <h6>Founder & Developer</h6>
        </div>

        {/* Description */}
        <div className="col-12 col-md-7 col-lg-8 p-3 p-md-4">
          <p>
            I started building Kubera with the vision of making stock
            trading and investing more accessible, intuitive, and
            user-friendly. My focus is on developing a modern platform
            that combines clean design, useful investment tools, and
            technology to simplify the trading experience.
          </p>

          <p>
            As the developer behind Kubera, I aim to continuously
            improve the platform, explore new technologies, and create
            solutions that help users understand and navigate the
            stock market more confidently.
          </p>

          <p>
            Outside of development, I enjoy learning new technologies,
            solving problems, and building projects that turn ideas
            into practical applications.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
