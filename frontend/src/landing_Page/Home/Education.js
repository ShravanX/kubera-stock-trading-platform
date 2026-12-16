import React from "react";

function Education() {
  return (
    <div className="container my-5">
      <div className="row align-items-center g-4">

        {/* Image Section */}
        <div className="col-12 col-lg-6 text-center">
          <img
            src="media/images/education.svg"
            alt="Market education"
            className="img-fluid w-75"
          />
        </div>

        {/* Text Section */}
        <div className="col-12 col-lg-6 px-3 px-lg-4">
          <h1 className="mb-3 fs-2">
            Free and open market education
          </h1>

          <p className="text-muted">
            Varsity, the largest online stock market education
            book in the world, covering everything from the
            basics to advanced trading.
          </p>

          <a href="#" className="text-decoration-none">
            Varsity
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>

          <p className="mt-4 text-muted">
            TradingQ&A, the most active trading and investment
            community in India for all your market-related queries.
          </p>

          <a href="#" className="text-decoration-none">
            TradingQ&A
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>
        </div>

      </div>
    </div>
  );
}

export default Education;
