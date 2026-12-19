import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Ripples } from "ldrs/react";
import { SearchX, Users2 } from "lucide-react";
import "ldrs/react/Ripples.css";
import DoctorCard from "./DoctorCard";

const Doctors = ({ specialization }) => {
  const navigate = useNavigate();
  const { doctors, loading } = useSelector((state) => state.specialization);
  const [showNoDoctors, setShowNoDoctors] = useState(false);

  useEffect(() => {
    let timer;
    if (!loading && (!doctors || doctors.length === 0)) {
      timer = setTimeout(() => setShowNoDoctors(true), 1200);
    } else {
      setShowNoDoctors(false);
    }
    return () => clearTimeout(timer);
  }, [loading, doctors]);

  if (loading) {
    return (
      <div className="bento-card flex flex-col justify-center items-center h-[45vh] w-full mt-6">
        <Ripples size="56" speed="2" color="#042F2E" />
        <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-stone-500">
          Syncing specialists directory...
        </p>
      </div>
    );
  }

  if (showNoDoctors) {
    return (
      <div className="bento-card flex flex-col items-center justify-center py-20 px-6 text-center mt-6">
        <div className="w-16 h-16 bg-stone-50 rounded-2xl flex items-center justify-center mb-4 border border-stone-200">
          <SearchX className="text-stone-400" size={28} />
        </div>
        <h3 className="font-display text-3xl font-semibold text-stone-950 mb-1">
          No Specialists Available
        </h3>
        <p className="text-stone-500 max-w-sm text-xs">
          Currently no doctors are listed under{" "}
          <span className="text-teal-900 font-bold">&ldquo;{specialization}&rdquo;</span>.
          Select another clinical department above.
        </p>
      </div>
    );
  }

  if (doctors && doctors.length > 0) {
    return (
      <div className="w-full mt-6 space-y-5">
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#042F2E] text-emerald-300">
              <Users2 size={16} />
            </span>
            <div>
              <p className="text-sm font-bold text-stone-950">
                {doctors.length} Verified Professionals
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
                Department: {specialization || "All"}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor._id} doctor={doctor} navigate={navigate} />
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default Doctors;
