import { Route, Routes } from "react-router-dom";
import LandingPage from "./Pages/landing";
import Login from "./Pages/login";
import Dashboard from "./Pages/dashboard";
import Register from "./Pages/register";
import ProtectedRoute from "./Component/protectedRoutes";
import Documents from "./Pages/documents";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<h2>Hello I am Dashboard</h2>} />

        <Route path="documents" element={<Documents />} />
      </Route>
    </Routes>
  );
}

export default App;
