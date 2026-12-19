import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSpecializations,
  fetchDoctorsBySpecialization,
} from "../../features/specialization/specializationThunks";
import Specialization from "./Specialization";

const Category = () => {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.specialization);
  const [active, setActive] = useState("All");

  useEffect(() => {
    dispatch(fetchSpecializations());
    dispatch(fetchDoctorsBySpecialization("All"));
  }, [dispatch]);

  const handleSelect = (name) => {
    setActive(name);
    dispatch(fetchDoctorsBySpecialization(name));
  };

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
          Filter by Clinical Department
        </span>
        <div className="h-px flex-grow bg-stone-200/70 ml-4 hidden sm:block" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Specialization
          name="All"
          isActive={active === "All"}
          onClick={handleSelect}
        />
        {list
          .filter((s) => s.isActive)
          .map((spec) => (
            <Specialization
              key={spec._id}
              name={spec.name}
              isActive={active === spec.name}
              onClick={handleSelect}
            />
          ))}
      </div>
    </div>
  );
};

export default Category;
