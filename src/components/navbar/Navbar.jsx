import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

import { useSidebar } from "../../context/SidebarContext";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    sidebarOpen,
    setSidebarOpen,
  } = useSidebar();

  const tabs = [
    {
      label: "Overview",
      path: "/",
    },
    {
      label: "Portfolios",
      path: "/portfolios",
    },
    {
      label: "Documents",
      path: "/documents",
    },
    {
      label: "Integrations",
      path: "/integrations",
    },
  ];

  // Close mobile menu on resize

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  return (
    <>
      <nav className="navbar-custom navbar">

        <div className="container-fluid">

          {/* LEFT SECTION */}

          <div className="d-flex align-items-center">

            <button
              className="sidebar-toggle"
              onClick={() =>
                setSidebarOpen(!sidebarOpen)
              }
            >
              ☰
            </button>

            {/* LOGO */}

            <div className="logo-container">
              <img
                src="/logo.png"
                alt="Intuitive Health"
                className="logo-image"
              />
            </div>

            {/* DIVIDER */}

            <div className="nav-divider"></div>

            {/* TITLE */}

            <div className="dashboard-title">
              COMMAND CENTER • DASHBOARD
            </div>

          </div>

          {/* DESKTOP + TABLET NAVIGATION */}

          <div className="desktop-menu">

            {tabs.map((tab) => (

              <NavLink
                key={tab.label}
                to={tab.path}
                className={({ isActive }) =>
                  `nav-pill ${isActive
                    ? "active-pill"
                    : ""
                  }`
                }
              >
                {tab.label}
              </NavLink>

            ))}

          </div>

          {/* MOBILE HAMBURGER */}

          <button
            className="hamburger-btn"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
            aria-label="Toggle Navigation"
          >
            ☰
          </button>

        </div>

      </nav>

      {/* MOBILE MENU */}

      {menuOpen && (
        <div className="mobile-menu">

          {tabs.map((tab) => (

            <NavLink
              key={tab.label}
              to={tab.path}
              className="mobile-menu-item"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              {tab.label}
            </NavLink>

          ))}

        </div>
      )}

    </>
  );
}

export default Navbar;