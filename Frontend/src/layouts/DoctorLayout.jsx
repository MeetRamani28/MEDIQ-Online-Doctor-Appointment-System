import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  CalendarCheck,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";
import { fetchUserProfile, logoutUser } from "../features/auth/authThunks";
import { getDoctorDashboard } from "../features/doctor/doctorThunks";

const DOCTOR_NAV = [
  { name: "Dashboard", path: "/doctor/dashboard", icon: LayoutDashboard },
  { name: "Appointments", path: "/doctor/appointment", icon: CalendarCheck },
  { name: "Medical Records", path: "/doctor/medicalrecord", icon: FileText },
  { name: "Profile", path: "/doctor/profile", icon: UserRound },
];

const DoctorLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { dashboard } = useSelector((state) => state.doctor || {});

  useEffect(() => {
    dispatch(getDoctorDashboard());
    if (!user || !user.doctorProfile) {
      dispatch(fetchUserProfile());
    }
  }, [dispatch, user]);

  const waitingCount = dashboard?.todayAppointments?.length || 0;
  const cleanName = (user?.fullName || "Doctor").replace(/^dr\.?\s*/i, "");

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/auth");
  };

  return (
    <div className="clinical-canvas min-h-screen flex flex-col text-stone-900">
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <nav className="glass-pill-dock mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden rounded-full border border-stone-200 bg-white p-2 text-stone-700"
              aria-label="Toggle doctor menu"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-950 text-teal-200">
              <Stethoscope size={17} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-stone-950">
                MEDI<span className="text-teal-800">Q</span>
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-800">
                Clinician Portal
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1 rounded-full border border-stone-200/90 bg-stone-100/80 p-1">
            {DOCTOR_NAV.map(({ name, path }) => (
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
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-[10px] font-bold text-teal-900">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-600" />
              {waitingCount} Scheduled • Dr. {cleanName.split(" ")[0]}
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
          <div className="lg:hidden mx-auto mt-2 max-w-7xl rounded-3xl border border-stone-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl">
            <div className="grid grid-cols-2 gap-1.5">
              {DOCTOR_NAV.map(({ name, path, icon: Icon }) => (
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

      <footer className="border-t border-stone-200/80 bg-white/60 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} MEDIQ Clinician Workspace
      </footer>
    </div>
  );
};

export default DoctorLayout;
