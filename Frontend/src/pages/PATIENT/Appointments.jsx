import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getMyAppointments,
  cancelAppointment,
} from "../../features/appointments/appointmentThunks";
import { useNavigate } from "react-router-dom";
import {
  clearAppointmentError,
  clearAppointmentSuccess,
} from "../../features/appointments/appointmentSlice";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import { toast } from "react-toastify";
import { format } from "date-fns";
import {
  Calendar,
  Clock,
  MapPin,
  X,
  CheckCircle2,
  History,
  Timer,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const statusConfig = {
  PENDING: {
    style: "bg-amber-50 text-amber-800 border-amber-200",
    label: "Scheduled",
    icon: <Timer size={12} className="animate-pulse" />,
  },
  CANCELLED: {
    style: "bg-stone-100 text-stone-500 border-stone-200",
    label: "Cancelled",
    icon: <X size={12} />,
  },
  COMPLETED: {
    style: "bg-emerald-50 text-emerald-800 border-emerald-200",
    label: "Completed",
    icon: <CheckCircle2 size={12} />,
  },
};

const MyAppointments = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    myAppointments = [],
    loading,
    error,
    successMessage,
  } = useSelector((state) => state.appointment || {});

  const [currentPage, setCurrentPage] = useState(1);
  const appointmentsPerPage = 5;

  useEffect(() => {
    dispatch(getMyAppointments());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAppointmentError());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearAppointmentSuccess());
    }
  }, [error, successMessage, dispatch]);

  const handleCancel = (id) => {
    if (window.confirm("Confirm cancellation of this medical consultation?")) {
      dispatch(cancelAppointment(id));
    }
  };

  const indexOfLastAppt = currentPage * appointmentsPerPage;
  const indexOfFirstAppt = indexOfLastAppt - appointmentsPerPage;
  const currentAppointments = myAppointments.slice(
    indexOfFirstAppt,
    indexOfLastAppt,
  );
  const totalPages = Math.ceil(myAppointments.length / appointmentsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) {
    return (
      <div className="bento-card flex flex-col justify-center items-center h-80">
        <Ripples size="54" speed="2" color="#042F2E" />
        <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-stone-500">
          Loading Consultations...
        </p>
      </div>
    );
  }

  const stats = {
    active: myAppointments.filter((a) => a.status === "PENDING").length,
    total: myAppointments.length,
  };

  return (
    <section className="pb-14 max-w-5xl mx-auto space-y-6">
      <header className="bento-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="pill-badge">
            <Calendar size={12} /> Consultation Timeline
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Medical{" "}
            <span className="italic text-[#0D5C57]">Appointments</span>
          </h1>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Manage upcoming visits, completed clinical notes, and slot cancellations.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <StatBlock label="Scheduled" value={stats.active} />
          <div className="h-8 w-px bg-stone-200" />
          <StatBlock label="Total Visits" value={stats.total} />
        </div>
      </header>

      {myAppointments.length === 0 ? (
        <div className="bento-card py-20 text-center">
          <Calendar className="mx-auto text-stone-300 mb-3" size={40} />
          <p className="text-sm font-bold text-stone-900">No Appointments Yet</p>
          <p className="text-xs text-stone-500 mt-1">
            Browse specialists or book directly from a MediLens AI lab report.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {currentAppointments.map((appt) => {
            const cleanDocName = (appt.doctor?.fullName || "Specialist").replace(/^dr\.?\s*/i, "");
            const st = statusConfig[appt.status] || statusConfig.PENDING;
            return (
              <div
                key={appt._id}
                className="bento-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-[#042F2E] text-white shrink-0">
                    <span className="font-mono text-[9px] uppercase text-emerald-300">
                      {format(new Date(appt.appointmentDate), "MMM")}
                    </span>
                    <span className="font-mono text-lg font-bold leading-none mt-0.5">
                      {format(new Date(appt.appointmentDate), "dd")}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-stone-950 capitalize">
                      Dr. {cleanDocName}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-stone-500 text-xs font-medium">
                      <span className="flex items-center gap-1 font-mono">
                        <Clock size={12} className="text-[#0D5C57]" /> {appt.appointmentTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-[#0D5C57]" /> MEDIQ Clinical Hub
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] font-bold uppercase ${st.style}`}
                  >
                    {st.icon}
                    {st.label}
                  </span>

                  {appt.status === "PENDING" && (
                    <button
                      type="button"
                      onClick={() => handleCancel(appt._id)}
                      className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer transition"
                    >
                      <X size={13} /> Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {myAppointments.length > appointmentsPerPage && (
            <div className="pt-4 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-full border border-stone-200 bg-white text-stone-600 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  type="button"
                  onClick={() => paginate(i + 1)}
                  className={`w-9 h-9 rounded-full text-xs font-bold border cursor-pointer ${
                    currentPage === i + 1
                      ? "bg-[#042F2E] text-white border-[#042F2E]"
                      : "bg-white border-stone-200 text-stone-600"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-full border border-stone-200 bg-white text-stone-600 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}

      <div className="bento-dark p-6 sm:p-7 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 bg-white/10 border border-white/15 rounded-2xl flex items-center justify-center text-emerald-300 shrink-0">
            <History size={18} />
          </div>
          <p className="text-sm font-medium text-stone-200">
            Need a follow-up visit or a different department specialist?
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/patient/services")}
          className="rounded-full bg-white text-teal-950 hover:bg-emerald-50 px-6 py-2.5 text-xs font-bold transition cursor-pointer shrink-0"
        >
          Browse Specialists →
        </button>
      </div>
    </section>
  );
};

const StatBlock = ({ label, value }) => (
  <div className="text-left sm:text-right">
    <p className="font-mono text-[10px] font-bold text-stone-400 uppercase tracking-wider">
      {label}
    </p>
    <p className="font-display text-3xl font-semibold text-stone-950 leading-none mt-1">
      {value}
    </p>
  </div>
);

export default MyAppointments;
