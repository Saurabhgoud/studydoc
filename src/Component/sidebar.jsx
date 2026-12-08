import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../style/sidebar.css";

import {
  FiHome,
  FiFileText,
  FiMessageCircle,
  FiEdit3,
  FiHelpCircle,
  FiLayers,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const sidebarMenu = [
  { name: "Dashboard", icon: <FiHome />, path: "/dashboard" },
  { name: "My Documents", icon: <FiFileText />, path: "/dashboard/documents" },
  {
    name: "AI Assistant",
    icon: <FiMessageCircle />,
    path: "/dashboard/assistant",
  },
  { name: "My Notes", icon: <FiEdit3 />, path: "/dashboard/notes" },
  {
    name: "Quizzes & MCQs",
    icon: <FiHelpCircle />,
    path: "/dashboard/quizzes",
  },
  { name: "Flashcards", icon: <FiLayers />, path: "/dashboard/flashcards" },
  { name: "Settings", icon: <FiSettings />, path: "/dashboard/settings" },
];

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>StudyDocs AI</h2>
      </div>

      <ul className="sidebar-menu">
        {sidebarMenu.map((item) => (
          <li key={item.name}>
            <NavLink to={item.path} end>
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar-bottom">
        <button className="logout-btn" onClick={handleLogout}>
          <FiLogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
