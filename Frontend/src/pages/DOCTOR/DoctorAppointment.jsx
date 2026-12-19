/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDoctorDashboard } from "../../features/doctor/doctorThunks";
import { completeAppointment } from "../../features/appointments/appointmentThunks";
import { clearAppointmentSuccess } from "../../features/appointments/appointmentSlice";
import {
  Calendar,
  X,
  Stethoscope,
  FileEdit,
  Activity,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  CalendarClock,
} from "lucide-react";
import { Ripples } from "ldrs/react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "ldrs/react/Ripples.css";

const AppointmentCard = ({ appointment, onCompleteClick }) => {
  const date = new Date(appointment.appointmentDate).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "short", year: "numeric" },
  );
  const initials = (appointment.user?.fullName || "PT")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="bento-card p-5 sm:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-[#042F2E] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div>
            <h3 className="text-base font-bold text-stone-950 capitalize">
              {appointment.user?.fullName || "Registered Patient"}
            </h3>
            <p className="text-xs text-stone-500">
              {appointment.user?.email || "Synced via MEDIQ"}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-1.5 font-mono text-[11px] font-semibold text-stone-600">
              <span className="flex items-center gap-1">
                <Calendar size={12} className="text-[#0D5C57]" /> {date}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-[#0D5C57]" />{" "}
                {appointment.appointmentTime}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4">
          <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[10px] font-bold uppercase text-amber-800">
            {appointment.status}
          </span>
          <button
            type="button"
            onClick={() => onCompleteClick(appointment)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white text-xs font-semibold transition cursor-pointer shadow-sm"
          >
            <CheckCircle size={14} /> Complete Case
          </button>
        </div>
      </div>
    </div>
  );
};

const CompleteModal = ({ onClose, onSubmit, loading }) => {
  const [form, setForm] = useState({
    symptoms: "",
    diagnosis: "",
    prescription: "",
    doctorNotes: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 backdrop-blur-xs p-4">
      <div className="bento-card w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#042F2E]/5 rounded-xl text-[#0D5C57]">
              <FileEdit size={18} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-stone-950">
                Finalize Consultation
              </h2>
              <p className="text-xs text-stone-500">
                Save clinical record &amp; mark appointment completed
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-stone-100 rounded-full text-stone-500 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(form);
          }}
        >
          <div className="p-6 space-y-4 max-h-[420px] overflow-y-auto text-left">
            {[
              { name: "symptoms", label: "Presenting Symptoms", icon: Activity },
              { name: "diagnosis", label: "Clinical Impression", icon: Stethoscope },
              { name: "prescription", label: "Prescription / Plan", icon: FileEdit },
              { name: "doctorNotes", label: "Doctor Follow-up Notes", icon: AlertCircle },
            ].map(({ name, label, icon: Icon }) => (
              <div key={name} className="space-y-1.5">
                <label className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-stone-500 uppercase">
                  <Icon size={12} className="text-[#0D5C57]" /> {label}
                </label>
                <textarea
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required
                  rows={2}
                  className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] px-3.5 py-2.5 text-xs font-medium text-stone-800 outline-none"
                  placeholder={`Enter ${label.toLowerCase()}...`}
                />
              </div>
            ))}
          </div>

          <div className="px-6 py-4 bg-stone-50/80 border-t border-stone-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-stone-200 bg-white text-xs font-semibold text-stone-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Medical Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const DoctorAppointment = () => {
  const dispatch = useDispatch();
  const { dashboard, loading } = useSelector((s) => s.doctor);
  const { loading: actionLoading, successMessage } = useSelector(
    (s) => s.appointment,
  );

  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    dispatch(getDoctorDashboard());
  }, [dispatch]);

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearAppointmentSuccess());
      setSelectedAppointment(null);
      dispatch(getDoctorDashboard());
    }
  }, [successMessage, dispatch]);

  if (loading) {
    return (
      <div className="bento-card flex flex-col items-center justify-center h-[55vh] gap-3">
        <Ripples size={52} speed={2} color="#042F2E" />
        <span className="font-mono text-[11px] font-bold text-stone-500 uppercase tracking-widest animate-pulse">
          Loading schedule...
        </span>
      </div>
    );
  }

  const appointments = dashboard?.upcomingAppointments || [];
  const totalPages = Math.max(1, Math.ceil(appointments.length / itemsPerPage));
  const currentItems = appointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="space-y-6">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

      <header className="bento-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
        <div>
          <span className="pill-badge">
            <CalendarClock size={12} /> Active Consultations
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Consultation{" "}
            <span className="italic text-[#0D5C57]">Queue</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Manage upcoming patient visits and attach clinical summaries.
          </p>
        </div>
        <span className="self-start sm:self-auto rounded-full bg-[#042F2E] text-white px-4 py-1.5 font-mono text-xs font-semibold">
          {appointments.length} Upcoming
        </span>
      </header>

      <div className="space-y-4">
        {currentItems.length ? (
          <>
            {currentItems.map((appt) => (
              <AppointmentCard
                key={appt._id}
                appointment={appt}
                onCompleteClick={setSelectedAppointment}
              />
            ))}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-full bg-white border border-stone-200 text-stone-600 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-9 h-9 rounded-full text-xs font-bold border cursor-pointer ${
                      currentPage === i + 1
                        ? "bg-[#042F2E] text-white border-[#042F2E]"
                        : "bg-white text-stone-600 border-stone-200"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-full bg-white border border-stone-200 text-stone-600 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bento-card py-20 text-center">
            <Calendar size={36} className="mx-auto text-stone-300 mb-3" />
            <p className="text-sm font-bold text-stone-800">No Upcoming Appointments</p>
            <p className="text-xs text-stone-500 mt-1">
              Your upcoming patient consultation schedule is currently clear.
            </p>
          </div>
        )}
      </div>

      {selectedAppointment && (
        <CompleteModal
          onClose={() => setSelectedAppointment(null)}
          onSubmit={(medicalRecord) =>
            dispatch(
              completeAppointment({
                appointmentId: selectedAppointment._id,
                medicalRecord,
              }),
            )
          }
          loading={actionLoading}
        />
      )}
    </div>
  );
};

export default DoctorAppointment;
