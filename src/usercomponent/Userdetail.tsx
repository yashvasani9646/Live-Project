import React, { useState } from "react";
import { useNavigate } from "react-router";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt } from "react-icons/fa";

export default function Userdetail() {
  const navigate = useNavigate();

  const [dob, setDob] = useState(null);
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "Male",
    address: "",
    bankHolder: "",
    bankName: "",
    branchName: "",
    accountNumber: "",
    branchAddress: "",
    ifsc: "",
    city: "",
    state: "",
    zip: "",
    acType: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let temp = {};
    Object.keys(form).forEach((key) => {
      if (!form[key]) temp[key] = "This field is required";
    });

    if (!dob) temp["dob"] = "Date of Birth is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSuccess("Form Submitted Successfully!");
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  const inputClass = (field) =>
    `w-full border px-3 py-2 rounded-lg transition-all focus:outline-none ${errors[field] ? "border-red-500" : "border-gray-300"
    }`;

  const labelWithAsterisk = (text, field) => (
    <label className="block mb-1 text-sm flex items-center gap-1">
      {text} <span className="text-red-500" title="Required">*</span>
    </label>
  );

  return (
    <div className="relative p-4 md:p-6 w-full">
      {success && (
        <div className="mb-4 p-3 text-green-800 bg-green-200 rounded-lg border border-green-400">
          {success}
        </div>
      )}

      <button
        onClick={() => navigate("/user")}
        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-md border border-gray-400 text-gray-700 text-xl hover:bg-gray-100 transition"
      >
        ⮌
      </button>

      <form className="space-y-6 mt-14" onSubmit={handleSubmit}>
        {/* FIRST NAME + LAST NAME + EMAIL */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            {labelWithAsterisk("First Name", "firstName")}
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Enter First Name"
              className={inputClass("firstName")}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Last Name", "lastName")}
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Enter Last Name"
              className={inputClass("lastName")}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Email", "email")}
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter Email"
              className={inputClass("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
        </div>

        {/* CONTACT + DOB + GENDER */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            {labelWithAsterisk("Contact No", "contact")}
            <input
              name="contact"
              value={form.contact}
              onChange={handleChange}
              placeholder="Enter Contact No"
              className={inputClass("contact")}
            />
            {errors.contact && (
              <p className="text-red-500 text-sm mt-1">{errors.contact}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Date of Birth", "dob")}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaCalendarAlt className="text-gray-400" />
              </div>

              <DatePicker
                selected={dob}
                onChange={(date) => {
                  setDob(date);
                  setErrors({ ...errors, dob: "" });
                }}
                placeholderText="Select Date of Birth"
                dateFormat="dd/MM/yyyy"
                className={`w-full pl-10 pr-3 py-2 border rounded-lg text-left focus:outline-none ${errors["dob"] ? "border-red-500" : "border-gray-300"
                  }`}
              />
            </div>
            {errors.dob && (
              <p className="text-red-500 text-sm mt-1">{errors.dob}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Gender", "gender")}
            <div className="flex items-center gap-6 mt-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={form.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={form.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>
            </div>
            {errors.gender && (
              <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
            )}
          </div>
        </div>

        {/* ADDRESS */}
        <div>
          {labelWithAsterisk("Address", "address")}
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter full address"
            className={`w-full border px-3 py-2 rounded-lg transition-all focus:outline-none h-28 resize-none ${errors.address ? "border-red-500" : "border-gray-300"
              }`}
          />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">{errors.address}</p>
          )}
        </div>

        {/* BANK DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            {labelWithAsterisk("Bank Holder Name", "bankHolder")}
            <input
              name="bankHolder"
              value={form.bankHolder}
              onChange={handleChange}
              placeholder="Enter Bank Holder Name"
              className={inputClass("bankHolder")}
            />
            {errors.bankHolder && (
              <p className="text-red-500 text-sm mt-1">{errors.bankHolder}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Bank Name", "bankName")}
            <input
              name="bankName"
              value={form.bankName}
              onChange={handleChange}
              placeholder="Enter Bank Name"
              className={inputClass("bankName")}
            />
            {errors.bankName && (
              <p className="text-red-500 text-sm mt-1">{errors.bankName}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Branch Name", "branchName")}
            <input
              name="branchName"
              value={form.branchName}
              onChange={handleChange}
              placeholder="Enter Branch Name"
              className={inputClass("branchName")}
            />
            {errors.branchName && (
              <p className="text-red-500 text-sm mt-1">{errors.branchName}</p>
            )}
          </div>
        </div>

        {/* ACCOUNT DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            {labelWithAsterisk("Account Number", "accountNumber")}
            <input
              name="accountNumber"
              value={form.accountNumber}
              onChange={handleChange}
              placeholder="Enter Account Number"
              className={inputClass("accountNumber")}
            />
            {errors.accountNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.accountNumber}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Branch Address", "branchAddress")}
            <input
              name="branchAddress"
              value={form.branchAddress}
              onChange={handleChange}
              placeholder="Enter Branch Address"
              className={inputClass("branchAddress")}
            />
            {errors.branchAddress && (
              <p className="text-red-500 text-sm mt-1">{errors.branchAddress}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("IFSC Code", "ifsc")}
            <input
              name="ifsc"
              value={form.ifsc}
              onChange={handleChange}
              placeholder="Enter IFSC Code"
              className={inputClass("ifsc")}
            />
            {errors.ifsc && (
              <p className="text-red-500 text-sm mt-1">{errors.ifsc}</p>
            )}
          </div>
        </div>

        {/* CITY + STATE + ZIP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            {labelWithAsterisk("City", "city")}
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter City"
              className={inputClass("city")}
            />
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("State", "state")}
            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              placeholder="Enter State"
              className={inputClass("state")}
            />
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">{errors.state}</p>
            )}
          </div>

          <div>
            {labelWithAsterisk("Zip Code", "zip")}
            <input
              name="zip"
              value={form.zip}
              onChange={handleChange}
              placeholder="Enter Zip Code"
              className={inputClass("zip")}
            />
            {errors.zip && (
              <p className="text-red-500 text-sm mt-1">{errors.zip}</p>
            )}
          </div>
        </div>

        {/* ACCOUNT TYPE */}
        <div>
          {labelWithAsterisk("Account Type", "acType")}
          <div className="flex items-center gap-6 mt-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="acType"
                value="Saving"
                checked={form.acType === "Saving"}
                onChange={handleChange}
              />
              Saving
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="acType"
                value="Current"
                checked={form.acType === "Current"}
                onChange={handleChange}
              />
              Current
            </label>

          </div>
          {errors.acType && (
            <p className="text-red-500 text-sm mt-1">{errors.acType}</p>
          )}
        </div>

        {/* BUTTONS */}
        <div className="flex justify-start gap-4 mt-4">


          <button
            type="submit"
            className="px-6 py-3 text-white font-semibold rounded-lg bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 transition-all duration-300 hover:opacity-90"
          >
            Update
          </button>
          <button
            type="button"
            className="px-6 py-3 font-semibold rounded-lg bg-white text-gray-700 border border-gray-300 hover:bg-gray-100 transition-all duration-300"
            onClick={() => navigate("/user")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
