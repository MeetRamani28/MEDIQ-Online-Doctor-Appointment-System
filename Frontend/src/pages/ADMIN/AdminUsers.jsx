/* eslint-disable no-unused-vars */
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllUsers,
  deleteUserByAdmin,
  addUserByAdmin,
  updateUserByAdmin,
} from "../../features/admin/adminThunks";
import { clearAdminError } from "../../features/admin/adminSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  User,
  Mail,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Search,
  Users,
} from "lucide-react";

const ITEMS_PER_PAGE = 9;

const AdminUsers = () => {
  const dispatch = useDispatch();
  const { users = [], loading, error } = useSelector((state) => state.admin);

  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearAdminError());
    }
  }, [error, dispatch]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        (u.fullName || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q),
    );
  }, [users, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / ITEMS_PER_PAGE));
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  const handleDelete = (id) => {
    dispatch(deleteUserByAdmin(id))
      .unwrap()
      .then(() => toast.success("User account removed"))
      .catch((err) => toast.error(err));
  };

  return (
    <div className="space-y-6">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

      <header className="bento-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="pill-badge">
            <Users size={12} /> Registered Patients ({users.length})
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Patient &amp; Account{" "}
            <span className="italic text-[#0D5C57]">Directory</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            View portal users and MediLens AI synced patient identities.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditUser(null);
            setShowModal(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#042F2E] hover:bg-[#0D5C57] text-white font-semibold text-xs rounded-full shadow-sm transition cursor-pointer shrink-0"
        >
          <Plus size={15} strokeWidth={2.5} /> Register New User
        </button>
      </header>

      <div className="bento-card p-4">
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Filter patients by full name or email..."
            className="w-full rounded-full border border-stone-200 bg-stone-50/70 focus:bg-white focus:border-[#0D5C57] pl-9 pr-4 py-2 text-xs font-medium text-stone-800 outline-none transition"
          />
        </div>
      </div>

      {loading ? (
        <div className="bento-card flex flex-col justify-center items-center h-[42vh]">
          <Ripples size={52} speed={2} color="#042F2E" />
          <p className="mt-5 text-stone-500 font-mono text-[11px] font-semibold tracking-widest uppercase animate-pulse">
            Loading accounts registry...
          </p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="bento-card text-center py-20">
          <div className="bg-stone-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-stone-200 text-stone-400">
            <User size={24} />
          </div>
          <h3 className="text-stone-900 font-bold text-sm">No Patient Accounts Yet</h3>
          <p className="text-stone-500 text-xs max-w-xs mx-auto mt-1">
            When patients register or book appointments via MediLens AI, their accounts appear here.
          </p>
        </div>
      ) : (
        <UsersGrid
          users={paginatedUsers}
          handleDelete={handleDelete}
          setEditUser={setEditUser}
          setShowModal={setShowModal}
        />
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      )}

      {showModal && (
        <UserModal user={editUser} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default AdminUsers;

const UsersGrid = ({ users, handleDelete, setEditUser, setShowModal }) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const getInitials = (name) => {
    if (!name) return "PT";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {users.map((user) => {
        const isConfirming = confirmDeleteId === user._id;
        return (
          <div
            key={user._id}
            className={`bento-card p-5 flex flex-col justify-between ${
              isConfirming ? "border-rose-300 bg-rose-50/40" : ""
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#042F2E] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0 uppercase">
                  {getInitials(user.fullName)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-stone-950 capitalize truncate">
                    {user.fullName || "Registered User"}
                  </h3>
                  <span className="font-mono text-[10px] text-stone-400">
                    REF #{user._id?.slice(-8).toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-stone-50/80 border border-stone-100 p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center gap-2 text-stone-700 truncate">
                  <Mail size={13} className="text-[#0D5C57] shrink-0" />
                  <span className="truncate font-medium">{user.email}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-200/70">
                  <div>
                    <span className="font-mono text-[9px] uppercase font-bold text-stone-400 block">
                      Gender
                    </span>
                    <span className="font-semibold text-stone-800 capitalize">
                      {user.gender?.toLowerCase() || "—"}
                    </span>
                  </div>
                  <div className="border-l border-stone-200/70 pl-3">
                    <span className="font-mono text-[9px] uppercase font-bold text-stone-400 block">
                      Age
                    </span>
                    <span className="font-semibold text-stone-800">
                      {user.age ? `${user.age} yrs` : "—"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {isConfirming ? (
              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-rose-200">
                <span className="text-xs font-semibold text-rose-800 inline-flex items-center gap-1">
                  <AlertCircle size={13} /> Confirm delete?
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-3 py-1 text-[11px] font-bold rounded-full bg-white border border-stone-200 text-stone-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleDelete(user._id);
                      setConfirmDeleteId(null);
                    }}
                    className="px-3 py-1 text-[11px] font-bold rounded-full bg-rose-600 text-white cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-end gap-1.5 mt-4 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => {
                    setEditUser(user);
                    setShowModal(true);
                  }}
                  className="p-2 rounded-full border border-stone-200 bg-stone-50 hover:bg-[#042F2E] hover:text-white text-stone-600 transition cursor-pointer"
                  title="Edit User"
                >
                  <Pencil size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(user._id)}
                  className="p-2 rounded-full border border-stone-200 bg-stone-50 hover:bg-rose-600 hover:text-white text-stone-600 transition cursor-pointer"
                  title="Delete User"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const Pagination = ({ currentPage, totalPages, setCurrentPage }) => (
  <div className="bento-card flex items-center justify-between px-5 py-3">
    <span className="font-mono text-xs text-stone-500">
      Page <strong className="text-stone-950">{currentPage}</strong> of{" "}
      <strong className="text-stone-950">{totalPages}</strong>
    </span>
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        disabled={currentPage === 1}
        className="p-1.5 rounded-full border border-stone-200 text-stone-600 disabled:opacity-40 bg-white cursor-pointer"
      >
        <ChevronLeft size={15} />
      </button>
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        return (
          <button
            key={page}
            type="button"
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 text-xs font-bold rounded-full border cursor-pointer ${
              page === currentPage
                ? "bg-[#042F2E] text-white border-[#042F2E]"
                : "bg-white text-stone-600 border-stone-200"
            }`}
          >
            {page}
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
        disabled={currentPage === totalPages}
        className="p-1.5 rounded-full border border-stone-200 text-stone-600 disabled:opacity-40 bg-white cursor-pointer"
      >
        <ChevronRight size={15} />
      </button>
    </div>
  </div>
);

const UserModal = ({ user, onClose }) => {
  const dispatch = useDispatch();
  const isEdit = Boolean(user);

  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    password: "",
    gender: user?.gender || "",
    age: user?.age || "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email)
      return toast.error("Full name and email are required");

    if (isEdit) {
      dispatch(updateUserByAdmin({ userId: user._id, data: form }))
        .unwrap()
        .then(() => {
          toast.success("User updated successfully");
          onClose();
        })
        .catch((err) => toast.error(err));
    } else {
      if (!form.password) return toast.error("Password is required");
      dispatch(addUserByAdmin(form))
        .unwrap()
        .then(() => {
          toast.success("User created successfully");
          onClose();
        })
        .catch((err) => toast.error(err));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bento-card w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-5 pb-3 border-b border-stone-100">
          <h2 className="font-display text-2xl font-semibold text-stone-950">
            {isEdit ? "Edit User Profile" : "Register Patient"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full border border-stone-200 hover:bg-stone-100 text-stone-600 cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
              Full Name
            </label>
            <input
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
              className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
              required
            />
          </div>

          {!isEdit && (
            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                Gender
              </label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3 py-2.5 outline-none bg-white font-medium"
              >
                <option value="">Select</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-stone-500 uppercase">
                Age
              </label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                className="w-full border border-stone-200 focus:border-[#0D5C57] rounded-xl px-3.5 py-2.5 outline-none font-medium"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-semibold rounded-full border border-stone-200 text-stone-600 hover:bg-stone-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 font-semibold rounded-full bg-[#042F2E] hover:bg-[#0D5C57] text-white cursor-pointer"
            >
              {isEdit ? "Save Changes" : "Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
