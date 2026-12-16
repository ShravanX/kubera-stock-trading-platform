
import React from "react";

function Universe() {
  const platforms = [
    {
      image: "media/images/smallcaseLogo.png",
      name: "Thematic investment platform",
    },
    {
      image: "media/images/streakLogo.png",
      name: "Algo & strategy planning",
    },
    {
      image: "media/images/sensibullLogo.svg",
      name: "Option trading platform",
    },
    {
      image: "media/images/zerodhaFundhouse.png",
      name: "Asset management",
    },
    {
      image: "media/images/goldenpiLogo.png",
      name: "Bonds trading platform",
    },
    {
      image: "media/images/dittoLogo.png",
      name: "Personalized advice on life and health insurance.",
    },
  ];

  return (
    <div className="container mt-4 mt-md-5">
      <div className="row text-center justify-content-center">

        <div className="col-12">
          <h1 className="mb-3">The Kubera Universe</h1>
          <p className="text-muted px-2 px-md-0">
            Extend your trading and investment experience even further
            with our partner platforms.
          </p>
        </div>

        {platforms.map((platform, index) => (
          <div
            className="col-6 col-md-4 p-3 p-md-4 mt-3 mt-md-4"
            key={index}
          >
            <img
              src={platform.image}
              alt={platform.name}
              className="img-fluid mb-3"
              style={{
                maxWidth: "150px",
                maxHeight: "70px",
                objectFit: "contain",
              }}
            />

            <p className="text-muted small mb-0">
              {platform.name}
            </p>
          </div>
        ))}

        <div className="col-12 mt-4 mb-5">
          <button
            className="btn btn-primary btn-lg px-4"
            style={{ maxWidth: "100%" }}
          >
            Signup Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Universe;
