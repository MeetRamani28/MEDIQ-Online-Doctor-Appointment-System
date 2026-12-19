/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDoctorMedicalRecords } from "../../features/doctor/doctorThunks";
import { clearDoctorError } from "../../features/doctor/doctorSlice";
import {
  User,
  Calendar,
  Clock,
  Stethoscope,
  X,
  Search,
  ClipboardCheck,
  Pill,
  History,
  ShieldCheck,
  Thermometer,
  PenTool,
  FileText,
} from "lucide-react";
import { Ripples } from "ldrs/react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "ldrs/react/Ripples.css";

const RecordCard = ({ record, onView }) => {
  const initials = (record.user?.fullName || "PT")
    .split(" ")
    .map((n) => n[0])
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
              {record.user?.fullName || "Registered Patient"}
            </h3>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold text-stone-500 mt-1">
              <span className="flex items-center gap-1">
                <Calendar size={12} className="text-[#0D5C57]" />
                {new Date(record.appointmentDate).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-[#0D5C57]" />
                {record.appointmentTime}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-[10px] font-bold text-emerald-800">
            <ShieldCheck size={11} /> #{record._id.slice(-6).toUpperCase()}
          </span>
          <button
            type="button"
            onClick={() => onView(record)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white text-xs font-semibold transition cursor-pointer"
          >
            <FileText size={13} /> Open Record
          </button>
        </div>
      </div>
    </div>
  );
};

const InfoBlock = ({ label, value, icon: Icon }) => (
  <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4">
    <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-2">
      <Icon size={13} className="text-[#0D5C57]" />
      <span>{label}</span>
    </div>
    <p className="text-sm font-medium text-stone-800 leading-relaxed">
      {value || "Not recorded"}
    </p>
  </div>
);

const RecordModal = ({ record, onClose }) => {
  const mr = record.medicalRecord || {};
  return (
    <div className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bento-card w-full max-w-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#042F2E]/5 text-[#0D5C57]">
              <ClipboardCheck size={20} />
            </div>
            <div className="text-left">
              <h2 className="font-display text-2xl font-semibold text-stone-950">
                Clinical Summary
              </h2>
              <p className="font-mono text-[10px] text-stone-500 uppercase">
                Verified Patient Archive
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full border border-stone-200 hover:bg-stone-100 text-stone-600 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto text-left grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <InfoBlock label="Patient Name" value={record.user?.fullName} icon={User} />
          </div>
          <InfoBlock label="Symptoms" value={mr.symptoms} icon={Thermometer} />
          <InfoBlock label="Impression / Diagnosis" value={mr.diagnosis} icon={Stethoscope} />
          <div className="md:col-span-2">
            <InfoBlock label="Prescription / Plan" value={mr.prescription} icon={Pill} />
          </div>
          <div className="md:col-span-2">
            <InfoBlock label="Doctor Remarks" value={mr.doctorNotes} icon={PenTool} />
          </div>
        </div>

        <div className="px-6 py-4 bg-stone-50/80 border-t border-stone-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const DoctorMedicalRecord = () => {
  const dispatch = useDispatch();
  const { medicalRecords = [], loading, error } = useSelector((s) => s.doctor);
  const [selected, setSelected] = useState(null);
  const [searchTerm, setSearch] = useState("");

  useEffect(() => {
    dispatch(getDoctorMedicalRecords());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearDoctorError());
    }
  }, [error, dispatch]);

  const filteredRecords = medicalRecords.filter((r) =>
    r.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="bento-card h-[55vh] flex flex-col justify-center items-center gap-3">
        <Ripples size={52} speed={2} color="#042F2E" />
        <span className="font-mono text-[11px] font-bold text-stone-500 uppercase tracking-widest animate-pulse">
          Loading archives...
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

      <header className="bento-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 text-left">
        <div>
          <span className="pill-badge">
            <History size={12} /> Patient Archive ({medicalRecords.length})
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Medical{" "}
            <span className="italic text-[#0D5C57]">Records</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Completed consultation summaries and signed prescriptions.
          </p>
        </div>

        <div className="relative min-w-[260px] sm:min-w-[300px]">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
            size={15}
          />
          <input
            type="text"
            placeholder="Search by patient name..."
            value={searchTerm}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-stone-50/70 focus:bg-white border border-stone-200 focus:border-[#0D5C57] rounded-full outline-none text-xs font-medium"
          />
        </div>
      </header>

      <div className="space-y-4">
        {filteredRecords.length ? (
          filteredRecords.map((r) => (
            <RecordCard key={r._id} record={r} onView={setSelected} />
          ))
        ) : (
          <div className="bento-card py-20 text-center">
            <History size={38} className="mx-auto text-stone-300 mb-3" />
            <p className="text-sm font-bold text-stone-800">No Archived Records Found</p>
            <p className="text-xs text-stone-500 mt-1">
              {searchTerm
                ? "Try clearing your search filter."
                : "Completed visits appear here with full clinical notes."}
            </p>
          </div>
        )}
      </div>

      {selected && (
        <RecordModal record={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default DoctorMedicalRecord;
