import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
  FiSearch,
  FiLogOut,
  FiGrid,
  FiBookOpen,
  FiAward,
} from "react-icons/fi";
import { useCart } from "../../hooks/useCart.js";
import { useAuth } from "../../hooks/useAuth.js";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const { count } = useCart();
  const { user, isAuthenticated, isTutor, logout, becomeInstructor } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setUserMenu(false);
    navigate("/");
  };

  const handleBecomeInstructor = () => {
    becomeInstructor();
    setUserMenu(false);
    navigate("/instructor");
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-brand-600 ${
      isActive ? "text-brand-600" : "text-gray-700"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white font-bold">
            C
          </span>
          <span className="text-lg font-bold text-gray-900">CodeCart</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
          {isTutor && (
            <NavLink to="/instructor" className={linkClass}>
              Teach
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              className="w-56 rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-500 focus:bg-white"
            />
          </div>
          <Link
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            <FiShoppingCart />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserMenu((v) => !v)}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                  {(user?.name || "?").charAt(0).toUpperCase()}
                </span>
                {user?.name || "Account"}
              </button>
              {userMenu && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                  <Link to="/dashboard" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <FiGrid /> Dashboard
                  </Link>
                  <Link to="/my-learning" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <FiBookOpen /> My Learning
                  </Link>
                  <Link to="/profile" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <FiUser /> Profile
                  </Link>
                  {isTutor ? (
                    <Link to="/instructor" onClick={() => setUserMenu(false)} className="flex items-center gap-2 border-t border-gray-100 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50">
                      <FiAward /> Instructor Dashboard
                    </Link>
                  ) : (
                    <button onClick={handleBecomeInstructor} className="flex w-full items-center gap-2 border-t border-gray-100 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50">
                      <FiAward /> Become an Instructor
                    </button>
                  )}
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 border-t border-gray-100 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                    <FiLogOut /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              <FiUser /> Login
            </Link>
          )}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-gray-200 text-gray-700 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {isTutor && (
              <NavLink
                to="/instructor"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? "bg-brand-50 text-brand-700" : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                Teach
              </NavLink>
            )}
            <div className="mt-2 flex gap-2">
              <Link
                to="/cart"
                onClick={() => setOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700"
              >
                <FiShoppingCart /> Cart
              </Link>
              <Link
                to={isAuthenticated ? "/profile" : "/login"}
                onClick={() => setOpen(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white"
              >
                <FiUser /> {isAuthenticated ? user.name : "Login"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}