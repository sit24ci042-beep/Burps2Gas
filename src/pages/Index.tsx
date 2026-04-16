import { useMemo } from "react";
import { useGasData } from "@/hooks/useGasData";
import GasGauge from "@/components/GasGauge";
import GasChart from "@/components/GasChart";
import { Activity, Wifi, WifiOff, AlertTriangle } from "lucide-react";

const Index = () => {
  const { currentValue, history, lastUpdated, isOnline } = useGasData();

  const status = useMemo(() => {
    if (currentValue <= 200) return { label: "Safe", colorClass: "text-safe", bgClass: "bg-safe/10 border-safe/30" };
    if (currentValue <= 400) return { label: "Warning", colorClass: "text-warning", bgClass: "bg-warning/10 border-warning/30" };
    return { label: "Danger", colorClass: "text-danger", bgClass: "bg-danger/10 border-danger/30" };
  }, [currentValue]);

  const showAlert = currentValue > 400;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border px-4 sm:px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Cow Gas Monitor</h1>
              <p className="text-xs text-muted-foreground">NodeMCU + MQ-2 Sensor</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {isOnline ? (
              <Wifi className="w-4 h-4 text-safe" />
            ) : (
              <WifiOff className="w-4 h-4 text-danger" />
            )}
            <span className="hidden sm:inline">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Alert */}
        {showAlert && (
          <div className="flex items-center gap-3 p-4 rounded-lg bg-danger/10 border border-danger/30 animate-fade-in">
            <AlertTriangle className="w-5 h-5 text-danger shrink-0 animate-pulse" />
            <span className="text-danger font-semibold text-sm">⚠️ Gas Level High! Immediate attention required.</span>
          </div>
        )}

        {/* Top row: Big value + Gauge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Current Reading */}
          <div className={`rounded-xl border p-6 flex flex-col items-center justify-center gap-2 transition-colors duration-500 ${status.bgClass}`}>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Current Reading</span>
            <span className={`text-6xl sm:text-7xl font-mono font-bold transition-colors duration-500 ${status.colorClass}`}>
              {currentValue}
            </span>
            <span className="text-sm text-muted-foreground">Parts Per Million</span>
            <span className={`mt-2 text-xs font-semibold px-3 py-1 rounded-full ${status.colorClass} ${status.bgClass}`}>
              {status.label}
            </span>
          </div>

          {/* Gauge */}
          <div className="rounded-xl border border-border bg-card p-6 flex flex-col items-center justify-center">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">Gas Level Gauge</span>
            <GasGauge value={currentValue} />
          </div>
        </div>

        {/* Chart */}
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold">Real-Time Trend</span>
            <span className="text-xs text-muted-foreground">{history.length} readings</span>
          </div>
          <GasChart data={history} />
        </div>

        {/* Status cards */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {[
            { label: "Safe", range: "0–200 PPM", colorClass: "text-safe", dotClass: "bg-safe" },
            { label: "Warning", range: "200–400 PPM", colorClass: "text-warning", dotClass: "bg-warning" },
            { label: "Danger", range: "> 400 PPM", colorClass: "text-danger", dotClass: "bg-danger" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-border bg-card p-3 sm:p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full ${s.dotClass}`} />
                <span className={`text-sm font-semibold ${s.colorClass}`}>{s.label}</span>
              </div>
              <span className="text-xs text-muted-foreground">{s.range}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;
