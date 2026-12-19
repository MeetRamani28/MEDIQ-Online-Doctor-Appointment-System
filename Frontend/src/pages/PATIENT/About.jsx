import React, { useState } from "react";
import {
  ShieldCheck,
  ArrowRight,
  Clock,
  Target,
  Award,
  Globe,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero Bento Header */}
        <header className="bento-card p-8 sm:p-12">
          <span className="pill-badge">
            <Sparkles size={12} /> Foundation &amp; Clinical Vision
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-stone-950 tracking-tight leading-[1.04] mt-4">
            Engineering the future of{" "}
            <span className="italic text-[#0D5C57]">patient care.</span>
          </h1>
          <p className="text-stone-600 text-base sm:text-lg max-w-2xl mt-4 leading-relaxed">
            MEDIQ connects verified medical specialists with real-time digital health records and seamless AI triage referrals from MediLens AI.
          </p>
        </header>

        {/* Core Two-Column Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bento-card p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <SimpleFeatureItem
                icon={<ShieldCheck className="text-[#0D5C57]" size={20} />}
                title="Verified Practitioner Network"
                desc="Every clinician passes license validation and specialty credential verification before accepting live bookings."
              />
              <SimpleFeatureItem
                icon={<Clock className="text-[#0D5C57]" size={20} />}
                title="Conflict-Free Real-Time Slots"
                desc="Slot availability updates immediately upon booking across both MEDIQ and MediLens AI."
              />
              <SimpleFeatureItem
                icon={<Globe className="text-[#0D5C57]" size={20} />}
                title="Unified Diagnostic Context"
                desc="Patients can attach read-only MediLens AI lab briefs straight to their doctor visit for faster clinical review."
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setShowMore(!showMore)}
                className="inline-flex items-center gap-2 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white px-6 py-3 text-xs font-semibold transition cursor-pointer"
              >
                {showMore ? "Hide Clinical Mission" : "Read Clinical Mission"}
                <ChevronRight
                  size={15}
                  className={`transition-transform ${showMore ? "rotate-90" : ""}`}
                />
              </button>
              <Link
                to="/specialization/All"
                className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 hover:bg-white text-stone-800 px-6 py-3 text-xs font-semibold transition"
              >
                Browse 15 Departments <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bento-card p-4 flex flex-col justify-between">
            <div className="overflow-hidden rounded-3xl border border-stone-200/80 h-full min-h-[280px] relative">
              <img
                src="/images/about.jpg"
                alt="MEDIQ Clinical Care"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#042F2E]/90 backdrop-blur-md text-white p-4 border border-white/10">
                <p className="font-display text-3xl font-semibold text-emerald-300 leading-none">
                  15 Specialties • 45+ Doctors
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-stone-300 mt-1.5">
                  Synchronized with MediLens AI Triage
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Mission Bento */}
        {showMore && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bento-card p-8 space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0D5C57]">
                <Target size={22} />
              </div>
              <h3 className="font-display text-3xl font-semibold text-stone-950">
                Our Clinical Mission
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                To eliminate diagnostic uncertainty by pairing plain-language lab &amp; imaging intelligence with immediate access to the right specialist.
              </p>
            </div>

            <div className="bento-card p-8 bg-[#042F2E] text-white space-y-4 border-teal-900">
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-emerald-300">
                <Award size={22} />
              </div>
              <h3 className="font-display text-3xl font-semibold text-white">
                Practitioner Credentialing
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                All listed specialists maintain verified medical council registrations, structured consultation limits, and electronic clinical record continuity.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const SimpleFeatureItem = ({ icon, title, desc }) => (
  <div className="flex items-start gap-4">
    <div className="w-11 h-11 shrink-0 rounded-2xl bg-[#042F2E]/5 border border-stone-200/80 flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h4 className="text-sm font-bold text-stone-950">{title}</h4>
      <p className="text-xs text-stone-600 leading-relaxed mt-1">{desc}</p>
    </div>
  </div>
);

export default About;
