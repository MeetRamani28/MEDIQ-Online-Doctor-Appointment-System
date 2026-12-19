import { Outlet } from "react-router-dom";
import Navbar from "../components/molecules/Navbar";
import Footer from "../components/molecules/Footer";

const PatientLayout = () => {
  return (
    <div className="clinical-canvas min-h-screen flex flex-col text-stone-900">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-16">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default PatientLayout;
