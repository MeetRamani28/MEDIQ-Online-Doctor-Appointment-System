/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getDoctorProfile,
  updateDoctorProfile,
} from "../../features/doctor/doctorThunks";
import {
  clearDoctorError,
  clearDoctorSuccess,
} from "../../features/doctor/doctorSlice";
import {
  User,
  Mail,
  GraduationCap,
  Briefcase,
  MapPin,
  IndianRupee,
  Save,
  Camera,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Ripples } from "ldrs/react";
import { toast, ToastContainer } from "react-toastify";
import getImageSrc from "../../components/atoms/getImageSrc";
import "react-toastify/dist/ReactToastify.css";
import "ldrs/react/Ripples.css";

const DoctorProfile = () => {
  const dispatch = useDispatch();
  const { profile, loading, error, successMessage } = useSelector(
    (s) => s.doctor,
  );
  const [form, setForm] = useState({});
  const [avatarPreview, setAvatarPreview] = useState(null);

  useEffect(() => {
    dispatch(getDoctorProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      const doctorProfile = profile.doctorProfile || {};
      setForm({
        fullName: profile.fullName || "",
        email: profile.email || "",
        degree: doctorProfile.degree || "",
        experience: doctorProfile.experience || "",
        consultationFee: doctorProfile.consultationFee || "",
        hospitalAddress: doctorProfile.hospitalAddress || "",
        description: doctorProfile.description || "",
        avatar: null,
      });
      setAvatarPreview(getImageSrc(doctorProfile.profileImage) || null);
    }
  }, [profile]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearDoctorError());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearDoctorSuccess());
    }
  }, [error, successMessage, dispatch]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setForm({ ...form, avatar: file });
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      if (form[key] !== null && form[key] !== undefined) {
        const fieldName = key === "avatar" ? "profileImage" : key;
        formData.append(fieldName, form[key]);
      }
    });
    dispatch(updateDoctorProfile(formData));
  };

  if (loading && !profile) {
    return (
      <div className="bento-card h-[55vh] flex flex-col justify-center items-center gap-4">
        <Ripples size={52} color="#042F2E" />
        <span className="font-mono text-[11px] font-bold text-stone-500 uppercase tracking-widest animate-pulse">
          Loading practitioner profile...
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar />

      <header className="bento-card p-6 sm:p-8 text-left">
        <span className="pill-badge">
          <Stethoscope size={12} /> Practitioner Profile
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
          Identity &amp;{" "}
          <span className="italic text-[#0D5C57]">Credentials</span>
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Keep your consultation details, clinic location, and portrait photo current.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bento-card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 text-left">
          <div className="relative group shrink-0">
            <div className="w-28 h-28 rounded-3xl overflow-hidden border-2 border-stone-200 bg-stone-50 relative">
              <img
                src={avatarPreview || "/images/doctor.png"}
                alt="Doctor Portrait"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center cursor-pointer">
                <Camera className="text-white" size={22} />
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
            <div className="absolute -bottom-1.5 -right-1.5 bg-[#042F2E] text-emerald-300 p-1.5 rounded-xl border-2 border-white">
              <ShieldCheck size={15} />
            </div>
          </div>

          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-800">
              Verified Clinician
            </span>
            <h2 className="font-display text-3xl font-semibold text-stone-950 capitalize mt-1.5">
              Dr. {(form.fullName || "").replace(/^dr\.?\s*/i, "") || "Practitioner"}
            </h2>
            <p className="text-xs text-stone-500 flex items-center justify-center sm:justify-start gap-1.5 mt-1">
              <Mail size={13} className="text-[#0D5C57]" /> {form.email}
            </p>
          </div>
        </div>

        <div className="bento-card p-6 sm:p-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field
              icon={<User size={15} />}
              label="Full Name"
              name="fullName"
              value={form.fullName || ""}
              onChange={handleChange}
            />
            <Field
              icon={<Mail size={15} />}
              label="Email Address"
              name="email"
              value={form.email || ""}
              disabled
            />
            <Field
              icon={<GraduationCap size={15} />}
              label="Medical Degree"
              name="degree"
              value={form.degree || ""}
              onChange={handleChange}
              placeholder="MBBS, MD"
            />
            <Field
              icon={<Briefcase size={15} />}
              label="Experience (Years)"
              name="experience"
              value={form.experience || ""}
              onChange={handleChange}
            />
            <Field
              icon={<IndianRupee size={15} />}
              label="Consultation Fee (INR)"
              name="consultationFee"
              value={form.consultationFee || ""}
              onChange={handleChange}
            />
            <Field
              icon={<MapPin size={15} />}
              label="Hospital / Clinic Address"
              name="hospitalAddress"
              value={form.hospitalAddress || ""}
              onChange={handleChange}
            />
          </div>

          <div className="mt-5">
            <label className="font-mono text-[10px] font-bold text-stone-500 uppercase block mb-1.5">
              Clinical Biography
            </label>
            <textarea
              name="description"
              rows={3}
              value={form.description || ""}
              onChange={handleChange}
              placeholder="Summarize your specialization, procedures, and approach..."
              className="w-full rounded-2xl border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] px-4 py-3 text-xs font-medium text-stone-800 outline-none resize-none"
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white font-semibold text-xs transition cursor-pointer disabled:opacity-50"
            >
              <Save size={14} />
              {loading ? "Saving..." : "Save Profile Changes"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

const Field = ({ icon, label, ...props }) => (
  <div className="space-y-1.5 text-left">
    <label className="font-mono text-[10px] font-bold text-stone-500 uppercase block">
      {label}
    </label>
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
        {icon}
      </span>
      <input
        {...props}
        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] text-xs font-semibold text-stone-800 outline-none disabled:opacity-60"
      />
    </div>
  </div>
);

export default DoctorProfile;
