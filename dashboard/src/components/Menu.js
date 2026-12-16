import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Menu.css";

const Menu = () => {
  const navigate = useNavigate();

  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] =
    useState(false);

  // Get the currently logged-in user
  const user = JSON.parse(
    sessionStorage.getItem("kuberaUser") || "null"
  );

  const userName = user?.name || "User";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("kuberaToken");
    sessionStorage.removeItem("kuberaUser");

    setIsProfileDropdownOpen(false);
    navigate("/login", { replace: true });
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img
        src="logo.png"
        alt="Kubera logo"
        style={{ width: "50px" }}
      />

      <div className="menus">
        <ul>
          {[
            { label: "Dashboard", path: "/", index: 0 },
            { label: "Orders", path: "/orders", index: 1 },
            { label: "Holdings", path: "/holdings", index: 2 },
            { label: "Positions", path: "/positions", index: 3 },
            { label: "Funds", path: "/funds", index: 4 },
          ].map((item) => (
            <li key={item.path}>
              <Link
                style={{ textDecoration: "none" }}
                to={item.path}
                onClick={() => handleMenuClick(item.index)}
              >
                <p
                  className={
                    selectedMenu === item.index
                      ? activeMenuClass
                      : menuClass
                  }
                >
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <hr />

        
        <div className="profile-container">
          <button
            type="button"
            className={`profile ${isProfileDropdownOpen ? "active" : ""}`}
            onClick={handleProfileClick}
            aria-expanded={isProfileDropdownOpen}
            aria-haspopup="true"
          >
            <div className="avatar">{initials}</div>

            <div className="profile-info">
              <p className="username">{userName}</p>
              <span className="profile-label">My Account</span>
            </div>

            <span className={`dropdown-arrow ${isProfileDropdownOpen ? "rotate" : ""}`}>
              ▼
            </span>
          </button>

          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <div className="dropdown-header">
                <div className="avatar dropdown-avatar">{initials}</div>
                <div className="dropdown-user-info">
                  <p className="dropdown-name">{userName}</p>
                  <span className="dropdown-email">
                    {user?.email || ""}
                  </span>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button
                type="button"
                className="dropdown-item logout-btn"
                onClick={handleLogout}
              >
                <span className="logout-icon">↪</span>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Menu;


{/* <p class="d-inline-flex gap-1">
  <a class="btn-solid theme-primary" data-bs-toggle="collapse" href="#collapseExample" role="button" aria-expanded="false" aria-controls="collapseExample">
    Link with href
  </a>
  <button class="btn-solid theme-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">
    Button with data-bs-target
  </button>
</p>
<div class="collapse" id="collapseExample">
  <div class="card card-body">
    Some placeholder content for the collapse component. This panel is hidden by default but revealed when the user activates the relevant trigger.
  </div>
</div> */}