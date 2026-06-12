import "./Sidebar.css";
import sidebarData from "./sidebarData";

import {
  useSidebar,
} from "../../context/SidebarContext";

import { NavLink } from "react-router-dom";

function Sidebar() {

  const {
    sidebarOpen,
  } = useSidebar();

  return (

    <aside
      className={`sidebar ${
        sidebarOpen
          ? "open"
          : ""
      }`}
    >

      {sidebarData.map((section) => (

        <div
          className="sidebar-section"
          key={section.title}
        >

          <div className="sidebar-label">
            {section.title}
          </div>

          {section.items.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-item ${
                  isActive
                    ? "active"
                    : ""
                }`
              }
            >

              <div className="sidebar-left">

                <div
                  className={`sidebar-icon-box ${
                    item.iconColor || ""
                  }`}
                >
                  <item.icon
                    size={16}
                    strokeWidth={2}
                    className="sidebar-icon"
                  />
                </div>

                <span className="sidebar-name">
                  {item.name}
                </span>

              </div>

              {item.badge && (

                <span className="sidebar-badge">

                  {item.badge}

                </span>

              )}

            </NavLink>

          ))}

        </div>

      ))}

    </aside>

  );
}

export default Sidebar;