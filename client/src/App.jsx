import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";

const isAuthed = () => !!localStorage.getItem("token");

const Protected = ({ children }) => (isAuthed() ? children : <Navigate to="/login" replace />);

export default function App() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <header className="flex items-center justify-between py-3">
        <Link to="/" className="text-xl font-bold">Expense Manager</Link>
        <nav className="flex gap-3">
          {isAuthed() ? (
            <button onClick={logout} className="px-3 py-1 rounded bg-gray-200">Logout</button>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 rounded bg-gray-200">Login</Link>
              <Link to="/register" className="px-3 py-1 rounded bg-gray-200">Register</Link>
            </>
          )}
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Protected><Dashboard /></Protected>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}
