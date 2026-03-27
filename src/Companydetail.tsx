import React from "react";

const Companydetail = () => {
  const company = {
    companyName: "Rare IT Technologies Pvt Ltd.",
    companyAddress: "401, Business Park, Mota Varracha, Surat, Gujarat",
    email: "vasaniyash9646@gmail.com",
    contact: "+91 63534-79616",
  };

  const inputStyle = `
    w-full p-2 border rounded
    bg-gray-100 text-gray-600
    cursor-not-allowed
  `;

  return (
    <div className="p-6 w-full">
      <h2 className="text-2xl font-bold mb-6">Company Details</h2>

      {/* Company Name + Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block mb-1 font-medium">Company Name</label>
          <input
            type="text"
            value={company.companyName}
            readOnly
            className={inputStyle}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Company Address</label>
          <input
            type="text"
            value={company.companyAddress}
            readOnly
            className={inputStyle}
          />
        </div>
      </div>

      {/* Email + Contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            value={company.email}
            readOnly
            className={inputStyle}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Contact Number</label>
          <input
            type="text"
            value={company.contact}
            readOnly
            className={inputStyle}
          />
        </div>
      </div>

    </div>
  );
};

export default Companydetail;
