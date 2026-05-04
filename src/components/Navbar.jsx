import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Navbar() {
  const navigate = useNavigate();
  const username = localStorage.getItem("user"); // username saved on login

  const logout = async () => {
    await axios.get("http://localhost:5000/api/auth/logout", { withCredentials: true });
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between">
      <div className="flex gap-4">
        <Link to="/sparepart">SparePart</Link>
        <Link to="/stockin">StockIn</Link>
        <Link to="/stockout">StockOut</Link>
        <Link to="/reports">Reports</Link>
      </div>
      <div className="flex gap-4 items-center">
        <span>Welcome, {username}</span>
        <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;