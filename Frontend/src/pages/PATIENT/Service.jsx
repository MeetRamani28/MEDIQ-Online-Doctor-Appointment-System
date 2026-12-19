import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSpecializations,
  fetchDoctorsBySpecialization,
} from "../../features/specialization/specializationThunks";
import Category from "../../components/atoms/Category";
import Doctors from "../../components/atoms/Doctors";
import { Ripples } from "ldrs/react";

const Service = () => {
  const dispatch = useDispatch();
  const [selectedSpec, setSelectedSpec] = useState("All");
  const { loading } = useSelector((state) => state.specialization);

  useEffect(() => {
    dispatch(fetchSpecializations());
    dispatch(fetchDoctorsBySpecialization("All"));
  }, [dispatch]);

  return (
    <section className="space-y-6 pb-12">
      <div className="clinical-card rounded-[2rem] p-6 sm:p-8">
        <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-teal-900">
          Verified Specialist Network
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          Find the Right{" "}
          <span className="editorial-serif font-normal italic text-teal-900">
            Medical Specialist
          </span>
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-stone-600">
          Filter across clinical departments and pick a real-time consultation slot.
        </p>

        <div className="mt-6">
          <Category active={selectedSpec} setActive={setSelectedSpec} />
        </div>
      </div>

      {loading ? (
        <div className="clinical-card flex h-72 flex-col items-center justify-center rounded-3xl">
          <Ripples size="56" speed="2" color="#0D5C57" />
          <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-400">
            Synchronizing Specialists...
          </p>
        </div>
      ) : (
        <Doctors specialization={selectedSpec} />
      )}
    </section>
  );
};

export default Service;
