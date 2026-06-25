import { Link } from "react-router-dom";
import { useContext } from "react";
import AppContext from "../context/AppContext";

const Navbar = () => {
  const { user, logout } = useContext(AppContext);

  return (
    <nav className="bg-slate-800 text-white px-6 py-4">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          MERN Blog
        </Link>

        <div className="flex gap-4 items-center">
          <Link to="/">Home</Link>

          {user?.role === "admin" && (
            <Link
              to="/create-post"
              className="bg-green-500 px-3 py-1 rounded"
            >
              Create Post
            </Link>
          )}

          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              <span>Welcome {user.name}</span>

              <button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;