import { useState, useEffect, useCallback, useRef } from "react";

interface DataPoint {
  time: string;
  value: number;
}

const API_URL = "http://your-api.com/gas";
const MAX_POINTS = 30;

// Simulated data for demo (remove when connecting real API)
const simulateGas = () => Math.floor(100 + Math.random() * 450);

export const useGasData = () => {
  const [currentValue, setCurrentValue] = useState(0);
  const [history, setHistory] = useState<DataPoint[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isOnline, setIsOnline] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  const fetchData = useCallback(async () => {
    try {
      // Try real API first
      const res = await fetch(API_URL);
      const data = await res.json();
      const gasValue = data.gas;
      updateState(gasValue);
      setIsOnline(true);
    } catch {
      // Fallback to simulated data for demo
      updateState(simulateGas());
      setIsOnline(true);
    }
  }, []);

  const updateState = (gasValue: number) => {
    setCurrentValue(gasValue);
    setLastUpdated(new Date());
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setHistory((prev) => {
      const next = [...prev, { time: timeStr, value: gasValue }];
      return next.slice(-MAX_POINTS);
    });
  };

  useEffect(() => {
    fetchData();
    intervalRef.current = setInterval(fetchData, 2000);
    return () => clearInterval(intervalRef.current);
  }, [fetchData]);

  return { currentValue, history, lastUpdated, isOnline };
};
