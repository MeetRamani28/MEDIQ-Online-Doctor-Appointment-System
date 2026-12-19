import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

import logo from "../../../public/images/icon.png";
import { logoutUser } from "../../features/auth/authThunks";

const navLinks = [
  { path: "/patient/home", label: "Overview" },
  { path: "/patient/services", label: "Specialists" },
  { path: "/patient/appointments", label: "My Appointments" },
  { path: "/patient/blogs", label: "Insights" },
  { path: "/patient/about", label: "About" },
  { path: "/patient/contact", label: "Support" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    setMenuOpen(false);
    navigate("/auth");
  };

  if (!isAuthenticated) return null;

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="glass-pill-dock mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5">
        <div className="flex items-center gap-2.5">
          <img
            src={logo}
            alt="MEDIQ"
            className="h-9 w-9 rounded-full border border-teal-200 object-cover"
          />
          <div className="leading-tight">
            <h1 className="text-sm font-bold tracking-tight text-stone-950 sm:text-base">
              MEDI<span className="text-teal-800">Q</span>
            </h1>
            <p className="hidden font-mono text-[10px] uppercase tracking-wider text-teal-800 sm:block">
              Clinical Booking
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-1 rounded-full border border-stone-200/90 bg-stone-100/80 p-1">
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-teal-950 text-white shadow-xs"
                    : "text-stone-600 hover:text-stone-950"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2.5">
          <span className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700">
            Hi, <strong className="text-stone-950 capitalize">{user?.fullName}</strong>
          </span>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className="cursor-pointer rounded-full bg-teal-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-900 disabled:opacity-50"
          >
            {loading ? "Signing out..." : "Sign Out"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden rounded-full border border-stone-200 bg-white p-2 text-stone-700"
          aria-label="Toggle menu"
        >
          {menuOpen ? <AiOutlineClose size={18} /> : <AiOutlineMenu size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden mx-auto mt-2 max-w-7xl rounded-3xl border border-stone-200 bg-white/95 p-4 shadow-xl backdrop-blur-xl">
          <div className="flex flex-col gap-1">
            {navLinks.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive ? "bg-teal-950 text-white" : "text-stone-700 hover:bg-stone-100"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className="mt-3 w-full cursor-pointer rounded-full bg-rose-50 border border-rose-200 py-2.5 text-xs font-semibold text-rose-700"
          >
            {loading ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
