import React, { useState, useEffect, forwardRef } from "react";
import { IoClose, IoCalendarOutline } from "react-icons/io5";
import DatePicker from "react-datepicker";
import api from "../Api Common Files/commonapi";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-datepicker/dist/react-datepicker.css";

/* ======================
   CUSTOM DATE INPUT
====================== */
const DateInput = forwardRef(({ value, onClick, error }, ref) => (
  <div
    ref={ref}
    onClick={onClick}
    className={`
      relative w-full h-10 px-3 flex items-center gap-2
      border rounded-md bg-white cursor-pointer transition
      ${error ? "border-red-500" : "border-gray-300 hover:border-pink-400"}
      focus-within:ring-1 focus-within:ring-pink-400
    `}
  >
    <IoCalendarOutline className="text-gray-400 text-base" />

    <span
      className={`text-sm ${
        value ? "text-gray-800 font-medium" : "text-gray-400"
      }`}
    >
      {value || "dd / mm / yyyy"}
    </span>

    <span className="ml-auto text-gray-300 text-[10px]">▼</span>
  </div>
));

/* ======================
   MAIN COMPONENT
====================== */
export default function HolidayForm({
  open,
  onClose,
  onSuccess,        // ✅ refresh list
  initialData = null // ✅ EDIT DATA
}) {
  const [form, setForm] = useState({
    name: "",
    date: null,
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const today = new Date();

  /* ======================
     PREFILL FOR EDIT
  ====================== */
  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        date: initialData.date ? new Date(initialData.date) : null,
        description: initialData.description || "",
      });
    } else {
      setForm({ name: "", date: null, description: "" });
    }
    setErrors({});
  }, [initialData, open]);

  /* ======================
     VALIDATION
  ====================== */
  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "Holiday name is required";
    if (!form.date) e.date = "Holiday date is required";
    if (!form.description.trim()) e.description = "Description is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ======================
     SUBMIT
  ====================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name,
      date: form.date.toISOString().split("T")[0],
      description: form.description,
    };

    try {
      setSubmitting(true);

      if (initialData?.id) {
        // ✅ UPDATE API
        await api.put(`/holiday/update/${initialData.id}`, payload);
        toast.success("Holiday updated successfully ✅");
      } else {
        // ✅ CREATE API
        await api.post("/holiday/create", payload);
        toast.success("Holiday added successfully ✅");
      }

      onSuccess?.();
      onClose();
    } catch (err) {
      console.error("SAVE HOLIDAY ERROR:", err);
      toast.error("Something went wrong ❌");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <ToastContainer position="top-center" autoClose={2500} />

      {/* BACKDROP */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px]
        bg-white shadow-2xl z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="h-full flex flex-col">

          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-800">
              {initialData ? "Edit Holiday" : "Add Holiday"}
            </h2>
            <button
              onClick={onClose}
              className="text-xl text-gray-500 hover:text-black"
            >
              <IoClose />
            </button>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 px-6 py-6 space-y-5 text-sm"
          >
            {/* NAME */}
            <div>
              <label className="font-medium">Holiday Name</label>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className={`w-full h-11 px-4 border rounded-lg ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            {/* DATE */}
            <div>
              <label className="font-medium">Holiday Date</label>
              <DatePicker
                selected={form.date}
                onChange={(date) => setForm({ ...form, date })}
                minDate={today}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                customInput={<DateInput error={errors.date} />}
              />
              {errors.date && (
                <p className="text-xs text-red-500">{errors.date}</p>
              )}
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="font-medium">Description</label>
              <textarea
                rows={5}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className={`w-full border rounded-lg p-3 ${
                  errors.description ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.description && (
                <p className="text-xs text-red-500">
                  {errors.description}
                </p>
              )}
            </div>
          </form>

          {/* FOOTER */}
          <div className="px-6 py-4 border-t flex justify-end gap-3">
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-6 py-2 text-white rounded-lg
              bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"
            >
              {submitting
                ? "Saving..."
                : initialData
                ? "Update Holiday"
                : "Save Holiday"}
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 border rounded-lg text-gray-700"
            >
              Cancel
            </button>
          </div>

        </div>
      </div>
    </>
  );
}
