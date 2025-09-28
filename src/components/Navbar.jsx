import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      // Clear any potential auth data
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("auth");
      sessionStorage.clear();
    } catch (e) {
      // ignore storage errors
    }
    // After logout, send users to the Login page (which links back to Signup)
    navigate("/login");
  };

  const { isAuthed, role } = (() => {
    try {
      const authed = localStorage.getItem('auth') === 'true';
      const userStr = localStorage.getItem('user');
      const r = userStr ? JSON.parse(userStr)?.role : null;
      return { isAuthed: authed, role: r };
    } catch {
      return { isAuthed: false, role: null };
    }
  })();

  const baseLink =
    "px-3 py-2 rounded-md text-sm font-medium transition-colors";
  const activeClass = "text-white bg-indigo-700";
  const inactiveClass = "text-indigo-100 hover:text-white hover:bg-indigo-600";

  return (
    <nav className="bg-indigo-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <Link to={role === 'admin' ? "/admin" : "/home"} className="text-white font-semibold text-lg">
              Crime Portal
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            <NavLink
              to={role === 'admin' ? "/admin" : "/home"}
              className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
            >
              {role === 'admin' ? 'Dashboard' : 'Home'}
            </NavLink>
            {isAuthed ? (
              <>
                {role !== 'admin' && (
                  <>
                    <NavLink
                      to="/complaint"
                      className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                    >
                      Complaint
                    </NavLink>
                    <NavLink
                      to="/status"
                      className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                    >
                      Status
                    </NavLink>
                  </>
                )}
                {role === 'admin' && (
                  <>
                    <NavLink
                      to="/admin"
                      className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                    >
                      Admin
                    </NavLink>
                    <NavLink
                      to="/heatmap"
                      className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                    >
                      Heatmap
                    </NavLink>
                  </>
                )}
                {/* Always show Admin link */}
                {role !== 'admin' && (
                  <NavLink
                    to="/admin"
                    className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                  >
                    Admin
                  </NavLink>
                )}
                <button
                  onClick={handleLogout}
                  className={`${baseLink} ${inactiveClass} ml-2 border border-white/40`}
                  title="Logout"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                >
                  Signup
                </NavLink>
                {/* Always-visible Admin link */}
                <NavLink
                  to="/admin"
                  className={({ isActive }) => `${baseLink} ${isActive ? activeClass : inactiveClass}`}
                >
                  Admin
                </NavLink>
              </>
            )}
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-indigo-100 hover:text-white hover:bg-indigo-700"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle navigation"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-2 pb-3 space-y-1">
          <NavLink
            to={role === 'admin' ? "/admin" : "/home"}
            onClick={() => setOpen(false)}
            className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
          >
            {role === 'admin' ? 'Dashboard' : 'Home'}
          </NavLink>
          {isAuthed ? (
            <>
              {role !== 'admin' && (
                <>
                  <NavLink
                    to="/complaint"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
                  >
                    Complaint
                  </NavLink>
                  <NavLink
                    to="/status"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
                  >
                    Status
                  </NavLink>
                </>
              )}
              {role === 'admin' && (
                <>
                  <NavLink
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
                  >
                    Admin
                  </NavLink>
                  <NavLink
                    to="/heatmap"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
                  >
                    Heatmap
                  </NavLink>
                </>
              )}
              {/* Always-visible Admin link for non-admins too */}
              {role !== 'admin' && (
                <NavLink
                  to="/admin"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
                >
                  Admin
                </NavLink>
              )}
              <button
                onClick={() => { setOpen(false); handleLogout(); }}
                className={`${baseLink} block ${inactiveClass} w-full text-left border border-white/30`}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                onClick={() => setOpen(false)}
                className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                onClick={() => setOpen(false)}
                className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
              >
                Signup
              </NavLink>
              {/* Always-visible Admin link */}
              <NavLink
                to="/admin"
                onClick={() => setOpen(false)}
                className={({ isActive }) => `${baseLink} block ${isActive ? activeClass : inactiveClass}`}
              >
                Admin
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
