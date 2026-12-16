import React from "react";

function Pricing() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-4">

        <div className="col-12 col-lg-4">
          <h1 className="mb-4">Unbeatable pricing</h1>

          <p className="text-muted">
            We pioneered the concept of discount broking and
            price transparency in India. Flat fees and no
            hidden charges.
          </p>

          <a href="#" className="text-decoration-none">
            See pricing
            <i className="fa fa-long-arrow-right ms-2"></i>
          </a>
        </div>

        
        <div className="d-none d-lg-block col-lg-1"></div>

        <div className="col-12 col-lg-7">
          <div className="row g-0 text-center">

            <div className="col-6 border p-3 p-md-4">
              <h1 className="display-6" class="fw-bold">₹0</h1>
              <p className="mb-0">
                Free equity delivery and direct mutual funds
              </p>
            </div>

            <div className="col-6 border p-3 p-md-4">
              <h1 className="display-6" class="fw-bold">₹20</h1>
              <p className="mb-0">
                Intraday and F &amp; O
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;
