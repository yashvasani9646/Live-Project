import { useTimer } from "../Traceker/Timecontext";

const Tracker = () => {
  const { history, clearHistory } = useTimer(); // ✅ clearHistory add

  const formatTime = (sec: number) => {
    const hrs = String(Math.floor(sec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const secs = String(sec % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Work Sessions</h2>

      <table className="w-full border-collapse border border-gray-300 text-left">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">#</th>
            <th className="border p-2">Start Time</th>
            <th className="border p-2">Stop Time</th>
            <th className="border p-2">Duration</th>
          </tr>
        </thead>

        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan={4} className="border p-3 text-center text-gray-500">
                No sessions recorded yet.
              </td>
            </tr>
          ) : (
            history.map((item, index) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="border p-2">{index + 1}</td>
                <td className="border p-2">{item.start}</td>
                <td className="border p-2">{item.stop}</td>
                <td className="border p-2">
                  {formatTime(item.duration)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* 🔥 Clear Cache Button */}
      <div className="flex justify-end mt-4">
        <button
          onClick={clearHistory}
          disabled={history.length === 0}
          className={`
            px-5 py-2 rounded-lg font-semibold text-white
            ${history.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-500 hover:bg-red-600"}
            transition-all duration-300
          `}
        >
          Clear Cache
        </button>
      </div>
    </div>
  );
};

export default Tracker;
