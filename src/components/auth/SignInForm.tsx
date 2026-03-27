import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../Api Common Files/commonapi";
export default function SignInForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await api.post("/auth/login", { email, password });

    const { user, token } = res.data;

    const accessToken = token?.access?.token;
    const role = user?.role;
    const userId = user?.id;
    const name = user?.name || (role === "admin" ? "Admin" : "User");
    const userEmail = user?.email;

    if (!accessToken) {
      toast.error("Token not received from server");
      return;
    }

    // ✅ SAVE TO STORAGE
    localStorage.setItem("token", accessToken);
    localStorage.setItem("role", role);
    localStorage.setItem("userId", userId);
    localStorage.setItem("name", name);
    localStorage.setItem("email", userEmail);

    toast.success(
      role === "admin" ? "Welcome Admin 👑" : "Welcome User 👋",
      { duration: 2000 }
    );

    setTimeout(() => {
      navigate("/");
    }, 2000);
  } catch (err: any) {
    if (err.response?.status === 401) {
      toast.error("Invalid email or password");
    } else {
      toast.error("Login failed");
    }
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="animate-fadeIn">
      {/* HEADER */}
      <div className="mb-10">
        <div className="inline-block mb-4">
          <div
            className="w-16 h-16 rounded-2xl bg-gradient-to-br 
            from-pink-500 via-orange-500 to-yellow-500
            flex items-center justify-center shadow-lg shadow-orange-500/30"
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
          Welcome Back
        </h2>
        <p className="text-gray-500">
          Enter your credentials to access your dashboard
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleLogin} className="space-y-6">
        {/* EMAIL */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address <span className="text-orange-500">*</span>
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full h-12 px-4 rounded-xl border-2 border-gray-200
              focus:border-orange-400 focus:ring-4 focus:ring-orange-100
              outline-none transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* PASSWORD WITH SHOW / HIDE */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password <span className="text-orange-500">*</span>
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full h-12 px-4 pr-12 rounded-xl border-2 border-gray-200
                focus:border-orange-400 focus:ring-4 focus:ring-orange-100
                outline-none transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 
                text-gray-500 hover:text-orange-500"
            >
              {showPassword ? (
                // Eye Off
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3l18 18M10.584 10.587a2 2 0 102.828 2.828"
                  />
                </svg>
              ) : (
                // Eye
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5
                    c4.478 0 8.268 2.943 9.542 7
                    -1.274 4.057-5.064 7-9.542 7
                    -4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-xl text-white font-bold
            bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500
            hover:shadow-xl transition disabled:opacity-70"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      {/* FOOTER */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600">
          Don't have an account?{" "}
          <a
            href="/signup"
            className="font-semibold text-orange-500 hover:underline"
          >
            Sign up for free
          </a>
        </p>
      </div>
    </div>
  );
}
