import React, { useState, forwardRef } from "react";
import { IoClose, IoCalendarOutline } from "react-icons/io5";
import DatePicker from "react-datepicker";
import api from "../Api Common Files/commonapi";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-datepicker/dist/react-datepicker.css";

/* ======================
   CUSTOM DATE INPUT (SAME AS HOLIDAY)
====================== */
const DateInput = forwardRef(({ value, onClick, error }, ref) => (
  <div
    ref={ref}
    onClick={onClick}
    className={`
      relative w-full h-11 px-4 flex items-center gap-2
      border rounded-lg bg-white cursor-pointer transition
      ${error ? "border-red-500" : "border-gray-300 hover:border-pink-400"}
      focus-within:ring-1 focus-within:ring-pink-400
    `}
  >
    <IoCalendarOutline className="text-gray-400 text-lg" />

    <span
      className={`text-sm ${
        value ? "text-gray-800 font-medium" : "text-gray-400"
      }`}
    >
      {value || "dd / mm / yyyy"}
    </span>

    <span className="ml-auto text-gray-300 text-xs">▼</span>
  </div>
));

/* ======================
   MAIN COMPONENT
====================== */
export default function LeaveForm({ onSuccess }) {
  const [openForm, setOpenForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fromDate: null,
    toDate: null,
    reason: "",
  });

  const [errors, setErrors] = useState({});
  const today = new Date();

  const formatDate = (date) =>
    date ? date.toISOString().split("T")[0] : null;

  /* ======================
     VALIDATION
  ====================== */
  const validate = () => {
    const err = {};
    if (!form.fromDate) err.fromDate = "Start date is required";
    if (!form.toDate) err.toDate = "End date is required";
    if (!form.reason.trim()) err.reason = "Reason is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  /* ======================
     SUBMIT
  ====================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    const payload = {
      startDate: formatDate(form.fromDate),
      endDate: formatDate(form.toDate),
      reason: form.reason,
    };

    try {
      await api.post("/leave/create", payload);
      toast.success("Leave request submitted successfully ✅");

      setForm({ fromDate: null, toDate: null, reason: "" });
      setOpenForm(false);
      onSuccess?.();
    } catch (err) {
      console.error("Leave submit failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <ToastContainer position="top-right" autoClose={3000} />

      {!openForm && (
        <button
          onClick={() => setOpenForm(true)}
          className="px-5 py-2 text-white font-semibold rounded-lg
            bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"
        >
          + Add Leave
        </button>
      )}

      {openForm && (
        <div
          className="fixed inset-0 z-[9998]"
          onClick={() => setOpenForm(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full
        w-full sm:w-3/4 md:w-[420px] lg:w-[480px]
        bg-white shadow-2xl z-[9999]
        transform transition-transform duration-300
        ${openForm ? "translate-x-0" : "translate-x-full"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-full flex flex-col">

          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-800">
              Add Leave Request
            </h2>
            <button
              onClick={() => setOpenForm(false)}
              className="text-gray-500 hover:text-black text-2xl"
            >
              <IoClose />
            </button>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto px-6 py-6 space-y-5 text-sm"
          >
            {/* DATES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  Start Date
                </label>

                <DatePicker
  selected={form.fromDate}
  onChange={(date) => {
    setForm((p) => ({ ...p, fromDate: date }));
    setErrors((p) => ({ ...p, fromDate: "" }));
  }}
  minDate={today}
  dateFormat="dd/MM/yyyy"
  showPopperArrow={false}
  popperPlacement="bottom-start"
  wrapperClassName="w-full"
  calendarClassName="premium-datepicker"
  dayClassName={(date) =>
    date.getDay() === 0 ? "sunday" : undefined
  }
  customInput={<DateInput error={errors.fromDate} />}
/>


                {errors.fromDate && (
                  <p className="text-xs text-red-500">{errors.fromDate}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600">
                  End Date
                </label>

               <DatePicker
  selected={form.toDate}
  onChange={(date) => {
    setForm((p) => ({ ...p, toDate: date }));
    setErrors((p) => ({ ...p, toDate: "" }));
  }}
  minDate={form.fromDate || today}
  dateFormat="dd/MM/yyyy"
  showPopperArrow={false}
  popperPlacement="bottom-start"
  wrapperClassName="w-full"
  calendarClassName="premium-datepicker"
  dayClassName={(date) =>
    date.getDay() === 0 ? "sunday" : undefined
  }
  customInput={<DateInput error={errors.toDate} />}
/>


                {errors.toDate && (
                  <p className="text-xs text-red-500">{errors.toDate}</p>
                )}
              </div>
            </div>

            {/* REASON */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">
                Reason for Leave
              </label>
              <textarea
                rows={4}
                value={form.reason}
                onChange={(e) => {
                  setForm((p) => ({ ...p, reason: e.target.value }));
                  setErrors((p) => ({ ...p, reason: "" }));
                }}
                placeholder="Write your reason here..."
                className={`
                  w-full min-h-[110px] border rounded-lg
                  px-3 py-2 text-sm resize-none
                  ${errors.reason ? "border-red-500" : "border-gray-300"}
                  focus:outline-none focus:ring-1 focus:ring-pink-400
                `}
              />
              {errors.reason && (
                <p className="text-xs text-red-500">{errors.reason}</p>
              )}
            </div>
          </form>

          {/* FOOTER */}
          <div className="px-6 py-4 border-t flex justify-end gap-3 bg-white">
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={loading}
              className="px-6 py-2 text-white font-semibold rounded-lg
                bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
                disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Save"}
            </button>

            <button
              type="button"
              onClick={() => setOpenForm(false)}
              className="px-5 py-2 rounded-lg
                bg-gray-100 border border-gray-300
                text-gray-700 hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
