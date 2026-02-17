import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-white border-r shadow-sm">
      {/* Title */}
      <div className="px-6 py-4 border-b">
        <h2 className="text-lg font-semibold text-gray-800">
          Account Manager
        </h2>
      </div>

      {/* Menu */}
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 rounded-md bg-blue-500 text-white font-medium"
                  : "block px-4 py-2 rounded-md text-gray-700 font-medium hover:bg-gray-100"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/addaccount"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 rounded-md bg-blue-500 text-white font-medium"
                  : "block px-4 py-2 rounded-md text-gray-700 font-medium hover:bg-gray-100"
              }
            >
              Add Account
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/viewaccount"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 rounded-md bg-blue-500 text-white font-medium"
                  : "block px-4 py-2 rounded-md text-gray-700 font-medium hover:bg-gray-100"
              }
            >
              View Account
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/viewallaccount"
              className={({ isActive }) =>
                isActive
                  ? "block px-4 py-2 rounded-md bg-blue-500 text-white font-medium"
                  : "block px-4 py-2 rounded-md text-gray-700 font-medium hover:bg-gray-100"
              }
            >
              ViewAllAccount
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
