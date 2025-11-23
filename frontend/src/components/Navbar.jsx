import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4 font-semibold">
        <Link to="/" className="hover:underline">
          Dashboard
        </Link>
        <Link to="/employees" className="hover:underline">
          Employees
        </Link>
        <Link to="/teams" className="hover:underline">
          Teams
        </Link>
        <Link to="/users" className="hover:underline">
          Users
        </Link>
      </div>
      <button
        className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        onClick={handleLogout}
      >
        Logout
      </button>
    </nav>
  );
}
