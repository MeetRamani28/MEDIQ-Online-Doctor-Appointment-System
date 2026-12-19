const Specialization = ({ name, isActive, onClick }) => {
  return (
    <button
      type="button"
      onClick={() => onClick(name)}
      className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
        isActive
          ? "bg-teal-950 text-white shadow-xs"
          : "border border-stone-200 bg-white text-stone-700 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-900"
      }`}
    >
      {name}
    </button>
  );
};

export default Specialization;
