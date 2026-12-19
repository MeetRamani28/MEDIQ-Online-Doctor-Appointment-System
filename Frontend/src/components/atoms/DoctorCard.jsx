import { useState } from "react";
import getImageSrc from "./getImageSrc";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  ShieldCheck,
  Star,
} from "lucide-react";

const DoctorCard = ({ doctor, navigate }) => {
  const profile = doctor.doctorProfile || {};
  const [imgFailed, setImgFailed] = useState(false);
  const rawImg = getImageSrc(profile.profileImage);
  const initials = (doctor.fullName || "DR")
    .replace(/^dr\.?\s*/i, "")
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("");

  return (
    <article className="clinical-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl">
      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="relative">
            {profile.profileImage && !imgFailed ? (
              <img
                src={rawImg}
                alt={doctor.fullName}
                onError={() => setImgFailed(true)}
                className="h-20 w-20 rounded-2xl border-2 border-stone-200 object-cover shadow-xs"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-950 to-teal-700 font-mono text-xl font-bold text-white shadow-xs">
                {initials || "DR"}
              </div>
            )}
            <div className="absolute -bottom-1.5 -right-1.5 rounded-full border-2 border-white bg-emerald-600 p-1 text-white shadow-xs">
              <CheckCircle2 size={11} />
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] font-bold text-stone-700">
              <Star className="fill-amber-400 text-amber-400" size={11} />
              4.9
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-800">
              <ShieldCheck size={11} />
              Verified
            </span>
          </div>
        </div>

        <h3 className="text-lg font-bold capitalize tracking-tight text-stone-950">
          {doctor.fullName?.toLowerCase().startsWith("dr")
            ? doctor.fullName
            : `Dr. ${doctor.fullName}`}
        </h3>
        <span className="mt-1.5 inline-block rounded-full bg-teal-50 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-900 border border-teal-200/80">
          {profile.specialization?.name || "Specialist"}
        </span>

        {profile.description && (
          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-stone-600">
            {profile.description}
          </p>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 rounded-2xl border border-stone-200/80 bg-stone-50/80 px-3 py-2">
            <GraduationCap size={14} className="shrink-0 text-teal-800" />
            <span className="truncate text-[11px] font-semibold text-stone-700">
              {profile.degree || "MBBS, MD"}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-stone-200/80 bg-stone-50/80 px-3 py-2">
            <Clock size={14} className="shrink-0 text-teal-800" />
            <span className="text-[11px] font-semibold text-stone-700">
              {profile.experience || 0}+ Yrs Exp
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-wider text-stone-500">
            Consultation Fee
          </span>
          <p className="font-mono text-2xl font-bold text-stone-950">
            ₹{profile.consultationFee || "500"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/patient/doctors/${doctor._id}`)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-900"
        >
          <span>Book Slot</span>
          <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
};

export default DoctorCard;
