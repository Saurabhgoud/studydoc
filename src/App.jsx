import { Route, Routes } from "react-router-dom";
import LandingPage from "./Pages/landing";
import Login from "./Pages/login";
import Dashboard from "./Pages/dashboard";
import Register from "./Pages/register";
import ProtectedRoute from "./Component/protectedRoutes";
import Documents from "./Pages/documents";
import DocumentWorkspace from "./Pages/DocumentWorkspace";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<h2>Hello I am Dashboard</h2>} />

        <Route path="/dashboard/documents" element={<Documents />} />

        <Route path="/documents/:id" element={<DocumentWorkspace />} />
      </Route>
    </Routes>
  );
}

export default App;

// prompt for Chatgpt
// Mujhe coding bilkul basic se ek teacher ki tarah simple Hindi/Hinglish mein sikhao.

// - Ek baar mein sirf ek step aur ek concept samjhao.
// - Poora code ek saath mat do, thoda-thoda code likhwao.
// - Har code ka purpose batao ki hum ise kyon likh rahe hain aur nahi likhenge toh kya hoga.
// - Batao ki code kis file mein aur kis jagah likhna hai.
// - Har function, method, condition aur keyword ko simple examples se samjhao.
// - Console.log ki madad se practically code samjhao.
// - Agar main galti karun toh meri galti ka reason batao, sirf corrected code mat do.
// - Pehle current step ko practically test karwao.
// - Jab main "Ho gaya" ya "Next" bolun, tabhi agla step shuru karo.
// - Jo concept mujhe samajh nahi aaye, use aur aasaan example se samjhao.
// - Code beginner-friendly aur simple rakho.

// Mera purpose sirf project banana nahi, balki khud coding karna seekhna hai.
