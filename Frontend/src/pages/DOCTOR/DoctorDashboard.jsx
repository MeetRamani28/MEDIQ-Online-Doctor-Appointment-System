/* eslint-disable no-unused-vars */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getDoctorDashboard } from "../../features/doctor/doctorThunks";
import { clearDoctorError } from "../../features/doctor/doctorSlice";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Users,
  AlertCircle,
  Clock,
  FileText,
  CalendarDays,
  ChevronRight,
  ShieldCheck,
  Activity,
  ArrowUpRight,
} from "lucide-react";

const getAppointmentDateTime = (appointment) => {
  if (!appointment?.appointmentDate || !appointment?.appointmentTime)
    return null;
  const [time, modifier] = appointment.appointmentTime.split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (modifier === "PM" && hours !== 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;
  const date = new Date(appointment.appointmentDate);
  date.setHours(hours, minutes, 0, 0);
  return date;
};

const StatCard = ({ icon: Icon, label, value, hint, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="bento-card p-6 text-left group cursor-pointer flex flex-col justify-between w-full"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-400">
          {label}
        </p>
        <h3 className="font-display text-4xl font-semibold text-stone-950 mt-2 tracking-tight">
          {value ?? 0}
        </h3>
      </div>
      <div className="h-11 w-11 rounded-2xl bg-[#042F2E]/5 border border-stone-200/80 text-[#042F2E] group-hover:bg-[#042F2E] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
        <Icon size={20} strokeWidth={2.2} />
      </div>
    </div>
    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
      <span>{hint}</span>
      <ArrowUpRight size={14} className="text-stone-400 group-hover:text-[#042F2E]" />
    </div>
  </button>
);

const DoctorDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dashboard, loading, error } = useSelector((state) => state.doctor);

  useEffect(() => {
    dispatch(getDoctorDashboard());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearDoctorError());
    }
  }, [error, dispatch]);

  if (loading) {
    return (
      <div className="bento-card flex flex-col items-center justify-center h-[55vh]">
        <Ripples size={52} speed={2} color="#042F2E" />
        <p className="mt-5 font-mono text-[11px] font-bold text-stone-500 uppercase tracking-widest animate-pulse">
          Synchronizing clinical queue...
        </p>
      </div>
    );
  }

  const allUpcomingAppointments = [
    ...(dashboard?.todayAppointments || []),
    ...(dashboard?.upcomingAppointments || []),
  ]
    .filter(
      (appt, index, self) =>
        index === self.findIndex((a) => a._id === appt._id),
    )
    .sort((a, b) => getAppointmentDateTime(a) - getAppointmentDateTime(b) || 0)
    .slice(0, 6);

  return (
    <div className="space-y-6 text-left">
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar />

      {/* Editorial Bento Header */}
      <header className="bento-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="pill-badge">
            <Activity size={12} /> Practitioner Workspace
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Clinical{" "}
            <span className="italic text-[#0D5C57]">Overview</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Live queue synced across MEDIQ consultations &amp; MediLens AI referrals.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/doctor/appointment")}
          className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer shadow-sm"
        >
          Open Schedule <ArrowUpRight size={14} />
        </button>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          icon={Users}
          label="Total Patients"
          value={dashboard?.totalPatients}
          hint="Unique patients treated"
          onClick={() => navigate("/doctor/appointment")}
        />
        <StatCard
          icon={Activity}
          label="Today's Queue"
          value={dashboard?.todayAppointments?.length}
          hint="Scheduled today"
          onClick={() => navigate("/doctor/appointment")}
        />
        <StatCard
          icon={ShieldCheck}
          label="Cases Closed"
          value={dashboard?.completedAppointments}
          hint="Signed medical records"
          onClick={() => navigate("/doctor/medicalrecord")}
        />
        <StatCard
          icon={AlertCircle}
          label="Pending Consults"
          value={dashboard?.pendingReports}
          hint="Awaiting review"
          onClick={() => navigate("/doctor/appointment")}
        />
      </div>

      {/* Main Split Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointments Queue */}
        <div className="lg:col-span-2 bento-card p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-stone-100">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#042F2E] text-emerald-300">
                <CalendarDays size={16} />
              </span>
              <div>
                <h3 className="text-base font-bold text-stone-950">
                  Upcoming Appointment Queue
                </h3>
                <p className="text-xs text-stone-500">
                  Click any booking to record findings and finalize the visit
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate("/doctor/appointment")}
              className="rounded-full border border-stone-200 bg-stone-50 hover:bg-[#042F2E] hover:text-white px-4 py-1.5 text-xs font-semibold text-stone-700 transition cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {allUpcomingAppointments.length > 0 ? (
              allUpcomingAppointments.map((appt) => {
                const initials = (appt.user?.fullName || "PT")
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <div
                    key={appt._id}
                    onClick={() => navigate("/doctor/appointment")}
                    className="flex items-center justify-between p-4 rounded-2xl border border-stone-200/80 bg-stone-50/70 hover:bg-white transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-[#042F2E] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-stone-950 capitalize truncate">
                          {appt.user?.fullName ?? "Registered Patient"}
                        </p>
                        <p className="text-xs text-stone-500 flex items-center gap-2 mt-0.5">
                          <Clock size={12} className="text-[#0D5C57]" />
                          <span>
                            {new Date(appt.appointmentDate).toLocaleDateString(undefined, {
                              month: "short",
                              day: "numeric",
                            })}{" "}
                            • {appt.appointmentTime}
                          </span>
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      size={18}
                      className="text-stone-400 group-hover:text-[#042F2E] group-hover:translate-x-1 transition shrink-0"
                    />
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 rounded-2xl border border-dashed border-stone-200 bg-stone-50/60">
                <p className="text-sm font-semibold text-stone-700">Queue Clear</p>
                <p className="text-xs text-stone-500 mt-1">
                  New patient bookings will appear here automatically.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Documentation Card */}
        <div className="bento-card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-stone-100">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#042F2E]/5 text-[#0D5C57] border border-stone-200">
                <FileText size={16} />
              </span>
              <div>
                <h3 className="text-base font-bold text-stone-950">
                  Recent Clinical Notes
                </h3>
                <p className="text-xs text-stone-500">Completed case records</p>
              </div>
            </div>

            <div className="space-y-3">
              {dashboard?.recentRecords?.length > 0 ? (
                dashboard.recentRecords.slice(0, 4).map((record) => (
                  <div
                    key={record._id}
                    onClick={() => navigate("/doctor/medicalrecord")}
                    className="p-3.5 rounded-2xl border border-stone-200/80 bg-stone-50/70 hover:bg-white transition cursor-pointer"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-xs font-bold text-stone-950 capitalize truncate pr-2">
                        {record.user?.fullName ?? "Patient Record"}
                      </p>
                      <span className="font-mono text-[10px] text-stone-400 shrink-0">
                        #{record._id?.slice(-5).toUpperCase()}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-stone-500">
                      {new Date(record.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-stone-500 py-8 text-center">
                  No finalized case archives yet.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/doctor/medicalrecord")}
            className="w-full cursor-pointer mt-6 py-3 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white font-semibold text-xs transition shadow-sm"
          >
            Open Medical Archive
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
