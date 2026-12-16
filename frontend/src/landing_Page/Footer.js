import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5 py-4">
        <div className="row g-4 mt-3">

          {/* Logo and Copyright */}
          <div className="col-12 col-sm-6 col-lg-3">
            <img
              src="media/images/logo kubera.png"
              alt="Kubera Logo"
              className="img-fluid mb-3"
              style={{ maxWidth: "180px" }}
            />

            <p className="text-muted small">
              &copy; 2010 - 2024, Not Zerodha Broking Ltd.
              All rights reserved.
            </p>

            <div className="d-flex gap-3 fs-5">
              <a href="#" aria-label="LinkedIn">
                <i className="fa fa-linkedin"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fa fa-instagram"></i>
              </a>
              <a href="#" aria-label="Facebook">
                <i className="fa fa-facebook"></i>
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="col-12 col-sm-6 col-lg-3">
            <h5 className="mb-3">Company</h5>
            <ul className="list-unstyled">
              {[
                "About",
                "Products",
                "Pricing",
                "Referral programme",
                "Careers",
                "Kubera.tech",
                "Press & media",
                "Kubera cares (CSR)",
              ].map((item) => (
                <li className="mb-2" key={item}>
                  <a href="#" className="text-decoration-none text-muted">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-12 col-sm-6 col-lg-3">
            <h5 className="mb-3">Support</h5>
            <ul className="list-unstyled">
              {[
                "Contact",
                "Support portal",
                "Z-Connect blog",
                "List of charges",
                "Downloads & resources",
              ].map((item) => (
                <li className="mb-2" key={item}>
                  <a href="#" className="text-decoration-none text-muted">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div className="col-12 col-sm-6 col-lg-3">
            <h5 className="mb-3">Account</h5>
            <ul className="list-unstyled">
              {[
                "Open an account",
                "Fund transfer",
                "60 day challenge",
              ].map((item) => (
                <li className="mb-2" key={item}>
                  <a href="#" className="text-decoration-none text-muted">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Legal Information */}
        <div className="mt-5 text-muted small">
          <p>
            Kubera Broking Ltd.: Member of NSE & BSE – SEBI Registration
            no.: INZ000031633. CDSL: Depository services through Kubera
            Securities Pvt. Ltd. Commodity trading through Kubera
            Commodities Pvt. Ltd. Registered address and regulatory
            details should be updated with your actual business information.
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on
            the SCORES portal. Mandatory details include name, PAN,
            address, mobile number and email ID.
          </p>

          <p>
            Investments in the securities market are subject to market
            risks. Read all related documents carefully before investing.
          </p>

          <p>
            Prevent unauthorised transactions in your account. Update
            your mobile number and email ID with your broker. KYC is a
            one-time exercise when completed through a SEBI-registered
            intermediary, subject to applicable rules.
          </p>

          <p className="text-center mt-4 mb-0">
            © {new Date().getFullYear()} Kubera. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
