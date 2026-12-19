import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Activity,
  CalendarCheck,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { logoutUser } from "../features/auth/authThunks";

const ADMIN_NAV = [
  { name: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Practitioners", path: "/admin/doctors", icon: UserRound },
  { name: "Appointments", path: "/admin/appointments", icon: CalendarCheck },
  { name: "Messages", path: "/admin/contact", icon: Mail },
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Departments", path: "/admin/specialization", icon: ClipboardList },
];

const AdminLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/auth");
  };

  return (
    <div className="clinical-canvas min-h-screen flex flex-col text-stone-900">
      {/* Top Floating Spatial Glass Pill Dock */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <nav className="glass-pill-dock mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="xl:hidden rounded-full border border-stone-200 bg-white p-2 text-stone-700"
              aria-label="Toggle admin menu"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-950 text-teal-200">
              <Activity size={17} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-stone-950">
                MEDI<span className="text-teal-800">Q</span>
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-800">
                Admin Console
              </p>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-1 rounded-full border border-stone-200/90 bg-stone-100/80 p-1">
            {ADMIN_NAV.map(({ name, path }) => (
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
                {name}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-bold uppercase text-emerald-800">
              <ShieldCheck size={12} />
              {user?.fullName || "Admin"}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-900"
            >
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="xl:hidden mx-auto mt-2 max-w-7xl rounded-3xl border border-stone-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {ADMIN_NAV.map(({ name, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-2xl px-3 py-2.5 text-xs font-semibold transition ${
                      isActive ? "bg-teal-950 text-white" : "text-stone-700 hover:bg-stone-100"
                    }`
                  }
                >
                  <Icon size={14} />
                  <span>{name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
