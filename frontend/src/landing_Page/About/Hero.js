
import React from "react";

function Hero() {
  return (
    <div className="container">
      {/* Heading */}
      <div className="row px-3 px-md-5 py-4 py-md-5 mt-4 mt-md-5 mb-4 mb-md-5">
        <div className="col-12">
          <h1 className="fs-2 text-center">
            We pioneered the discount broking model in India
            <br className="d-none d-md-block" />
            {" "}Now, we are breaking ground with our technology.
          </h1>
        </div>
      </div>

      {/* Description */}
      <div
        className="row border-top text-muted py-4 py-md-5"
        style={{ lineHeight: "1.8", fontSize: "1.1rem" }}
      >
        <div className="col-12 col-md-6 px-3 px-md-5">
          <p>
            We launched Kubera with a vision to make stock trading and
            investing simpler, more accessible, and more transparent for
            everyone. Our goal is to help traders and investors overcome
            common barriers related to cost, technology, and access to
            financial knowledge.
          </p>

          <p>
            At Kubera, we believe that investing should be straightforward
            and empowering. We aim to build a reliable platform that
            combines intuitive design, useful tools, and technology to
            help users make more informed investment decisions.
          </p>

          <p>
            Our platform is designed to bring trading and investment
            tools together in one place, helping users explore market
            opportunities, track their investments, and manage their
            financial journey with greater confidence.
          </p>
        </div>

        <div className="col-12 col-md-6 px-3 px-md-5">
          <p>
            Beyond trading, we aspire to make financial education more
            accessible by providing resources that help users understand
            the stock market and develop better investing habits.
          </p>

          <p>
            We are continuously working to improve the Kubera experience
            through new features, smarter tools, and a user-focused
            approach to financial technology.
          </p>

          <p className="fw-bold">
            Kubera — Simplifying trading. Empowering investors.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
