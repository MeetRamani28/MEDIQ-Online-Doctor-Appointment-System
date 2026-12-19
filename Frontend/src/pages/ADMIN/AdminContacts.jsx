/* eslint-disable no-unused-vars */
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllContacts } from "../../features/contact/contactThunks";
import { clearContactState } from "../../features/contact/contactSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Ripples } from "ldrs/react";
import "ldrs/react/Ripples.css";
import { Mail, Calendar, MessageSquare, Copy, MailCheck } from "lucide-react";

const AdminContacts = () => {
  const dispatch = useDispatch();
  const {
    contacts = [],
    loading,
    error,
  } = useSelector((state) => state.contact);

  useEffect(() => {
    dispatch(getAllContacts());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearContactState());
    }
  }, [error, dispatch]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Email copied to clipboard!");
  };

  const getInitials = (name) => {
    if (!name) return "CM";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="space-y-6">
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

      <header className="bento-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="pill-badge">
            <Mail size={12} /> Patient Inquiries
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 mt-2.5 tracking-tight">
            Contact{" "}
            <span className="italic text-[#0D5C57]">Communications</span>
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Review incoming questions and feedback submitted through the clinic portal.
          </p>
        </div>
        {!loading && (
          <span className="self-start sm:self-auto rounded-full bg-[#042F2E] text-white px-4 py-1.5 font-mono text-xs font-semibold">
            {contacts.length} Messages
          </span>
        )}
      </header>

      {loading ? (
        <div className="bento-card flex flex-col justify-center items-center h-[42vh]">
          <Ripples size={52} speed={2} color="#042F2E" />
          <p className="mt-5 text-stone-500 font-mono text-[11px] font-semibold tracking-widest uppercase animate-pulse">
            Loading message inbox...
          </p>
        </div>
      ) : contacts.length === 0 ? (
        <div className="bento-card text-center py-20">
          <div className="bg-stone-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-stone-200 text-stone-400">
            <Mail size={24} />
          </div>
          <h3 className="text-stone-900 font-bold text-sm">Inbox Queue Clear</h3>
          <p className="text-stone-500 text-xs max-w-xs mx-auto mt-1">
            No pending patient contact inquiries in the database.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {contacts.map((contact) => {
            const senderName =
              contact.name || contact.fullName || "Anonymous Sender";
            return (
              <div
                key={contact._id}
                className="bento-card p-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-[#042F2E] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        {getInitials(senderName)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-stone-950 capitalize truncate">
                          {senderName}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <p className="text-xs text-stone-500 truncate">
                            {contact.email}
                          </p>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(contact.email)}
                            className="text-stone-400 hover:text-stone-700 p-0.5 cursor-pointer"
                            title="Copy Email"
                          >
                            <Copy size={11} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium text-stone-500 shrink-0 bg-stone-50 px-2.5 py-1 rounded-full border border-stone-200/70">
                      <Calendar size={11} />
                      <span>
                        {new Date(contact.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start bg-stone-50/80 border border-stone-100 rounded-2xl p-4">
                    <MessageSquare size={15} className="text-[#0D5C57] shrink-0 mt-0.5" />
                    <p className="text-xs text-stone-700 leading-relaxed break-words whitespace-pre-wrap">
                      {contact.message}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end mt-4 pt-3 border-t border-stone-100">
                  <a
                    href={`mailto:${contact.email}?subject=RE: Contact Message - MEDIQ`}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#042F2E] hover:bg-[#0D5C57] text-white text-xs font-semibold rounded-full transition"
                  >
                    <MailCheck size={12} /> Reply via Email
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminContacts;
