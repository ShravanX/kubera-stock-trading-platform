import React from "react";
import { useNavigate } from "react-router-dom";


function OpenAccount() {

  const navigate = useNavigate();

  return (
    <div className="container py-4 py-md-5 mb-4">
      <div className="row text-center justify-content-center">
        <div className="col-12 col-lg-10">

          <h1 className="mt-3 mt-md-5 mb-3 fs-2">
            Open a Kubera account
          </h1>

          <p className="text-muted mb-4">
            Modern platforms and apps, ₹0 investments, and
            flat ₹20 intraday and F&O trades.
          </p>

          <button
            className="btn btn-primary btn-lg px-4 mb-4 w-75 w-sm-auto"
            type="button"
            onClick={() => navigate("/Signup")}
          >
            Sign Up Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
