import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import { fetchDoctorById } from "../../features/specialization/specializationThunks";
import { createAppointment } from "../../features/appointments/appointmentThunks";
import getImageSrc from "../../components/atoms/getImageSrc";
import Button from "../../components/atoms/PatientButton";
import { addDays, startOfWeek, format, isToday } from "date-fns";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  Clock,
  MapPin,
  Star,
  GraduationCap,
  Mail,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Briefcase,
  Verified,
} from "lucide-react";

const DoctorDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, doctors, selectedDoctor } = useSelector(
    (state) => state.specialization,
  );

  const doctor = doctors.find((d) => d._id === id) || selectedDoctor;
  const profile = doctor?.doctorProfile;

  useEffect(() => {
    if (!doctor) dispatch(fetchDoctorById(id));
    window.scrollTo(0, 0);
  }, [dispatch, id, doctor]);

  const [currentWeek, setCurrentWeek] = useState(
    startOfWeek(new Date(), { weekStartsOn: 1 }),
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookedSlots, setBookedSlots] = useState([]);

  const nextWeek = () => setCurrentWeek((prev) => addDays(prev, 7));
  const prevWeek = () => setCurrentWeek((prev) => addDays(prev, -7));

  const generateTimeSlots = (day) => {
    const now = new Date();
    const selectedDate = new Date(day);
    let startHour = 9;
    if (isToday(selectedDate)) startHour = now.getHours() + 1;
    const slots = [];
    for (let i = Math.max(startHour, 9); i <= 20; i++) {
      const slotDate = new Date(day);
      slotDate.setHours(i, 0, 0);
      slots.push(format(slotDate, "hh:mm a"));
    }
    return slots.slice(0, profile?.maxAppointmentsPerDay || slots.length);
  };

  const weekDays = [...Array(7)].map((_, i) => {
    const day = addDays(currentWeek, i);
    const fullDate = format(day, "yyyy-MM-dd");
    return {
      dayName: format(day, "EEE"),
      date: format(day, "dd"),
      fullDate,
      timeSlots: generateTimeSlots(day).filter((s) => !bookedSlots.includes(s)),
    };
  });

  const activeFullDate = weekDays[selectedDayIndex]?.fullDate;

  useEffect(() => {
    if (!doctor?._id || !activeFullDate) return undefined;
    let cancelled = false;
    const apiBase = (import.meta.env.VITE_API_URL || "http://localhost:3000/api").replace(/\/+$/, "");
    axios
      .get(`${apiBase}/appointments/booked-slots`, {
        params: { doctorId: doctor._id, date: activeFullDate },
      })
      .then((res) => {
        if (!cancelled) {
          setBookedSlots(Array.isArray(res.data?.bookedSlots) ? res.data.bookedSlots : []);
        }
      })
      .catch(() => {
        if (!cancelled) setBookedSlots([]);
      });
    return () => {
      cancelled = true;
    };
  }, [doctor?._id, activeFullDate]);

  const handleBook = async () => {
    if (!selectedSlot) return;
    setBookingLoading(true);
    try {
      await dispatch(
        createAppointment({
          doctorId: doctor._id,
          appointmentDate: activeFullDate,
          appointmentTime: selectedSlot,
        }),
      ).unwrap();
      toast.success(`Success! Slot booked at ${selectedSlot}`);
      setBookedSlots((prev) => [...prev, selectedSlot]);
      setSelectedSlot(null);
    } catch (err) {
      toast.error(err || "Booking failed");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading)
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-white">
        <Ripples size="64" speed="2" color="#0097a7" />
      </div>
    );

  if (!doctor) return null;

  return (
    <main className="pb-16 font-sans selection:bg-teal-900 selection:text-white">
      <div className="max-w-6xl mx-auto">
        {/* TOP BAR */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-stone-600 hover:text-teal-900 transition-all group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-xs font-bold uppercase tracking-widest">
              Specialists
            </span>
          </button>
          <div className="flex items-center gap-2 px-4 py-1.5 bg-emerald-50 rounded-full border border-emerald-200">
            <Verified size={14} className="text-emerald-700" />
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">
              Medical Board Verified
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: MINIMAL PROFILE */}
          <div className="lg:col-span-4 space-y-6">
            <div className="clinical-card rounded-[2rem] p-8">
              <div className="flex flex-col items-center">
                {profile?.profileImage ? (
                  <img
                    src={getImageSrc(profile?.profileImage)}
                    alt={doctor.fullName}
                    className="w-32 h-32 rounded-3xl object-cover mb-5 border-4 border-stone-100 shadow-sm"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-3xl mb-5 bg-gradient-to-br from-teal-950 to-teal-700 flex items-center justify-center font-mono text-3xl font-bold text-white shadow-sm">
                    {(doctor.fullName || "DR")
                      .replace(/^dr\.?\s*/i, "")
                      .split(" ")
                      .slice(0, 2)
                      .map((p) => p[0]?.toUpperCase() || "")
                      .join("")}
                  </div>
                )}
                <h1 className="text-2xl font-bold capitalize text-stone-950 tracking-tight mb-1 text-center">
                  {doctor.fullName?.toLowerCase().startsWith("dr")
                    ? doctor.fullName
                    : `Dr. ${doctor.fullName}`}
                </h1>
                <p className="text-teal-800 text-xs font-mono font-bold uppercase tracking-[0.2em] mb-4">
                  {profile?.specialization?.name}
                </p>
                <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1 rounded-lg">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  <span className="text-[10px] font-black text-amber-700 uppercase">
                    4.9 Review Score
                  </span>
                </div>
              </div>

              <div className="mt-8 space-y-4 pt-8 border-t border-slate-50">
                <InfoItem
                  icon={<GraduationCap size={16} />}
                  label="Education"
                  value={profile?.degree}
                />
                <InfoItem
                  icon={<Briefcase size={16} />}
                  label="Experience"
                  value={`${profile?.experience}+ Years`}
                />
                <InfoItem
                  icon={<Mail size={16} />}
                  label="Contact"
                  value={doctor.email}
                />
              </div>
            </div>

            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400 mb-2">
                  Location
                </p>
                <p className="text-sm font-medium leading-relaxed mb-4">
                  {profile?.hospitalAddress}
                </p>
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <MapPin size={20} className="text-cyan-400" />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: BOOKING ENGINE */}
          <div className="lg:col-span-8 space-y-6">
            {/* BIO CARD */}
            <div className="bg-white rounded-[2rem] p-10 border border-slate-100">
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-4">
                Professional Bio
              </h2>
              <p className="text-slate-600 text-lg font-medium leading-relaxed leading-snug">
                {profile?.description ||
                  "Dedicated to providing high-quality, compassionate healthcare. Specializing in advanced diagnosis and treatment plans tailored to individual patient needs."}
              </p>
            </div>

            {/* BOOKING CARD */}
            <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase italic">
                  Pick a Schedule
                </h2>
                <div className="flex gap-2">
                  <NavBtn onClick={prevWeek} icon={<ChevronLeft size={18} />} />
                  <NavBtn
                    onClick={nextWeek}
                    icon={<ChevronRight size={18} />}
                  />
                </div>
              </div>

              {/* DATE STRIP */}
              <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar">
                {weekDays.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedDayIndex(index);
                      setSelectedSlot(null);
                    }}
                    className={`shrink-0 flex flex-col items-center justify-center w-16 py-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      selectedDayIndex === index
                        ? "bg-teal-950 border-teal-950 text-white shadow-md -translate-y-0.5"
                        : "bg-white border-stone-200 text-stone-500 hover:border-teal-300"
                    }`}
                  >
                    <span className="text-[9px] font-black uppercase mb-1">
                      {day.dayName}
                    </span>
                    <span className="text-lg font-black tracking-tight">
                      {day.date}
                    </span>
                  </button>
                ))}
              </div>

              {/* SLOTS GRID */}
              <div className="mt-8 border-t border-slate-50 pt-10">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 flex items-center gap-2">
                  <Clock size={14} /> Select Available Time
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {weekDays[selectedDayIndex].timeSlots.length > 0 ? (
                    weekDays[selectedDayIndex].timeSlots.map((slot, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-4 rounded-xl font-bold text-xs transition-all active:scale-95 ${
                          selectedSlot === slot
                            ? "bg-slate-900 text-white shadow-xl"
                            : "bg-slate-50 text-slate-500 hover:bg-slate-100 border border-transparent"
                        }`}
                      >
                        {slot}
                      </button>
                    ))
                  ) : (
                    <div className="col-span-full py-10 bg-slate-50 rounded-2xl text-center border border-dashed border-slate-200">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                        No slots found for this date
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTION BAR */}
              <div className="mt-12 flex items-center justify-between p-2 bg-slate-50 rounded-3xl">
                <div className="pl-6">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    Consultation Fee
                  </p>
                  <p className="text-2xl font-black text-slate-900 tracking-tight">
                    ₹{profile?.consultationFee}
                  </p>
                </div>
                <Button
                  click={handleBook}
                  disabled={!selectedSlot || bookingLoading}
                  className={`!py-4 !px-8 !rounded-full !text-xs !font-bold uppercase tracking-widest transition-all ${
                    selectedSlot
                      ? "!bg-teal-950 !text-white hover:!bg-teal-900 shadow-lg"
                      : "!bg-stone-200 !text-stone-400"
                  }`}
                  name={bookingLoading ? "Processing..." : "Confirm Booking"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `.no-scrollbar::-webkit-scrollbar { display: none; }`,
        }}
      />
    </main>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="text-[#0097a7] shrink-0">{icon}</div>
    <div className="min-w-0">
      <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">
        {label}
      </p>
      <p className="text-sm font-bold text-slate-700 truncate">
        {value || "Verified Specialist"}
      </p>
    </div>
  </div>
);

const NavBtn = ({ onClick, icon }) => (
  <button
    onClick={onClick}
    className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-[#0097a7] hover:bg-cyan-50 transition-all border border-transparent hover:border-cyan-100"
  >
    {icon}
  </button>
);

export default DoctorDetail;
