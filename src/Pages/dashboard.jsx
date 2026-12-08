import Sidebar from "../Component/sidebar";
import Topbar from "../Component/topbar";
import { Outlet } from "react-router-dom";
import "../style/global.css";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-content">
        <Topbar />

        <div className="dashboard-body">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
