// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import SparePart from "./pages/SparePart";
import StockIn from "./pages/StockIn";
import StockOut from "./pages/StockOut";
import Reports from "./pages/Reports";
import About from "./pages/About";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Navbar />
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sparepart"
          element={
            <ProtectedRoute>
              <Navbar />
              <SparePart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/stockin"
          element={
            <ProtectedRoute>
              <Navbar />
              <StockIn />
            </ProtectedRoute>
          }
        />

        <Route
          path="/stockout"
          element={
            <ProtectedRoute>
              <Navbar />
              <StockOut />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Navbar />
              <Reports />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;