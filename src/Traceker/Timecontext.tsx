import { createContext, useContext, useEffect, useRef, useState } from "react";

export const TimerContext = createContext(null);

export const TimerProvider = ({ children }) => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  const [startTime, setStartTime] = useState(null);
  const [stopTime, setStopTime] = useState(null);

  const [history, setHistory] = useState([]);

  const intervalRef = useRef(null);

  /* =======================
     ▶ START / RESUME TIMER
  ======================= */
  const start = () => {
    if (running) return;

    setRunning(true);

    // ⭐ startTime sirf pehli baar set hoga
    if (!startTime) {
      setStartTime(new Date().toLocaleTimeString());
    }

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1); // 🔥 resume from last value
    }, 1000);
  };

  /* =======================
     ⏹ STOP / PAUSE TIMER
  ======================= */
  const stop = () => {
    if (!running) return;

    setRunning(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    const stopAt = new Date().toLocaleTimeString();
    setStopTime(stopAt);

    // ⭐ history me sirf pause entry add hogi
    setHistory((prev) => [
      ...prev,
      {
        start: startTime,
        stop: stopAt,
        duration: seconds,
      },
    ]);
  };

  /* =======================
     🔄 RESET TIMER
  ======================= */
  const reset = () => {
    setRunning(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setSeconds(0);
    setStartTime(null);
    setStopTime(null);
  };

  /* =======================
     🧹 CLEAR HISTORY
  ======================= */
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("timerHistory");
  };

  /* =======================
     CLEANUP
  ======================= */
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <TimerContext.Provider
      value={{
        seconds,
        running,
        start,
        stop,
        reset,
        startTime,
        stopTime,
        history,
        clearHistory,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => useContext(TimerContext);
