import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import { fetchDoctorById } from "../../features/specialization/specializationThunks";
import { createAppointment } from "../../features/appointments/appointmentThunks";
import getImageSrc from "./getImageSrc";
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
  Briefcase,
  ShieldCheck,
  CalendarCheck,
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
      toast.success(`Confirmed booking for ${selectedSlot} on ${activeFullDate}`);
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
      <div className="bento-card flex flex-col justify-center items-center h-[55vh]">
        <Ripples size="54" speed="2" color="#042F2E" />
        <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-widest text-stone-500">
          Loading Specialist Profile...
        </p>
      </div>
    );

  if (!doctor) return null;

  const cleanName = (doctor.fullName || "Specialist").replace(/^dr\.?\s*/i, "");

  return (
    <main className="pb-14">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:border-teal-300 hover:text-teal-950 transition group"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            <span>Back to Directory</span>
          </button>
          <span className="pill-badge">
            <ShieldCheck size={12} /> Verified Medical Specialist
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT PROFILE BENTO */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bento-card p-7">
              <div className="flex flex-col items-center text-center">
                <img
                  src={getImageSrc(profile?.profileImage)}
                  alt={doctor.fullName}
                  className="w-32 h-32 rounded-3xl object-cover border-2 border-stone-200 bg-stone-50 shadow-sm mb-4"
                />
                <h1 className="font-display text-3xl font-semibold capitalize text-stone-950">
                  Dr. {cleanName}
                </h1>
                <span className="mt-2 rounded-full bg-teal-50 border border-teal-200/80 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-teal-900">
                  {profile?.specialization?.name || "Specialist"}
                </span>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200/70 px-3 py-1">
                  <Star size={12} className="text-amber-500 fill-amber-400" />
                  <span className="font-mono text-[10px] font-bold text-amber-800 uppercase">
                    4.9 Patient Rating
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4 pt-6 border-t border-stone-100">
                <InfoItem
                  icon={<GraduationCap size={16} />}
                  label="Credentials"
                  value={profile?.degree}
                />
                <InfoItem
                  icon={<Briefcase size={16} />}
                  label="Clinical Experience"
                  value={`${profile?.experience || 0}+ Years`}
                />
                <InfoItem
                  icon={<Mail size={16} />}
                  label="Direct Contact"
                  value={doctor.email}
                />
              </div>
            </div>

            <div className="bento-dark p-6 text-white space-y-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                Clinic Campus
              </span>
              <p className="text-sm font-medium text-stone-200 leading-relaxed">
                {profile?.hospitalAddress || "MEDIQ Main Clinical Campus"}
              </p>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 border border-white/15 text-emerald-300">
                <MapPin size={18} />
              </div>
            </div>
          </div>

          {/* RIGHT BOOKING ENGINE */}
          <div className="lg:col-span-8 space-y-5">
            <div className="bento-card p-6 sm:p-8">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-stone-400">
                Clinical Biography
              </span>
              <p className="mt-2 text-sm sm:text-base text-stone-700 leading-relaxed">
                {profile?.description ||
                  "Dedicated to providing evidence-based care, preventive screenings, and collaborative review of MediLens AI diagnostic reports."}
              </p>
            </div>

            <div className="bento-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0D5C57]">
                    Live Slot Availability
                  </span>
                  <h2 className="font-display text-3xl font-semibold text-stone-950 mt-0.5">
                    Select Date &amp;{" "}
                    <span className="italic text-[#0D5C57]">Time Slot</span>
                  </h2>
                </div>
                <div className="flex gap-2">
                  <NavBtn onClick={prevWeek} icon={<ChevronLeft size={16} />} />
                  <NavBtn onClick={nextWeek} icon={<ChevronRight size={16} />} />
                </div>
              </div>

              <div className="flex gap-2.5 overflow-x-auto pb-3">
                {weekDays.map((day, index) => (
                  <button
                    key={day.fullDate}
                    type="button"
                    onClick={() => {
                      setSelectedDayIndex(index);
                      setSelectedSlot(null);
                    }}
                    className={`shrink-0 flex flex-col items-center justify-center w-16 py-3.5 rounded-2xl border transition cursor-pointer ${
                      selectedDayIndex === index
                        ? "bg-[#042F2E] border-[#042F2E] text-white shadow-sm"
                        : "bg-stone-50/70 border-stone-200 text-stone-600 hover:border-teal-300 hover:bg-white"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold uppercase mb-1">
                      {day.dayName}
                    </span>
                    <span className="font-mono text-lg font-bold">{day.date}</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 border-t border-stone-100 pt-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-1.5">
                  <Clock size={13} className="text-[#0D5C57]" /> Open Consultation Slots
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {weekDays[selectedDayIndex].timeSlots.length > 0 ? (
                    weekDays[selectedDayIndex].timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-3 rounded-2xl font-mono text-xs font-bold border transition cursor-pointer ${
                          selectedSlot === slot
                            ? "bg-[#042F2E] border-[#042F2E] text-white shadow-sm"
                            : "bg-stone-50/80 border-stone-200 text-stone-700 hover:bg-white hover:border-teal-300"
                        }`}
                      >
                        {slot}
                      </button>
                    ))
                  ) : (
                    <div className="col-span-full py-8 bg-stone-50 rounded-2xl text-center border border-dashed border-stone-200 text-xs text-stone-500">
                      All slots booked for this date. Try another day above.
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50/80 p-4 sm:p-5">
                <div>
                  <p className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                    Consultation Fee
                  </p>
                  <p className="font-mono text-2xl font-bold text-stone-950">
                    ₹{profile?.consultationFee || 500}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleBook}
                  disabled={!selectedSlot || bookingLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] px-7 py-3 text-xs font-semibold text-white transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                >
                  <CalendarCheck size={15} />
                  <span>
                    {bookingLoading
                      ? "Booking..."
                      : selectedSlot
                        ? `Confirm (${selectedSlot})`
                        : "Select a Slot"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-3.5">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 border border-teal-200/70 text-[#0D5C57]">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="font-mono text-[9px] font-bold text-stone-400 uppercase tracking-wider">
        {label}
      </p>
      <p className="text-xs font-semibold text-stone-800 truncate">
        {value || "Verified Specialist"}
      </p>
    </div>
  </div>
);

const NavBtn = ({ onClick, icon }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:border-teal-300 hover:bg-stone-50 cursor-pointer"
  >
    {icon}
  </button>
);

export default DoctorDetail;
