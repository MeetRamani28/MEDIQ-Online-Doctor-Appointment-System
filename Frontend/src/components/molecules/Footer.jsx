import { Link } from "react-router-dom";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram, FaTwitter } from "react-icons/fa";
import { Activity, ShieldCheck } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full px-4 sm:px-6 pb-6 mt-8">
      <div className="bento-dark max-w-7xl mx-auto p-7 sm:p-10 text-white">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-emerald-300 border border-white/15">
                <Activity size={17} />
              </span>
              <h2 className="text-xl font-bold tracking-tight text-white">
                MEDI<span className="text-emerald-300">Q</span>
              </h2>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed max-w-sm">
              15 clinical departments, 45+ verified specialists, real-time slot scheduling, and
              seamless report-to-doctor referrals synced with MediLens AI.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-200">
              <ShieldCheck size={12} /> Verified Medical Network
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300 mb-3">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-xs text-stone-300">
              <li>
                <Link to="/patient/home" className="hover:text-white transition">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/patient/services" className="hover:text-white transition">
                  Specialists
                </Link>
              </li>
              <li>
                <Link to="/patient/appointments" className="hover:text-white transition">
                  My Appointments
                </Link>
              </li>
              <li>
                <Link to="/patient/blogs" className="hover:text-white transition">
                  Health Insights
                </Link>
              </li>
              <li>
                <Link to="/patient/about" className="hover:text-white transition">
                  About MEDIQ
                </Link>
              </li>
              <li>
                <Link to="/patient/contact" className="hover:text-white transition">
                  Support Desk
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 md:text-right">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300 mb-3">
              Channels
            </h3>
            <div className="flex md:justify-end gap-3 text-lg text-stone-300">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-white/15 cursor-pointer transition">
                <CiFacebook />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-white/15 cursor-pointer transition">
                <FaInstagram />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-white/15 cursor-pointer transition">
                <FaTwitter />
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-7 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-400">
          <p>© {new Date().getFullYear()} MEDIQ Clinical Care Network. All rights reserved.</p>
          <p className="font-mono text-emerald-200/80">Integrated with MediLens AI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
