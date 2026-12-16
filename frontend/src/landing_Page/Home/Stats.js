import React from "react";

function Stats() {
  return (
    <div className="container py-4">
      <div className="row align-items-center g-4 p-lg-4">

        {/* Left Section */}
        <div className="col-12 col-lg-6 px-3 px-lg-5">
          <h1 className="fs-2 mb-4">
            Trust with confidence
          </h1>

          <h2 className="fs-4">Customer-first always</h2>
          <p className="text-muted mb-4">
            That's why 1.3+ crore customers trust Kubera
            with ₹3.5+ lakh crores worth of equity investments.
          </p>

          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted mb-4">
            No gimmicks, spam, "gamification", or annoying
            push notifications. High quality apps that you
            use at your pace, the way you like.
          </p>

          <h2 className="fs-4">The Kubera universe</h2>
          <p className="text-muted mb-4">
            Not just an app, but a whole ecosystem. Our
            investments in 30+ fintech startups offer you
            tailored services specific to your needs.
          </p>

          <h2 className="fs-4">Do better with money</h2>
          <p className="text-muted mb-4">
            With initiatives like Nudge and Kill Switch,
            we don't just facilitate transactions, but
            actively help you do better with your money.
          </p>
        </div>

  
        <div className="col-12 col-lg-6 px-3 px-lg-5">
          <img
            src="media/images/ecosystem.png"
            alt="Zerodha ecosystem"
            className="img-fluid w-100"
          />

          <div className="d-flex flex-column flex-sm-row
                          justify-content-center align-items-center
                          gap-3 mt-4">

            <a href="#" className="text-decoration-none">
              Explore our products
              <i className="fa fa-long-arrow-right ms-2"></i>
            </a>

            <a href="#" className="text-decoration-none">
              Try Kite demo
              <i className="fa fa-long-arrow-right ms-2"></i>
            </a>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Stats;
