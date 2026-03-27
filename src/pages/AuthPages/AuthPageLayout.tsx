import GridShape from "../../components/common/GridShape";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 to-gray-100">

      {/* LEFT – FORM */}
      <div className="w-full lg:w-[45%] flex items-center justify-center bg-white relative">
        {/* Subtle gradient overlay on left side */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/30 via-transparent to-pink-50/30 pointer-events-none" />

        <div className="w-full max-w-md px-8 py-12 relative z-10">
          {children}
        </div>
      </div>

      {/* RIGHT – HERO */}
      <div className="hidden lg:flex w-[55%] relative overflow-hidden">

        {/* Animated gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br 
          from-[#FF6A88] via-[#FF9F43] to-[#FFD166] animate-gradient-shift" />

        {/* Secondary animated gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr 
          from-purple-500/20 via-transparent to-blue-500/20 animate-gradient-shift-reverse" />

        {/* noise overlay */}
        <div className="absolute inset-0 opacity-[0.08] bg-[url('/noise.png')]" />

        {/* Enhanced glows with animation */}
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-pink-400/40 blur-[120px] animate-pulse-slow" />
        <div className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] bg-yellow-400/40 blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] bg-orange-300/30 blur-[100px] animate-float" />

        {/* Floating geometric shapes */}
        <div className="absolute top-20 right-20 w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm rotate-12 animate-float-slow" />
        <div className="absolute bottom-32 left-24 w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm animate-float-reverse" />
        <div className="absolute top-1/3 right-1/4 w-12 h-12 rounded-lg bg-white/10 backdrop-blur-sm -rotate-6 animate-float" />

        <GridShape />

        {/* content */}
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">

          <div className="mb-8 animate-fadeIn">
            {/* Enhanced logo with gradient border */}
            <div className="relative w-16 h-16 mb-6 group">
              <div className="absolute inset-0 bg-gradient-to-br from-white via-yellow-100 to-white rounded-2xl blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md 
                flex items-center justify-center border border-white/30 
                shadow-2xl shadow-black/20 group-hover:scale-110 transition-transform duration-300">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
            </div>

            <h1 className="text-5xl font-extrabold leading-tight mb-2 tracking-tight">
              Admin<span className="text-yellow-200 drop-shadow-lg">Pro</span>
            </h1>

            <div className="w-20 h-1 bg-gradient-to-r from-white to-transparent rounded-full mb-6" />

            <p className="text-white/95 text-lg max-w-md leading-relaxed font-light">
              A modern admin platform built for speed, clarity
              and enterprise-grade reliability.
            </p>
          </div>

          {/* Enhanced features with icons */}
          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm 
                flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <span className="text-xl">⚡</span>
              </div>
              <div>
                <p className="font-semibold text-white">Lightning Fast</p>
                <p className="text-sm text-white/70">Optimized performance</p>
              </div>
            </div>

            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm 
                flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <span className="text-xl">🔒</span>
              </div>
              <div>
                <p className="font-semibold text-white">Secure by Default</p>
                <p className="text-sm text-white/70">Enterprise-grade security</p>
              </div>
            </div>

            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm 
                flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <span className="text-xl">📊</span>
              </div>
              <div>
                <p className="font-semibold text-white">Advanced Analytics</p>
                <p className="text-sm text-white/70">Real-time insights</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-8 border-t border-white/20">
            <div>
              <p className="text-3xl font-bold text-white">10K+</p>
              <p className="text-sm text-white/70 mt-1">Active Users</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">99.9%</p>
              <p className="text-sm text-white/70 mt-1">Uptime</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-sm text-white/70 mt-1">Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
