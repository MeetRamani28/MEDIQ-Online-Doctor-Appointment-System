import { Link } from "react-router-dom";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full border-t border-stone-200/80 bg-white/70 backdrop-blur-sm px-6 md:px-12 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h2 className="text-xl font-bold text-stone-950 mb-2">
            MEDI<span className="text-teal-800">Q</span>
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed max-w-xs mx-auto md:mx-0">
            Specialist discovery, slot scheduling, and digital health record management — built for
            seamless integration with MediLens AI.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-sm text-stone-900 mb-3">Quick Links</h3>
          <ul className="space-y-1.5 text-xs text-stone-600">
            <li>
              <Link to="/patient/home" className="hover:text-teal-800">
                Overview
              </Link>
            </li>
            <li>
              <Link to="/patient/services" className="hover:text-teal-800">
                Specialists Directory
              </Link>
            </li>
            <li>
              <Link to="/patient/appointments" className="hover:text-teal-800">
                My Appointments
              </Link>
            </li>
            <li>
              <Link to="/patient/contact" className="hover:text-teal-800">
                Support
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-sm text-stone-900 mb-3">Connect</h3>
          <div className="flex justify-center md:justify-start gap-4 text-xl text-stone-600">
            <CiFacebook className="cursor-pointer hover:text-teal-800" />
            <FaInstagram className="cursor-pointer hover:text-teal-800" />
            <FaTwitter className="cursor-pointer hover:text-teal-800" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-stone-200/80 mt-6 pt-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()}{" "}
        <span className="text-teal-900 font-semibold">MEDIQ</span> Clinical Network. All Rights
        Reserved.
      </div>
    </footer>
  );
};

export default Footer;
