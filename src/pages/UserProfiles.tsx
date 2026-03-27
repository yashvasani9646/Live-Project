import React, { useState, useRef } from "react";

export default function UserProfiles() {
  const [picture, setPicture] = useState(null);
  const fileInputRef = useRef(null);

  const handlePictureChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const imgURL = URL.createObjectURL(file);
      setPicture(imgURL);
    }
  };

  return (
    <>
      <div className="p-8 max-w-5xl"> {/* Width thodi aur badhai */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          {/* IMAGE FRAME CLICKABLE LEFT */}
          <div className="flex flex-col md:col-span-2 gap-2 items-start">
            <div className="flex items-start gap-4">
              <div
                className="w-36 h-36 border-2 border-gray-300 rounded-lg overflow-hidden flex items-center justify-center bg-white cursor-pointer hover:border-blue-500 transition"
                onClick={() => fileInputRef.current.click()}
              >
                {picture ? (
                  <img
                    src={picture}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">Click to Add</span>
                )}
              </div>

              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handlePictureChange}
              />
            </div>
          </div>

          {/* INPUT FIELDS FULL WIDTH & LARGER */}
          {[ 
            { label: "First Name", type: "text" },
            { label: "Last Name", type: "text" },
            { label: "Email", type: "email" },
            { label: "Contact No", type: "tel" },
            { label: "Date of Birth", type: "date" },
          ].map((field, idx) => (
            <div key={idx} className="flex flex-col col-span-1 md:col-span-2">
              <label className="mb-1 font-semibold">
                {field.label} <span className="text-red-600">*</span>
              </label>
              <input
                type={field.type}
                required
                className="w-full max-w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          ))}

          {/* Gender */}
          <div className="flex flex-col col-span-1 md:col-span-2">
            <label className="mb-1 font-semibold">
              Gender <span className="text-red-600">*</span>
            </label>
            <select
              required
              className="w-full max-w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Address */}
          <div className="flex flex-col col-span-1 md:col-span-2">
            <label className="mb-1 font-semibold">
              Address <span className="text-red-600">*</span>
            </label>
            <textarea
              rows={4}  // thoda bada textarea
              required
              className="w-full max-w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* BUTTONS LEFT ALIGNED */}
          <div className="flex justify-start gap-4 col-span-1 md:col-span-2 mt-4">
            <button
              type="button"
              className="px-6 py-3 text-gray-700 font-semibold rounded-lg border border-gray-300 hover:bg-gray-100 transition-all duration-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 text-white font-semibold rounded-lg bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 hover:from-orange-500 hover:to-red-500 transition-all duration-300"
            >
              Update
            </button>
          </div>

        </form>
      </div>
    </>
  );
}
