/* eslint-disable no-unused-vars */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  UserRound,
  Stethoscope,
  CalendarCheck,
  Clock,
  ArrowUpRight,
  Layers,
  Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAdminDashboard } from "../../features/admin/adminThunks";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dashboard, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getAdminDashboard());
  }, [dispatch]);

  const stats = [
    {
      label: "Total Patients",
      value: dashboard?.totalUsers ?? 0,
      icon: UserRound,
      hint: "Synced & portal accounts",
      action: () => navigate("/admin/users"),
    },
    {
      label: "Verified Practitioners",
      value: dashboard?.totalDoctors ?? 0,
      icon: Stethoscope,
      hint: "Active clinic specialists",
      action: () => navigate("/admin/doctors"),
    },
    {
      label: "Total Appointments",
      value: dashboard?.totalAppointments ?? 0,
      icon: CalendarCheck,
      hint: "All scheduled logs",
      action: () => navigate("/admin/appointments"),
    },
    {
      label: "Pending Queue",
      value: dashboard?.pendingAppointments ?? 0,
      icon: Clock,
      hint: "Awaiting consultation",
      action: () => navigate("/admin/appointments"),
    },
  ];

  const todayISO = new Date().toISOString().split("T")[0];
  const recentQueue = dashboard?.latestAppointments || [];
  const todayPending = recentQueue.filter((appt) => {
    if (!appt.appointmentDate) return false;
    const apptISO = new Date(appt.appointmentDate).toISOString().split("T")[0];
    return apptISO === todayISO && appt.status?.toLowerCase() === "pending";
  });
  const displayQueue = todayPending.length > 0 ? todayPending : recentQueue.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Editorial Bento Header */}
      <header className="bento-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="pill-badge">
            <Activity size={12} /> Command Overview
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Clinical Operations{" "}
            <span className="italic text-[#0D5C57]">Pulse</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1.5">
            Live network telemetry for{" "}
            <span className="font-semibold text-stone-800">
              {new Date().toLocaleDateString(undefined, {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate("/admin/doctors")}
            className="px-4 py-2 rounded-full border border-stone-200 bg-stone-50 hover:bg-white text-xs font-semibold text-stone-700 transition cursor-pointer"
          >
            Manage Doctors
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/appointments")}
            className="px-5 py-2 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            Appointment Stream <ArrowUpRight size={14} />
          </button>
        </div>
      </header>

      {loading && (
        <div className="bento-card flex flex-col justify-center items-center h-[42vh]">
          <Ripples size={52} speed={2} color="#042F2E" />
          <p className="mt-5 text-stone-500 font-mono text-[11px] font-semibold tracking-widest uppercase animate-pulse">
            Synchronizing clinical telemetry...
          </p>
        </div>
      )}

      {error && (
        <div className="bento-card border-rose-200 bg-rose-50/70 p-4 text-sm text-rose-900 font-medium">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* 4 Metric Bento Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map(({ label, value, icon: Icon, hint, action }) => (
              <button
                key={label}
                type="button"
                onClick={action}
                className="bento-card p-6 text-left group cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      {label}
                    </p>
                    <h2 className="font-display text-4xl font-semibold text-stone-950 mt-2 tracking-tight">
                      {value.toLocaleString()}
                    </h2>
                  </div>
                  <div className="h-11 w-11 rounded-2xl bg-[#042F2E]/5 border border-stone-200/80 text-[#042F2E] group-hover:bg-[#042F2E] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span>{hint}</span>
                  <ArrowUpRight size={14} className="text-stone-400 group-hover:text-[#042F2E]" />
                </div>
              </button>
            ))}
          </div>

          {/* Priority Queue Bento Section */}
          <section className="bento-card p-6 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#042F2E] text-emerald-300">
                  <Layers size={16} />
                </span>
                <div>
                  <h2 className="text-base font-bold text-stone-950">
                    {todayPending.length > 0
                      ? "Today's Pending Intake Queue"
                      : "Latest Network Appointments"}
                  </h2>
                  <p className="text-xs text-stone-500">
                    Real-time patient-to-specialist routing stream synced across MEDIQ &amp; MediLens AI
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 font-mono text-[11px] font-bold text-emerald-900">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {displayQueue.length} Visible Records
              </span>
            </div>

            {displayQueue.length === 0 ? (
              <div className="text-center py-14 rounded-2xl border border-dashed border-stone-200 bg-stone-50/60">
                <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 flex items-center justify-center mx-auto mb-3 text-stone-400">
                  <CalendarCheck size={22} />
                </div>
                <h3 className="text-sm font-bold text-stone-900">Intake Queue Clear</h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto mt-1">
                  New consultations booked from MEDIQ or MediLens AI will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {displayQueue.map((appt) => (
                  <div
                    key={appt._id}
                    className="rounded-2xl border border-stone-200/80 bg-stone-50/60 hover:bg-white p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition"
                  >
                    <div className="flex items-center gap-3.5 min-w-[230px]">
                      <div className="w-10 h-10 rounded-xl bg-[#042F2E] text-white font-mono font-bold text-xs flex items-center justify-center uppercase">
                        {appt.user?.fullName ? appt.user.fullName.substring(0, 2) : "PT"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-stone-950 capitalize truncate">
                          {appt.user?.fullName || "Registered Patient"}
                        </p>
                        <p className="text-[11px] font-mono text-stone-400">
                          REF #{appt._id?.slice(-8).toUpperCase()}
                        </p>
                      </div>
                    </div>

                    <div className="min-w-[180px]">
                      <p className="font-mono text-[10px] font-bold uppercase text-stone-400">
                        Clinician
                      </p>
                      <p className="text-xs font-semibold text-stone-800 capitalize mt-0.5">
                        {appt.doctor?.fullName
                          ? `Dr. ${appt.doctor.fullName.replace(/^dr\.?\s*/i, "")}`
                          : "Unassigned"}
                      </p>
                    </div>

                    <div className="min-w-[160px]">
                      <p className="font-mono text-[10px] font-bold uppercase text-stone-400">
                        Schedule Window
                      </p>
                      <p className="text-xs font-medium text-stone-700 mt-0.5">
                        {appt.appointmentDate
                          ? new Date(appt.appointmentDate).toLocaleDateString(undefined, {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "Scheduled"}
                        {appt.appointmentTime ? ` • ${appt.appointmentTime}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-3">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider border ${
                          appt.status === "COMPLETED"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : appt.status === "CANCELLED"
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}
                      >
                        {appt.status || "PENDING"}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate("/admin/appointments")}
                        className="p-2 rounded-full border border-stone-200 bg-white hover:bg-[#042F2E] hover:text-white text-stone-600 transition cursor-pointer"
                        title="Open in Appointment Stream"
                      >
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
