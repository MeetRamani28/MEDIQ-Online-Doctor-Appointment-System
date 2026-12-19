/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSpecializations,
  createSpecialization,
  updateSpecialization,
  toggleSpecializationStatus,
} from "../../features/specialization/specializationThunks";
import ToggleSwitch from "../../components/atoms/ToggleSwitch";
import {
  clearSpecializationError,
  clearSpecializationSuccess,
} from "../../features/specialization/specializationSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import { Plus, Pencil, X, Layers, Activity } from "lucide-react";

const AdminSpecialization = () => {
  const dispatch = useDispatch();
  const {
    list = [],
    loading,
    error,
    successMessage,
  } = useSelector((state) => state.specialization);

  const [openModal, setOpenModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    dispatch(fetchSpecializations());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearSpecializationError());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(clearSpecializationSuccess());
      closeModal();
    }
  }, [error, successMessage, dispatch]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: "", description: "" });
    setOpenModal(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({ name: item.name, description: item.description || "" });
    setOpenModal(true);
  };

  const closeModal = () => {
    setOpenModal(false);
    setEditingId(null);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.warning("Specialization name is required");
      return;
    }
    editingId
      ? dispatch(updateSpecialization({ id: editingId, data: form }))
      : dispatch(createSpecialization(form));
  };

  return (
    <div className="space-y-6">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

      <header className="bento-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="pill-badge">
            <Layers size={12} /> Clinical Departments ({list.length})
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Specialization{" "}
            <span className="italic text-[#0D5C57]">Registry</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Configure clinical specialties and toggle department booking availability.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#042F2E] hover:bg-[#0D5C57] text-white font-semibold text-xs rounded-full shadow-sm transition cursor-pointer shrink-0"
        >
          <Plus size={15} strokeWidth={2.5} /> Add Department
        </button>
      </header>

      {loading && (
        <div className="bento-card flex flex-col justify-center items-center h-[40vh]">
          <Ripples size={52} speed={2} color="#042F2E" />
          <p className="mt-5 text-stone-500 font-mono text-[11px] font-semibold tracking-widest uppercase animate-pulse">
            Loading clinical departments...
          </p>
        </div>
      )}

      {!loading && (
        <>
          {list.length === 0 ? (
            <div className="bento-card text-center py-20">
              <div className="bg-stone-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-stone-200 text-stone-400">
                <Layers size={24} />
              </div>
              <h3 className="text-stone-900 font-bold text-sm">No Departments Configured</h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {list.map((item) => (
                <div
                  key={item._id}
                  className="bento-card p-5 flex flex-col justify-between group"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-2xl bg-[#042F2E]/5 border border-stone-200/80 text-[#0D5C57] flex items-center justify-center shrink-0">
                          <Activity size={16} strokeWidth={2.2} />
                        </div>
                        <h3 className="text-sm font-bold text-stone-950 truncate">
                          {item.name}
                        </h3>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase border shrink-0 ${
                          item.isActive
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : "bg-stone-100 text-stone-500 border-stone-200"
                        }`}
                      >
                        {item.isActive ? "Active" : "Paused"}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-stone-50/80 border border-stone-100 p-3.5 min-h-[74px]">
                      <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                        {item.description ||
                          "Configured clinical department available for specialist routing."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-stone-100">
                    <div className="flex items-center gap-2">
                      <ToggleSwitch
                        checked={item.isActive}
                        onChange={() => dispatch(toggleSpecializationStatus(item._id))}
                      />
                      <span className="font-mono text-[10px] uppercase font-bold text-stone-400">
                        Public Routing
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="p-2 rounded-full border border-stone-200 bg-stone-50 hover:bg-[#042F2E] hover:text-white text-stone-600 transition cursor-pointer"
                      title="Edit Department"
                    >
                      <Pencil size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {openModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bento-card w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-stone-100">
              <h2 className="font-display text-2xl font-semibold text-stone-950">
                {editingId ? "Edit Department" : "New Department"}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="p-2 rounded-full border border-stone-200 hover:bg-stone-100 text-stone-600 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={submitHandler} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                  Department Name
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  type="text"
                  className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
                  placeholder="e.g. Cardiology, Neurology"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                  Clinical Scope Description
                </label>
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium resize-none"
                  placeholder="Describe biomarkers or imaging conditions covered..."
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 font-semibold rounded-full border border-stone-200 text-stone-600 hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-semibold rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Create Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSpecialization;
