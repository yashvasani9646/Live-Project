import { useRef, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import api from "../Api Common Files/commonapi";
import { useSidebar } from "../context/SidebarContext";
import NotificationDropdown from "../components/header/NotificationDropdown";
import UserDropdown from "../components/header/UserDropdown";
import { useTimer } from "../Traceker/Timecontext";

const AppHeader: React.FC = () => {
  const { isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();

  // 🔐 ROLE CHECK
  const role = localStorage.getItem("role");
  const isAdmin = role === "admin";

  const [showModal, setShowModal] = useState(false);
  const [taskName, setTaskName] = useState("");
  const [taskDetails, setTaskDetails] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const { seconds, running, start, stop, reset } = useTimer();

  const formatTime = (sec: number) => {
    const hrs = String(Math.floor(sec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const secs = String(sec % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  /* ======================
     SIDEBAR TOGGLE
  ====================== */
  const handleToggle = () => {
    if (window.innerWidth >= 1024) toggleSidebar();
    else toggleMobileSidebar();
  };

  /* ======================
     START / STOP BUTTON
  ====================== */
  const handleStartClick = () => {
    if (isAdmin) return; // 🔒 admin guard

    if (running) {
      stop();
      toast("Timer stopped");
    } else {
      setShowModal(true);
    }
  };

  /* ======================
     SUBMIT → API → START
  ====================== */
  const handleSubmit = async () => {
    if (!taskName.trim() || !taskDetails.trim()) {
      toast.error("Please fill Task Name and Details");
      return;
    }

    const payload = {
      projectName: "Default Project",
      taskTitle: taskName,
      startTime: new Date().toISOString(),
    };

    try {
      await api.post("/time/create", payload);

      start();
      toast.success("Task started successfully 🚀");

      setShowModal(false);
      setTaskName("");
      setTaskDetails("");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to start task"
      );
    }
  };

  return (
    <>
      {/* 🔔 TOASTER */}
      <Toaster position="top-center" />

      {/* ================= MODAL (USER ONLY) ================= */}
      {showModal && !isAdmin && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-[440px] rounded-3xl shadow-2xl overflow-hidden">
            {/* HEADER */}
            <div className="px-6 py-5 border-b flex justify-between">
              <h2 className="text-lg font-bold">Start Task</h2>
              <button onClick={() => setShowModal(false)}>✕</button>
            </div>

            {/* BODY */}
            <div className="px-6 py-6 space-y-6">
              <input
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                placeholder="Task Name"
                className="w-full h-12 border rounded-xl px-4"
              />
              <textarea
                value={taskDetails}
                onChange={(e) => setTaskDetails(e.target.value)}
                placeholder="Task Details"
                className="w-full h-28 border rounded-xl px-4 py-3"
              />
            </div>

            {/* FOOTER */}
            <div className="px-6 py-5 border-t">
              <button
                onClick={handleSubmit}
                className="w-full h-12 text-white rounded-xl
                bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"
              >
                ▶ Start Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 w-full bg-white border-b">
        <div className="flex flex-col lg:flex-row lg:px-6">
          {/* LEFT */}
          <div className="flex items-center justify-between w-full px-3 py-3">
            <button
              onClick={handleToggle}
              className="w-10 h-10 border rounded-lg"
            >
              {isMobileOpen ? "✖" : "☰"}
            </button>

            <input
              ref={inputRef}
              type="text"
              placeholder="Search..."
              className="hidden lg:block h-11 w-[330px] rounded-lg border px-4"
            />
          </div>

          {/* RIGHT */}
          <div className="flex items-center justify-between w-full px-5 py-4 gap-6">
            {/* 🔥 TIMER – USER ONLY */}
            {!isAdmin && (
              <div className="hidden lg:flex items-center gap-3">
                <span className="font-semibold w-[120px]">
                  ⏱ {formatTime(seconds)}
                </span>

                <button
                  onClick={handleStartClick}
                  className="w-[120px] px-6 py-3 text-white rounded-lg
                  bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"
                >
                  {running ? "Stop" : "Start"}
                </button>

                <button
                  onClick={reset}
                  className="w-[120px] px-6 py-3 border rounded-lg"
                >
                  Reset
                </button>
              </div>
            )}

            <div className="flex items-center gap-3">
              <NotificationDropdown />
              <UserDropdown />
            </div>
          </div>
        </div>
      </header> 
    </>
  );
};

export default AppHeader;
