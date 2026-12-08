import React from "react";
import "../style/topbar.css";

import { FiSearch, FiBell, FiUser, FiChevronDown } from "react-icons/fi";

function Topbar() {
  return (
    <div className="topbar">
      {/* Search Bar */}

      <div className="search-box">
        <FiSearch />
        <input type="text" placeholder="Search documents..." />
      </div>

      {/* Right Side */}

      <div className="topbar-right">
        <div className="notification">
          <FiBell />
        </div>

        <div className="profile">
          <div className="profile-icon">
            <FiUser />
          </div>

          <div className="profile-info">
            <h4>Saurabh</h4>
            <p>Student</p>
          </div>

          <FiChevronDown />
        </div>
      </div>
    </div>
  );
}

export default Topbar;
