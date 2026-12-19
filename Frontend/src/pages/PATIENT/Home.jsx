import { useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import bg from "../../../public/images/home.jpeg";

const BENTO_FEATURES = [
  {
    code: "STEP 01",
    title: "AI Report Triage Ready",
    desc: "Bring your MediLens AI audit link straight into your consultation so your doctor sees biomarkers immediately.",
  },
  {
    code: "STEP 02",
    title: "Verified Specialists",
    desc: "Browse Cardiology, Endocrinology, Pulmonology, Neurology, Nephrology, Hematology & more.",
  },
  {
    code: "STEP 03",
    title: "Instant Slot Booking",
    desc: "Pick real-time appointment slots with conflict protection and instant digital confirmation.",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Asymmetrical Spatial Bento Hero */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="clinical-card flex flex-col justify-between rounded-[2rem] p-7 sm:p-10 lg:col-span-7">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-900">
              <Activity size={13} className="text-teal-700" />
              Next-Gen Clinical Scheduling
            </span>

            <h1 className="text-3xl font-bold tracking-[-0.03em] text-stone-950 sm:text-5xl sm:leading-[1.08]">
              Specialist Care,{" "}
              <span className="editorial-serif font-normal italic text-teal-900">
                Scheduled in Seconds.
              </span>
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
              Skip waiting rooms and long queues. Discover verified medical specialists across 10+
              clinical departments, select real-time slots, and manage your digital consultation
              records effortlessly.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate("/patient/services")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-teal-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-900"
              >
                <span>Browse Specialists</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => navigate("/patient/appointments")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-50"
              >
                <CalendarCheck2 size={16} className="text-teal-800" />
                <span>My Appointments</span>
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-stone-100 pt-6">
            <div>
              <p className="font-mono text-2xl font-bold text-stone-950">20+</p>
              <p className="text-xs text-stone-500">Verified Specialists</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-teal-800">10</p>
              <p className="text-xs text-stone-500">Clinical Departments</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-emerald-700">99.9%</p>
              <p className="text-xs text-stone-500">Booking Uptime</p>
            </div>
          </div>
        </div>

        {/* Right Spatial Card */}
        <div className="clinical-card flex flex-col justify-between rounded-[2rem] bg-gradient-to-br from-teal-950 via-[#0d4d48] to-stone-950 p-5 text-white lg:col-span-5">
          <div className="relative h-72 overflow-hidden rounded-2xl border border-white/15 sm:h-80">
            <img
              src={bg}
              alt="Doctor Consultation"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/20 bg-stone-950/75 p-3.5 backdrop-blur-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
                <HeartPulse size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-white">MediLens AI Sync Ready</p>
                <p className="text-[11px] text-teal-200">
                  Connected lab triage &amp; direct appointment network
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] p-3">
              <ShieldCheck size={16} className="shrink-0 text-emerald-300" />
              <span className="text-xs font-medium text-stone-200">OCR License Verified</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] p-3">
              <Stethoscope size={16} className="shrink-0 text-teal-300" />
              <span className="text-xs font-medium text-stone-200">Digital Prescriptions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bento 3-Column Feature Cards */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {BENTO_FEATURES.map((item) => (
          <article key={item.code} className="clinical-card rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold tracking-widest text-teal-800">
                {item.code}
              </span>
              <CheckCircle2 size={16} className="text-emerald-600" />
            </div>
            <h2 className="mt-3 text-lg font-bold text-stone-950">{item.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{item.desc}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Home;
