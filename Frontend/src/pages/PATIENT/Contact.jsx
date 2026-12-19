import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { submitContact } from "../../features/contact/contactThunks";
import { toast } from "react-toastify";
import { clearContactState } from "../../features/contact/contactSlice";
import {
  MailPlus,
  Headset,
  MapPinned,
  SendHorizontal,
  Timer,
  Sparkles,
} from "lucide-react";

const Contact = () => {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.contact);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    dispatch(submitContact(data));
  };

  useEffect(() => {
    if (success) {
      toast.success("Message received! Our clinic coordination team will reply soon.");
      reset();
      dispatch(clearContactState());
    }
    if (error) {
      toast.error(error);
      dispatch(clearContactState());
    }
  }, [success, error, dispatch, reset]);

  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="bento-card p-8 sm:p-12">
          <span className="pill-badge">
            <Sparkles size={12} /> Direct Clinic Support
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-stone-950 tracking-tight leading-none mt-4">
            Connect with{" "}
            <span className="italic text-[#0D5C57]">Care Desk</span>
          </h1>
          <p className="text-stone-600 text-sm sm:text-base mt-3 max-w-xl">
            Questions about specialist availability, clinic scheduling, or linking MediLens AI reports? Reach our team directly.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <ContactNode
              icon={<MailPlus size={19} />}
              label="Clinic Coordination"
              value="concierge@mediq.care"
            />
            <ContactNode
              icon={<Headset size={19} />}
              label="Appointment Desk"
              value="+91 79 4000 1234"
            />
            <ContactNode
              icon={<MapPinned size={19} />}
              label="Primary Medical Campus"
              value="Satellite, Ahmedabad, Gujarat"
            />

            <div className="bento-card bg-[#042F2E] text-white p-6 flex items-center gap-4 border-teal-900">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-emerald-300 shrink-0">
                <Timer size={22} />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
                  Response SLA
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Fast scheduling coordination • ~45m average response
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bento-card p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold text-stone-950 mb-1">
              Send a Direct Inquiry
            </h2>
            <p className="text-xs text-stone-500 mb-6">
              Submissions appear immediately in the MEDIQ Admin Communications feed.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-[10px] font-bold uppercase text-stone-500">
                    Full Name
                  </label>
                  <input
                    {...register("name", { required: true })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] px-4 py-3 text-sm font-medium text-stone-800 outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-mono text-[10px] font-bold uppercase text-stone-500">
                    Email Address
                  </label>
                  <input
                    {...register("email", { required: true })}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] px-4 py-3 text-sm font-medium text-stone-800 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[10px] font-bold uppercase text-stone-500">
                  Message
                </label>
                <textarea
                  {...register("message", { required: true })}
                  placeholder="How can our clinical specialists assist you?"
                  rows="4"
                  className="w-full rounded-2xl border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] px-4 py-3 text-sm font-medium text-stone-800 outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white px-7 py-3 text-xs font-semibold transition cursor-pointer disabled:opacity-50 shadow-sm"
              >
                <span>{loading ? "Sending..." : "Send Message"}</span>
                {!loading && <SendHorizontal size={14} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactNode = ({ icon, label, value }) => (
  <div className="bento-card p-5 flex items-center gap-4">
    <div className="w-11 h-11 shrink-0 rounded-2xl bg-[#042F2E]/5 border border-stone-200/80 text-[#0D5C57] flex items-center justify-center">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="font-mono text-[10px] font-bold text-stone-400 uppercase tracking-wider">
        {label}
      </p>
      <p className="text-sm font-bold text-stone-950 truncate mt-0.5">{value}</p>
    </div>
  </div>
);

export default Contact;
