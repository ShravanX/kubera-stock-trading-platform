
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="support-hero" id="supportHero">
      {/* Top Header */}
      <div className="support-topbar container">
        <h4 className="support-logo">
          <i className="fa-solid fa-headset"></i> Support Portal
        </h4>

        <a href="#track-tickets" className="track-btn">
          Track Tickets <i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>

      {/* Hero Content */}
      <div className="container support-content">
        <div className="row align-items-center g-5">
          {/* Search Section */}
          <div className="col-12 col-lg-7">
            <span className="support-badge">
              <i className="fa-solid fa-circle-check"></i>
              We're here to help
            </span>

            <h1 className="support-title">
              How can we <span>help you</span> today?
            </h1>

            <p className="support-description">
              Search for an answer or browse help topics to get the support
              you need.
            </p>

            <form
              className="support-search"
              onSubmit={(e) => e.preventDefault()}
            >
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="search"
                placeholder="Eg. How do I activate F&O?"
                aria-label="Search support topics"
              />
              <button type="submit">Search</button>
            </form>

            <div className="quick-links">
              <p>Popular searches</p>

              <div className="quick-link-list">
                <a href="#account-opening">Account opening</a>
                <a href="#segment-activation">Segment activation</a>
                <a href="#intraday-margins">Intraday margins</a>
                <a href="#kite-manual">Kite user manual</a>
              </div>
            </div>
          </div>

          {/* Featured Section */}
          <div className="col-12 col-lg-5">
            <div className="featured-card">
              <div className="featured-header">
                <div className="featured-icon">
                  <i className="fa-solid fa-bullhorn"></i>
                </div>

                <div>
                  <span className="featured-label">LATEST UPDATES</span>
                  <h2>Featured</h2>
                </div>
              </div>

              <div className="featured-item">
                <span className="featured-number">01</span>
                <div>
                  <a href="#takeovers">
                    Current Takeovers and Delisting
                  </a>
                  <p>Corporate announcements and updates</p>
                </div>
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </div>

              <div className="featured-item">
                <span className="featured-number">02</span>
                <div>
                  <a href="#intraday-leverages">
                    Latest Intraday Leverages — MIS &amp; CO
                  </a>
                  <p>Understand margins and leverage</p>
                </div>
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </div>

              <div className="featured-footer">
                <i className="fa-solid fa-circle-info"></i>
                Stay informed with the latest support updates.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="support-bottom">
        <div className="container">
          <span>
            <i className="fa-solid fa-shield-halved"></i>
            Secure support
          </span>
          <span>
            <i className="fa-solid fa-clock"></i>
            Help when you need it
          </span>
          <span>
            <i className="fa-solid fa-book-open"></i>
            Explore help topics
          </span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
