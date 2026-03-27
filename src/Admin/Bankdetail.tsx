import { useEffect, useState } from "react";
import api from "../Api Common Files/commonapi";
import toast from "react-hot-toast";

/* =====================
   REUSABLE UI
===================== */
const Field = ({ label, name, value, onChange, error }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">
      {label} <span className="text-red-500">*</span>
    </label>
    <input
      name={name}
      value={value}
      onChange={onChange}
      className={`h-11 rounded-md border px-4 text-sm
        ${error ? "border-red-500" : "border-gray-300"}
        focus:ring-2 focus:ring-orange-400 focus:outline-none`}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

const SelectField = ({ label, name, value, onChange, error, children }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium text-gray-700">
      {label} <span className="text-red-500">*</span>
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className={`h-11 rounded-md border px-4 text-sm bg-white
        ${error ? "border-red-500" : "border-gray-300"}
        focus:ring-2 focus:ring-orange-400`}
    >
      {children}
    </select>
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

/* =====================
   MAIN COMPONENT
===================== */
const Bankdetail = () => {
  const [form, setForm] = useState({
    holderName: "",
    bankName: "",
    branchName: "",
    accountNumber: "",
    branchAddress: "",
    ifsc: "",
    accountType: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  /* =====================
     FETCH DATA
  ===================== */
  useEffect(() => {
    const fetchBankDetails = async () => {
      try {
        const res = await api.get("/users/getBankDetails");
        const d = res?.data || {};

        setForm({
          holderName: d.firstName
            ? `${d.firstName} ${d.lastName || ""}`.trim()
            : "",
          bankName: d.bankName || "",
          branchName: d.branchName || "",
          accountNumber: d.branchNumber || "",
          branchAddress: d.streetAddress || "",
          ifsc: d.ifscCode || "",
          accountType: d.bankAccountType || "",
          city: d.city || "",
          state: d.region || "",
          zip: d.zipCode || "",
          country: d.country || "",
        });
      } finally {
        setFetching(false);
      }
    };

    fetchBankDetails();
  }, []);

  /* =====================
     HANDLERS
  ===================== */
  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "ifsc") value = value.toUpperCase();
    if (name === "accountNumber") value = value.replace(/\D/g, "");

    setForm((p) => ({ ...p, [name]: value }));
    if (value.trim()) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async () => {
    if (loading) return;

    const required = {
      holderName: "Bank Holder Name",
      bankName: "Bank Name",
      branchName: "Branch Name",
      accountNumber: "Account Number",
      branchAddress: "Branch Address",
      ifsc: "IFSC Code",
      accountType: "Account Type",
    };

    const err = {};
    Object.entries(required).forEach(([key, label]) => {
      if (!form[key]?.trim()) err[key] = `${label} is required`;
    });

    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }

    try {
      setLoading(true);
      await api.put("/users/getBankDetails", form);
      toast.success("Bank details updated successfully ✅");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow border p-8 space-y-10">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Bank Details
          </h1>
          <p className="text-sm text-gray-500">
            Please provide accurate banking information
          </p>
        </div>

        {/* BANK DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Bank Holder Name" name="holderName" value={form.holderName} onChange={handleChange} error={errors.holderName} />
          <Field label="Bank Name" name="bankName" value={form.bankName} onChange={handleChange} error={errors.bankName} />
          <Field label="Branch Name" name="branchName" value={form.branchName} onChange={handleChange} error={errors.branchName} />
          <Field label="Account Number" name="accountNumber" value={form.accountNumber} onChange={handleChange} error={errors.accountNumber} />
          <Field label="Branch Address" name="branchAddress" value={form.branchAddress} onChange={handleChange} error={errors.branchAddress} />
          <Field label="IFSC Code" name="ifsc" value={form.ifsc} onChange={handleChange} error={errors.ifsc} />

          <SelectField
            label="Account Type"
            name="accountType"
            value={form.accountType}
            onChange={handleChange}
            error={errors.accountType}
          >
            <option value="" disabled>Select account type</option>
            <option value="Saving">Saving</option>
            <option value="Current">Current</option>
          </SelectField>
        </div>

        {/* LOCATION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Field label="City" name="city" value={form.city} onChange={handleChange} />
          <Field label="State" name="state" value={form.state} onChange={handleChange} />
          <Field label="Zip Code" name="zip" value={form.zip} onChange={handleChange} />
        </div>

        <SelectField
          label="Country"
          name="country"
          value={form.country}
          onChange={handleChange}
        >
          <option value="" disabled>Select country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
        </SelectField>

        {/* ACTION */}
        <div className="flex justify-end pt-4">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-12 py-3 text-white font-semibold rounded-lg
              bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
              hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update Details"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Bankdetail;
