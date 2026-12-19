/* eslint-disable no-unused-vars */
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllDoctors,
  toggleDoctorStatus,
  deleteDoctor,
  addDoctor,
  updateDoctor,
} from "../../features/admin/adminThunks";
import { fetchSpecializations } from "../../features/specialization/specializationThunks";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  ShieldCheck,
  ShieldAlert,
  Award,
  Banknote,
  MapPin,
  Layers,
  Search,
  Stethoscope,
} from "lucide-react";
import getImageSrc from "../../components/atoms/getImageSrc";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";

const AdminDoctors = () => {
  const dispatch = useDispatch();
  const { doctors = [], loading, error } = useSelector((state) => state.admin);
  const { list: specializations } = useSelector(
    (state) => state.specialization,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSpec, setFilterSpec] = useState("ALL");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    degree: "",
    experience: "",
    consultationFee: "",
    description: "",
    hospitalAddress: "",
    specialization: "",
    available: true,
    maxAppointmentsPerDay: 10,
    profileImage: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 9;

  useEffect(() => {
    dispatch(fetchAllDoctors());
    dispatch(fetchSpecializations());
  }, [dispatch]);

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return doctors.filter((doc) => {
      const specId = doc.doctorProfile?.specialization?._id || doc.doctorProfile?.specialization;
      if (filterSpec !== "ALL" && specId !== filterSpec) return false;
      if (!q) return true;
      return (
        (doc.fullName || "").toLowerCase().includes(q) ||
        (doc.email || "").toLowerCase().includes(q) ||
        (doc.doctorProfile?.hospitalAddress || "").toLowerCase().includes(q)
      );
    });
  }, [doctors, searchQuery, filterSpec]);

  const handleOpenModal = (doctor = null) => {
    if (doctor) {
      setEditingId(doctor._id);
      setFormData({
        fullName: doctor.fullName || "",
        email: doctor.email || "",
        password: "",
        degree: doctor.doctorProfile?.degree || "",
        experience: doctor.doctorProfile?.experience || "",
        consultationFee: doctor.doctorProfile?.consultationFee || "",
        description: doctor.doctorProfile?.description || "",
        hospitalAddress: doctor.doctorProfile?.hospitalAddress || "",
        specialization: doctor.doctorProfile?.specialization?._id || "",
        available: doctor.doctorProfile?.available ?? true,
        maxAppointmentsPerDay:
          doctor.doctorProfile?.maxAppointmentsPerDay || 10,
        profileImage: null,
      });
      setImagePreview(getImageSrc(doctor.doctorProfile?.profileImage));
    } else {
      setEditingId(null);
      setFormData({
        fullName: "",
        email: "",
        password: "",
        degree: "",
        experience: "",
        consultationFee: "",
        description: "",
        hospitalAddress: "",
        specialization: "",
        available: true,
        maxAppointmentsPerDay: 10,
        profileImage: null,
      });
      setImagePreview(null);
    }
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, profileImage: files[0] });
      setImagePreview(URL.createObjectURL(files[0]));
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") data.append(key, value);
    });

    if (editingId) {
      setIsModalOpen(false);
      try {
        await dispatch(updateDoctor({ id: editingId, doctorData: data })).unwrap();
        toast.success("Doctor updated successfully!");
        dispatch(fetchAllDoctors());
      } catch {
        toast.error("Update failed. Re-syncing system data.");
        dispatch(fetchAllDoctors());
      }
    } else {
      setIsModalOpen(false);
      try {
        await dispatch(addDoctor(data)).unwrap();
        toast.success("Doctor registered successfully!");
        dispatch(fetchAllDoctors());
      } catch {
        toast.error("Failed to add doctor.");
      }
    }
  };

  const handleDelete = async (id) => {
    dispatch({ type: "admin/deleteDoctorOptimistic", payload: id });
    try {
      await dispatch(deleteDoctor(id)).unwrap();
      toast.success("Doctor deleted successfully.");
    } catch {
      toast.error("Failed to delete doctor.");
      dispatch(fetchAllDoctors());
    }
  };

  const handleToggleStatus = async (id) => {
    dispatch({ type: "admin/toggleDoctorOptimistic", payload: id });
    try {
      await dispatch(toggleDoctorStatus(id)).unwrap();
    } catch {
      toast.error("Failed to update status.");
      dispatch(fetchAllDoctors());
    }
  };

  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = filteredDoctors.slice(indexOfFirstDoctor, indexOfLastDoctor);
  const totalPages = Math.max(1, Math.ceil(filteredDoctors.length / doctorsPerPage));

  return (
    <div className="space-y-6">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

      {/* Header Bento Card */}
      <header className="bento-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div>
          <span className="pill-badge">
            <Stethoscope size={12} /> Specialist Roster ({doctors.length})
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Practitioner{" "}
            <span className="italic text-[#0D5C57]">Directory</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Verify credentials, filter by department, toggle intake status, or register new clinicians.
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleOpenModal()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#042F2E] hover:bg-[#0D5C57] text-white font-semibold text-xs rounded-full shadow-sm transition cursor-pointer shrink-0"
        >
          <Plus size={15} strokeWidth={2.5} /> Register New Doctor
        </button>
      </header>

      {/* Filter & Search Bar */}
      <div className="bento-card p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by doctor name, email, or hospital location..."
            className="w-full rounded-full border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] pl-9 pr-4 py-2 text-xs font-medium text-stone-800 outline-none transition"
          />
        </div>
        <select
          value={filterSpec}
          onChange={(e) => {
            setFilterSpec(e.target.value);
            setCurrentPage(1);
          }}
          className="rounded-full border border-stone-200 bg-stone-50/70 px-4 py-2 text-xs font-semibold text-stone-700 outline-none focus:border-[#0D5C57]"
        >
          <option value="ALL">All Departments ({doctors.length})</option>
          {specializations.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="bento-card flex flex-col justify-center items-center h-[40vh]">
          <Ripples size={52} speed={2} color="#042F2E" />
          <p className="mt-5 text-stone-500 font-mono text-[11px] font-semibold tracking-widest uppercase animate-pulse">
            Loading practitioner registry...
          </p>
        </div>
      )}

      {error && (
        <div className="bento-card border-rose-200 bg-rose-50/70 p-4 text-sm text-rose-900 font-medium">
          {error}
        </div>
      )}

      {!loading && currentDoctors.length === 0 && (
        <div className="bento-card p-12 text-center text-sm text-stone-500">
          No practitioners match the current filter. Try clearing the search box or switching departments.
        </div>
      )}

      {!loading && currentDoctors.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {currentDoctors.map((doc) => {
            const specName =
              specializations.find((s) => s._id === doc.doctorProfile?.specialization?._id)
                ?.name ||
              doc.doctorProfile?.specialization?.name ||
              "General Medicine";
            return (
              <div
                key={doc._id}
                className="bento-card p-5 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={getImageSrc(doc.doctorProfile?.profileImage)}
                        alt={doc.fullName}
                        className="w-14 h-14 rounded-2xl object-cover border border-stone-200 bg-stone-50 shrink-0"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-stone-950 capitalize truncate">
                          Dr. {(doc.fullName || "").replace(/^dr\.?\s*/i, "")}
                        </h3>
                        <p className="text-xs text-stone-500 truncate mt-0.5">
                          {doc.email}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleStatus(doc._id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase border cursor-pointer shrink-0 transition ${
                        doc.doctorProfile?.isActive
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                          : "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                      }`}
                    >
                      {doc.doctorProfile?.isActive ? (
                        <ShieldCheck size={11} />
                      ) : (
                        <ShieldAlert size={11} />
                      )}
                      {doc.doctorProfile?.isActive ? "Active" : "Halted"}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 font-mono text-[10px] font-semibold">
                      <Award size={10} /> {doc.doctorProfile?.degree || "MBBS, MD"}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200/70 text-[#0D5C57] font-mono text-[10px] font-bold">
                      <Layers size={10} /> {specName}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-stone-50/80 border border-stone-100 p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase text-stone-400 font-bold">
                        Experience
                      </span>
                      <span className="font-semibold text-stone-800">
                        {doc.doctorProfile?.experience || 0} Years
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase text-stone-400 font-bold">
                        Consultation Fee
                      </span>
                      <span className="font-mono font-bold text-stone-950 inline-flex items-center gap-1">
                        <Banknote size={12} className="text-[#0D5C57]" /> ₹
                        {doc.doctorProfile?.consultationFee || 0}
                      </span>
                    </div>
                    <div className="flex gap-2 pt-2 border-t border-stone-200/60">
                      <MapPin size={13} className="text-stone-400 shrink-0 mt-0.5" />
                      <p className="text-stone-600 line-clamp-1">
                        {doc.doctorProfile?.hospitalAddress || "MEDIQ Clinic Network"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-stone-100">
                  <span className="font-mono text-[10px] text-stone-400">
                    PASS: doctor@123
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenModal(doc)}
                      className="p-2 rounded-full border border-stone-200 bg-stone-50 hover:bg-[#042F2E] hover:text-white text-stone-600 transition cursor-pointer"
                      title="Edit Doctor"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(doc._id)}
                      className="p-2 rounded-full border border-stone-200 bg-stone-50 hover:bg-rose-600 hover:text-white text-stone-600 transition cursor-pointer"
                      title="Remove Doctor"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-1.5 pt-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              type="button"
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full border transition cursor-pointer ${
                currentPage === i + 1
                  ? "bg-[#042F2E] text-white border-[#042F2E]"
                  : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 backdrop-blur-xs p-4">
          <div className="bento-card w-full max-w-2xl p-6 sm:p-7 overflow-y-auto max-h-[88vh]">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-stone-100">
              <div>
                <h2 className="font-display text-2xl font-semibold text-stone-950">
                  {editingId ? "Update Practitioner Profile" : "Register New Specialist"}
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Manage credentials, specialty assignment, and consultation fees.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full border border-stone-200 hover:bg-stone-100 text-stone-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder={editingId ? "Leave blank to preserve" : "Minimum 6 chars"}
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Degree
                  </label>
                  <input
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Experience (Yrs)
                  </label>
                  <input
                    type="number"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Fee (INR)
                  </label>
                  <input
                    type="number"
                    name="consultationFee"
                    value={formData.consultationFee}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Max Intakes / Day
                  </label>
                  <input
                    type="number"
                    name="maxAppointmentsPerDay"
                    value={formData.maxAppointmentsPerDay}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Department
                  </label>
                  <select
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none bg-white font-medium"
                    required
                  >
                    <option value="">Select Department</option>
                    {specializations.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Clinic / Hospital Address
                  </label>
                  <input
                    type="text"
                    name="hospitalAddress"
                    value={formData.hospitalAddress}
                    onChange={handleChange}
                    className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                  Clinical Bio
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={2}
                  className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-4">
                <div>
                  <label className="font-mono text-[10px] font-bold text-stone-500 uppercase block mb-1">
                    Portrait Image
                  </label>
                  <input
                    type="file"
                    name="profileImage"
                    accept="image/*"
                    onChange={handleChange}
                    className="text-xs text-stone-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:bg-stone-100 file:font-semibold"
                  />
                </div>
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-14 h-14 rounded-2xl object-cover border border-stone-200"
                  />
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white font-semibold py-3 text-xs transition cursor-pointer"
              >
                {editingId ? "Save Changes" : "Confirm Registration"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDoctors;
