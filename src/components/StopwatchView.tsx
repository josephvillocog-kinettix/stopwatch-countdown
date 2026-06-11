import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Flag, ListPlus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Lap {
  id: number;
  lapTime: number; // Time for this specific lap
  splitTime: number; // Total accumulated time up to this lap
}

interface StopwatchViewProps {
  onRunningChange?: (running: boolean) => void;
}

export default function StopwatchView({ onRunningChange }: StopwatchViewProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0); // in milliseconds
  const [laps, setLaps] = useState<Lap[]>([]);

  useEffect(() => {
    if (onRunningChange) {
      onRunningChange(isRunning);
    }
  }, [isRunning, onRunningChange]);
  
  // Refs to calculate exact standard elapsed time (bypassing normal JS interval drifts)
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const previousElapsedRef = useRef<number>(0);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = performance.now();
      timerRef.current = window.setInterval(() => {
        const now = performance.now();
        const diff = now - startTimeRef.current;
        setElapsedTime(previousElapsedRef.current + diff);
      }, 10); // Update every 10ms for smooth centiseconds
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      previousElapsedRef.current = elapsedTime;
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedTime(0);
    previousElapsedRef.current = 0;
    setLaps([]);
  };

  const handleLap = () => {
    const totalElapsed = elapsedTime;
    const lastLapSplit = laps.length > 0 ? laps[0].splitTime : 0;
    const lapDuration = totalElapsed - lastLapSplit;

    const newLap: Lap = {
      id: laps.length + 1,
      lapTime: lapDuration,
      splitTime: totalElapsed,
    };

    // Add new lap to the beginning of the list for elegant top-down viewing
    setLaps([newLap, ...laps]);
  };

  // Identify fastest/slowest lap times to highlight them in modern UI
  const getLapStatus = (id: number) => {
    if (laps.length < 2) return null;
    let minTime = Infinity;
    let maxTime = -Infinity;
    
    laps.forEach(l => {
      if (l.lapTime < minTime) minTime = l.lapTime;
      if (l.lapTime > maxTime) maxTime = l.lapTime;
    });

    // Make sure we only highlight if they are actually distinct
    if (minTime === maxTime) return null;

    const targetLap = laps.find(l => l.id === id);
    if (!targetLap) return null;

    if (targetLap.lapTime === minTime) return "fastest";
    if (targetLap.lapTime === maxTime) return "slowest";
    return null;
  };

  // Format strictly in seconds
  const totalSeconds = Math.floor(elapsedTime / 1000);
  const centiseconds = Math.floor((elapsedTime % 1000) / 10);
  const formattedCentiseconds = centiseconds.toString().padStart(2, "0");

  return (
    <div className="flex flex-col items-center justify-between flex-1 w-full max-w-xl mx-auto py-4">
      {/* Visual Timer ring and Huge Ticking Numbers */}
      <div className="relative flex flex-col items-center justify-center w-full aspect-square max-w-[280px] sm:max-w-[340px] md:max-w-[380px] my-auto">
        {/* Ambient Ring Canvas */}
        <div className="absolute inset-0 rounded-full border border-zinc-900/50 flex items-center justify-center">
          {/* Decorative pulse ring while running */}
          {isRunning && (
            <motion.div
              animate={{
                scale: [1, 1.04, 1],
                opacity: [0.15, 0.3, 0.15],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-2 rounded-full border border-emerald-500/20"
            />
          )}
          <div className="absolute inset-0 rounded-full border border-gradient p-0.5" />
        </div>

        {/* Big Numbers Display */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div 
            id="stopwatch-display"
            className="flex items-baseline font-mono select-none tracking-tight"
          >
            <span className="text-7xl sm:text-8xl md:text-9xl text-zinc-100 font-extralight tracking-tighter">
              {totalSeconds}
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl text-emerald-400 font-light">
              .{formattedCentiseconds}
            </span>
            <span className="text-3xl sm:text-4xl md:text-5xl text-zinc-500 font-light ml-2 select-none pointer-events-none">s</span>
          </div>
          <span className="text-[10px] tracking-[0.25em] font-display text-zinc-500 uppercase mt-2">Stopwatch</span>
        </div>
      </div>

      {/* Button Controls Below Display */}
      <div className="w-full flex justify-center items-center gap-6 mt-6 mb-8 px-4">
        {/* Left Control (Lap / Reset) */}
        <button
          id="stopwatch-btn-secondary"
          onClick={isRunning ? handleLap : handleReset}
          disabled={elapsedTime === 0}
          className={`flex-1 max-w-[140px] h-12 rounded-full flex items-center justify-center gap-2 font-display text-xs tracking-wider uppercase transition-all duration-300 ${
            elapsedTime === 0
              ? "bg-zinc-950 text-zinc-800 border border-zinc-900 cursor-not-allowed"
              : "bg-zinc-900 text-zinc-300 hover:text-zinc-50 border border-zinc-800 hover:border-zinc-700 active:scale-95 cursor-pointer"
          }`}
        >
          {isRunning ? (
            <>
              <Flag className="w-3.5 h-3.5 text-zinc-400" />
              <span>Lap</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-3.5 h-3.5 text-zinc-400" />
              <span>Reset</span>
            </>
          )}
        </button>

        {/* Master Start/Stop Toggle */}
        <button
          id="stopwatch-btn-primary"
          onClick={handleStartStop}
          className={`flex-1 max-w-[160px] h-14 rounded-full flex items-center justify-center gap-2 font-display text-sm font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer active:scale-95 shadow-lg ${
            isRunning
              ? "bg-rose-950/40 text-rose-300 hover:bg-rose-950/60 border border-rose-800/40 hover:border-rose-700/60 shadow-rose-950/10"
              : "bg-white text-zinc-950 hover:bg-zinc-200 shadow-zinc-900/30"
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-4 h-4 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>Start</span>
            </>
          )}
        </button>
      </div>

      {/* Elegant, Micro-animated Laps Log */}
      <div className="w-full h-40 max-h-40 border-t border-zinc-900 overflow-y-auto px-1 pt-3 self-stretch flex flex-col">
        <AnimatePresence mode="popLayout">
          {laps.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center flex-grow py-6 text-zinc-400 font-display text-xs"
            >
              <ListPlus className="w-5 h-5 mb-1.5 opacity-60 stroke-1" />
              <p>Laps split times will accumulate here</p>
            </motion.div>
          ) : (
            <div className="space-y-1.5">
              {laps.map((lap, index) => {
                const status = getLapStatus(lap.id);
                const isFastest = status === "fastest";
                const isSlowest = status === "slowest";

                return (
                  <motion.div
                    key={lap.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="flex justify-between items-center text-xs px-3 py-2 rounded-lg bg-zinc-900/30 border border-zinc-900/50 hover:bg-zinc-950/50 transition-colors"
                  >
                    {/* Lap Id details */}
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-zinc-600 font-medium">
                        {(laps.length - index).toString().padStart(2, "0")}
                      </span>
                      <span className="font-display font-medium text-zinc-400">
                        Lap {lap.id}
                      </span>
                      {status && (
                        <span
                          className={`text-[9px] font-display uppercase tracking-wider px-1.5 py-0.5 rounded ${
                            isFastest
                              ? "bg-emerald-950/50 text-emerald-400 border border-emerald-900/30"
                              : "bg-rose-950/50 text-rose-400 border border-rose-900/30"
                          }`}
                        >
                          {status}
                        </span>
                      )}
                    </div>

                    {/* Numeric Lap and Split timestamps */}
                    <div className="flex items-baseline gap-4">
                      {/* Interval delta */}
                      <span
                        className={`font-mono text-zinc-400 text-[11px] ${
                          isFastest ? "text-emerald-400 font-medium" : isSlowest ? "text-rose-400 font-medium" : ""
                        }`}
                      >
                        +{formatSeconds(lap.lapTime)}
                      </span>
                      {/* Global accumulated runtime */}
                      <span className="font-mono text-zinc-200 text-xs tracking-tight font-medium">
                        {formatSeconds(lap.splitTime)}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Quick inline seconds formatting utility
function formatSeconds(totalMs: number): string {
  const secondsVal = (totalMs / 1000).toFixed(2);
  return `${secondsVal}s`;
}
