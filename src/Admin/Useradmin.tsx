import { useState } from "react";
import api from "../Api Common Files/commonapi";
import { useEffect } from "react";
import toast from "react-hot-toast";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import { IoCalendarOutline } from "react-icons/io5";
import "react-datepicker/dist/react-datepicker.css";


const Useradmin = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    dob: "",
    gender: "",
    address: "",
  });
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/users/getProfile");

        const d =
          res?.data?.data ||
          res?.data?.user ||
          res?.data ||
          {};

        setForm({
          firstName: d.firstName || "",
          lastName: d.lastName || "",
          email: d.email || "",
          contact: d.contactNo || "",       // ✅ mapping
          dob: d.birthDate
            ? d.birthDate.split("T")[0]     // ✅ date input format
            : "",
          gender: d.gender || "",
          address: d.address || "",
        });

        if (d.profileImage) {
          setPreview(
            d.profileImage.startsWith("http")
              ? d.profileImage
              : `${import.meta.env.VITE_API_BASE_URL}${d.profileImage}`
          );
        }

      } catch (err) {
        console.error("PROFILE FETCH ERROR:", err);
        // ❌ toast yahan mat do (interceptor handle karega)
      }

    };

    fetchProfile();
  }, []);

  const [errors, setErrors] = useState({});
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =====================
    HANDLERS
  ===================== */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (value.trim() !== "") {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setProfileImage(file);

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);

    // ✅ cleanup
    return () => URL.revokeObjectURL(imageUrl);
  };

  /* =====================
    SUBMIT
  ===================== */
  const handleSubmit = async () => {
    const newErrors = {};
    if (loading) return;
    if (!form.firstName) newErrors.firstName = "First name is required";
    if (!form.lastName) newErrors.lastName = "Last name is required";
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.contact) {
      newErrors.contact = "Mobile number is required";
    } else if (!/^\d{10}$/.test(form.contact)) {
      newErrors.contact = "Mobile number must be exactly 10 digits";
    }
    if (!form.dob) newErrors.dob = "Date of birth is required";
    if (!form.gender) newErrors.gender = "Gender is required";
    if (!form.address) newErrors.address = "Address is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);

      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        payload.append(key, value);
      });

      if (profileImage) {
        payload.append("profileImage", profileImage);
      }

      await api.put("/users/updateProfile", payload);

      // ✅ ONLY SUCCESS TOAST
      toast.success("Profile updated successfully ✅");
    } catch (err) {
      console.error("PROFILE UPDATE ERROR:", err);
      // ❌ No error toast
    } finally {
      setLoading(false);
    }
  };



  /* =====================
    UI
  ===================== */
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-6">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow border p-8">

        {/* HEADER */}
        <h1 className="text-2xl font-semibold text-gray-800 mb-1">
          Profile Settings
        </h1>
        <p className="text-sm text-gray-500 mb-8">
          Update your personal information
        </p>

        {/* PROFILE IMAGE */}
        <div className="flex items-center gap-6 mb-10">
          <div className="w-32 h-32 rounded-xl bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 p-[3px]">
            <div className="w-full h-full rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
              {preview ? (
                <img src={preview} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400 text-sm">No Image</span>
              )}
            </div>
          </div>

          <label className="px-6 py-3 text-white font-semibold rounded-lg cursor-pointer
              bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
              hover:opacity-90 transition">
            Upload Photo
            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
          </label>
        </div>

        {/* ROW 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <label className="text-sm font-medium text-gray-700">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              name="firstName"
              placeholder="Enter first name"
              value={form.firstName}
              onChange={handleChange}
              className={`h-11 w-full rounded-md border px-4 text-sm
                  ${errors.firstName ? "border-red-500" : ""}
                  focus:ring-2 focus:ring-sky-500`}
            />
            {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              name="lastName"
              placeholder="Enter last name"
              value={form.lastName}
              onChange={handleChange}
              className={`h-11 w-full rounded-md border px-4 text-sm
                  ${errors.lastName ? "border-red-500" : ""}
                  focus:ring-2 focus:ring-sky-500`}
            />
            {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleChange}
              className={`h-11 w-full rounded-md border px-4 text-sm
                  ${errors.email ? "border-red-500" : ""}
                  focus:ring-2 focus:ring-sky-500`}
            />
            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
          </div>
        </div>

        {/* ROW 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <div>
            <label className="text-sm font-medium text-gray-700">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              name="contact"
              placeholder="Enter mobile number"
              value={form.contact}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); // ❗ only digits
                setForm({ ...form, contact: value });
                if (value) setErrors((p) => ({ ...p, contact: "" }));
              }}
              maxLength={10}
              inputMode="numeric"
              className={`h-11 w-full rounded-md border px-4 text-sm
    ${errors.contact ? "border-red-500" : ""}
    focus:ring-2 focus:ring-sky-500`}
            />

            {errors.contact && <p className="text-xs text-red-500">{errors.contact}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <DatePicker
              selected={form.dob ? new Date(form.dob) : null}
              onChange={(date) => {
                setForm((prev) => ({
                  ...prev,
                  dob: date ? date.toISOString().split("T")[0] : "",
                }));
                setErrors((p) => ({ ...p, dob: "" }));
              }}
              dateFormat="dd/MM/yyyy"
              maxDate={new Date()}
              showPopperArrow={false}
              placeholderText="dd / mm / yyyy"
              wrapperClassName="w-full"   // ✅ IMPORTANT
              customInput={
                <div
                  className={`h-11 w-full rounded-md border px-4 text-sm
        flex items-center gap-2 cursor-pointer
        ${errors.dob ? "border-red-500" : "border-gray-300"}
        focus-within:ring-2 focus-within:ring-sky-500`}
                >
                  <IoCalendarOutline className="text-gray-400 text-lg" />
                  <span className={form.dob ? "text-gray-800" : "text-gray-400"}>
                    {form.dob
                      ? new Date(form.dob).toLocaleDateString("en-GB")
                      : "dd / mm / yyyy"}
                  </span>
                </div>
              }
            />


            {errors.dob && (
              <p className="text-xs text-red-500">{errors.dob}</p>
            )}

          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Gender <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-6 mt-2">
              {["Male", "Female"].map((g) => (
                <label key={g} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={handleChange}
                  />
                  {g}
                </label>
              ))}
            </div>
            {errors.gender && <p className="text-xs text-red-500">{errors.gender}</p>}
          </div>
        </div>

        {/* ADDRESS */}
        <div className="mt-8">
          <label className="text-sm font-medium text-gray-700">
            Address <span className="text-red-500">*</span>
          </label>
          <textarea
            name="address"
            placeholder="Enter full address"
            value={form.address}
            onChange={handleChange}
            rows={4}
            className={`w-full mt-1 rounded-md border px-4 py-3 text-sm
                ${errors.address ? "border-red-500" : ""}
                focus:ring-2 focus:ring-sky-500`}
          />
          {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
        </div>

        {/* BUTTON */}
        <div className="mt-10 flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-10 py-3 text-white font-semibold rounded-lg
                bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
                hover:opacity-90 transition disabled:opacity-60"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );

};

export default Useradmin;
