
import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navLinks = [
    { name: "Signup", path: "/Signup" },
    { name: "About", path: "/About" },
    { name: "Products", path: "/Product" },
    { name: "Pricing", path: "/Pricing" },
    { name: "Support", path: "/Support" },
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container navbar-container">
        <Link className="navbar-brand navbar-logo" to="/">
          <img
            src="/media/images/logo kubera.png"
            alt="Zerodha Logo"
          />
        </Link>

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link navbar-link ${
                      isActive ? "active" : ""
                    }`
                  }
                  to={link.path}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            <li className="nav-item navbar-menu-item">
              <button
                className="navbar-menu-btn"
                type="button"
                aria-label="More options"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
