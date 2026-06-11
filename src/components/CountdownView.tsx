import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX, AlertOctagon, Sparkles, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { startRepeatingAlert, stopRepeatingAlert } from "../utils/audio";
import EmberShower from "./EmberShower";

interface CountdownViewProps {
  onRunningChange?: (running: boolean) => void;
}

export default function CountdownView({ onRunningChange }: CountdownViewProps) {
  const [inputSeconds, setInputSeconds] = useState<number>(60); // Default to 60s (1 min)
  const [remainingTime, setRemainingTime] = useState<number>(60000); // milliseconds
  const [initialDuration, setInitialDuration] = useState<number>(60000); // milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [isAlerting, setIsAlerting] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (onRunningChange) {
      onRunningChange(isRunning);
    }
  }, [isRunning, onRunningChange]);

  const timerRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);

  // Sync remaining time with input when not running
  useEffect(() => {
    if (!isRunning && !isAlerting) {
      const ms = Math.max(0, inputSeconds * 1000);
      setRemainingTime(ms);
      setInitialDuration(ms);
    }
  }, [inputSeconds, isRunning, isAlerting]);

  useEffect(() => {
    if (isRunning) {
      // Calculate specific target completion time to prevent typical Javascript drift
      targetTimeRef.current = Date.now() + remainingTime;
      
      timerRef.current = window.setInterval(() => {
        const remaining = Math.max(0, targetTimeRef.current - Date.now());
        setRemainingTime(remaining);

        if (remaining <= 0) {
          handleTimerComplete();
        }
      }, 50); // Fast interval updates
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRunning]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    setRemainingTime(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    // Trigger alarm state
    setIsAlerting(true);
    if (!isMuted) {
      startRepeatingAlert(() => {
        // Option to trigger vibration or pulse
      });
    }
  };

  const handleStartStop = () => {
    // If the input is empty or 0, alert or ignore
    if (remainingTime <= 0) {
      // Auto-revert if they start at 0
      setRemainingTime(inputSeconds * 1000);
      return;
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsAlerting(false);
    stopRepeatingAlert();
    setRemainingTime(inputSeconds * 1000);
  };

  const handleDismissAlarm = () => {
    setIsAlerting(false);
    stopRepeatingAlert();
    setRemainingTime(inputSeconds * 1000);
  };

  // Preset addition buttons
  const addPresetTime = (secondsToAdd: number) => {
    if (isRunning) {
      // Add dynamically in real time
      const nextRemaining = remainingTime + secondsToAdd * 1000;
      setRemainingTime(nextRemaining);
      setInitialDuration(prev => prev + secondsToAdd * 1000);
      targetTimeRef.current = Date.now() + nextRemaining;
    } else {
      setInputSeconds(prev => Math.max(1, prev + secondsToAdd));
    }
  };

  const handleInputChange = (val: string) => {
    const numeric = parseInt(val.replace(/[^0-9]/g, ""), 10);
    if (!isNaN(numeric)) {
      setInputSeconds(Math.min(99999, Math.max(1, numeric)));
    } else {
      setInputSeconds(0);
    }
  };

  // Convert remaining ms into human-readable segmented parts
  const formatTimeParts = (totalMs: number) => {
    const totalSeconds = Math.ceil(totalMs / 1000);
    const sec = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const min = totalMinutes % 60;
    const hr = Math.floor(totalMinutes / 60);

    const pad = (num: number) => num.toString().padStart(2, "0");

    return {
      hours: hr > 0 ? pad(hr) : null,
      minutes: pad(min),
      seconds: pad(sec),
    };
  };

  const remainingSeconds = Math.ceil(remainingTime / 1000);

  // Calculate remaining percentage for radial rings
  const percentRemaining = initialDuration > 0 ? (remainingTime / initialDuration) * 100 : 100;
  
  // Custom circular offset for SVG progress ring
  const strokeDashoffset = 282.6 - (282.6 * percentRemaining) / 100;

  return (
    <div className="flex flex-col items-center justify-between flex-1 w-full max-w-xl mx-auto py-2">
      {/* Visual Progress ring and Huge Ticking Numbers */}
      <div className="relative flex flex-col items-center justify-center w-full aspect-square max-w-[280px] sm:max-w-[340px] md:max-w-[380px] my-auto">
        {/* Floating Embers animation layer while ticking */}
        <EmberShower active={isRunning} />

        {/* SVG Progress Ring */}
        <svg className="absolute inset-0 w-full h-full rotate-270 transform" viewBox="0 0 100 100">
          {/* Background track */}
          <circle
            cx="50"
            cy="50"
            r="45"
            className="stroke-zinc-950 fill-none"
            strokeWidth="0.75"
          />
          {/* Animated active track */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            className={`fill-none ${isAlerting ? "stroke-amber-500" : isRunning ? "stroke-emerald-400" : "stroke-zinc-800"}`}
            strokeWidth="1.25"
            strokeDasharray="282.6"
            animate={{ strokeDashoffset }}
            transition={{ type: "tween", ease: "linear", duration: 0.05 }}
            strokeLinecap="round"
          />
        </svg>

        {/* Alarm pulsing glow */}
        <AnimatePresence>
          {isAlerting && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.1, 0.4, 0.1],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-amber-500/20 filter blur-xl"
            />
          )}
        </AnimatePresence>

        {/* Huge Display Values */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
          <AnimatePresence mode="wait">
            {isAlerting ? (
              <motion.div
                key="alert"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="flex flex-col items-center"
              >
                <motion.div
                  animate={{ rotate: [0, -3, 3, -3, 3, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1 }}
                >
                  <img
                    src="/assets/Asset_13.png"
                    alt="Time's Up"
                    className="w-16 h-16 object-contain mb-2 drop-shadow-[0_0_12px_rgba(251,146,60,0.4)]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <span className="text-3xl font-display font-medium tracking-wide text-amber-300">Time's Up!</span>
                <span className="text-[10px] tracking-widest text-zinc-500 uppercase mt-1">Countdown Complete</span>
              </motion.div>
            ) : (
              <motion.div
                key="timer"
                className="flex flex-col items-center"
              >
                <div 
                  id="countdown-display"
                  className="flex items-baseline font-mono select-none tracking-tight"
                >
                  <span className="text-7xl sm:text-8xl md:text-9xl text-zinc-100 font-extralight tracking-tighter">
                    {remainingSeconds}
                  </span>
                  <span className="text-4xl sm:text-5xl md:text-6xl text-zinc-500 font-light ml-2 pointer-events-none">s</span>
                </div>
                <span className="text-[10px] tracking-[0.25em] font-display text-zinc-500 uppercase mt-2">
                  {isRunning ? "Ticking" : "Countdown"}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Input panel & Custom controls (Visible during setup/pause or embedded cleanly) */}
      <div className="w-full flex flex-col items-center gap-4 mt-2 mb-4 self-stretch">
        <AnimatePresence mode="wait">
          {!isRunning && !isAlerting ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full flex flex-col items-center gap-4"
            >
              {/* Elegant numerical input row carefully styled in premium dark mode */}
              <div className="flex items-center gap-3 bg-zinc-900/40 border border-zinc-900 p-2 px-4 rounded-2xl w-full max-w-[280px] shadow-sm">
                <button
                  id="countdown-decrement"
                  type="button"
                  onClick={() => setInputSeconds(prev => Math.max(1, prev - 10))}
                  aria-label="Subtract 10 seconds"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-50 hover:border-zinc-700 active:scale-90 transition-all cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                
                <div className="flex-1 flex flex-col items-center justify-center min-w-[100px]">
                  <input
                    id="countdown-seconds-input"
                    type="text"
                    pattern="[0-9]*"
                    inputMode="numeric"
                    value={inputSeconds || ""}
                    onChange={(e) => handleInputChange(e.target.value)}
                    placeholder="0"
                    className="w-full bg-transparent text-zinc-100 text-center text-2xl font-mono focus:outline-none placeholder-zinc-700 font-light"
                  />
                  <span className="text-[9px] font-display uppercase tracking-widest text-zinc-500 -mt-0.5 pointer-events-none">
                    Seconds
                  </span>
                </div>

                <button
                  id="countdown-increment"
                  type="button"
                  onClick={() => setInputSeconds(prev => Math.min(99999, prev + 10))}
                  aria-label="Add 10 seconds"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-50 hover:border-zinc-700 active:scale-90 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Instant predefined Picker Chips */}
              <div className="flex flex-wrap items-center justify-center gap-2 max-w-sm px-2">
                {[
                  { label: "+15s", val: 15 },
                  { label: "+30s", val: 30 },
                  { label: "+1m", val: 60 },
                  { label: "+5m", val: 300 },
                  { label: "+10m", val: 600 },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => addPresetTime(chip.val)}
                    className="h-8 px-3 rounded-full text-xs font-display text-zinc-400 border border-zinc-900 hover:text-zinc-50 hover:border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/60 active:scale-95 transition-all cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            /* While running or alerting, show the dynamic addition/mute buttons and current parameters nicely */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex justify-center items-center gap-3 pt-4"
            >
              {isAlerting ? (
                // Play audio/vibe details during alarm state
                <button
                  onClick={() => {
                    if (isMuted) {
                      setIsMuted(false);
                      startRepeatingAlert(() => {});
                    } else {
                      setIsMuted(true);
                      stopRepeatingAlert();
                    }
                  }}
                  className={`flex items-center gap-2 h-9 px-4 rounded-full border text-xs font-display uppercase tracking-wider transition-all duration-300 ${
                    isMuted
                      ? "border-zinc-800 bg-zinc-900/20 text-zinc-500"
                      : "border-amber-900/50 bg-amber-950/20 text-amber-400"
                  }`}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{isMuted ? "Muted" : "Sound On"}</span>
                </button>
              ) : (
                // Add seconds on the fly while running (+30s, +1m)
                <>
                  <button
                    onClick={() => addPresetTime(30)}
                    className="flex items-center gap-1.5 h-8 px-4 rounded-full border border-zinc-900 bg-zinc-900/20 hover:bg-zinc-900/50 hover:border-zinc-800 text-zinc-400 hover:text-zinc-50 text-[10px] font-display uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-zinc-500" />
                    <span>+30s</span>
                  </button>
                  <button
                    onClick={() => addPresetTime(60)}
                    className="flex items-center gap-1.5 h-8 px-4 rounded-full border border-zinc-900 bg-zinc-900/20 hover:bg-zinc-900/50 hover:border-zinc-800 text-zinc-400 hover:text-zinc-50 text-[10px] font-display uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-zinc-500" />
                    <span>+1m</span>
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Button Controls Below Input Row */}
      <div className="w-full flex justify-center items-center gap-6 mt-2 mb-6 px-4">
        {isAlerting ? (
          /* Large Full width dismiss alarm button */
          <motion.button
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            onClick={handleDismissAlarm}
            className="w-full max-w-[280px] h-14 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-display text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-amber-500/20 cursor-pointer active:scale-95"
          >
            Stop Alarm & Reset
          </motion.button>
        ) : (
          /* Normal Play/Pause/Reset actions */
          <>
            {/* Left Action (Reset) */}
            <button
              id="countdown-btn-secondary"
              onClick={handleReset}
              disabled={remainingTime === inputSeconds * 1000}
              className={`flex-1 max-w-[140px] h-12 rounded-full flex items-center justify-center gap-2 font-display text-xs tracking-wider uppercase transition-all duration-300 ${
                remainingTime === inputSeconds * 1000
                  ? "bg-zinc-950 text-zinc-800 border border-zinc-900 cursor-not-allowed"
                  : "bg-zinc-900 text-zinc-300 hover:text-zinc-50 border border-zinc-800 hover:border-zinc-700 active:scale-95 cursor-pointer"
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5 text-zinc-400" />
              <span>Reset</span>
            </button>

            {/* Master Start/Stop Toggle (Below) */}
            <button
              id="countdown-btn-primary"
              onClick={handleStartStop}
              disabled={inputSeconds <= 0}
              className={`flex-1 max-w-[160px] h-14 rounded-full flex items-center justify-center gap-2 font-display text-sm font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer active:scale-95 shadow-lg ${
                inputSeconds <= 0
                  ? "bg-zinc-900 text-zinc-600 border border-zinc-850 cursor-not-allowed shadow-none"
                  : isRunning
                  ? "bg-rose-950/40 text-rose-300 hover:bg-rose-950/60 border border-rose-800/40 hover:border-rose-700/60 shadow-rose-950/10"
                  : "bg-zinc-50 text-zinc-950 hover:bg-zinc-200 shadow-zinc-900/30"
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
          </>
        )}
      </div>
    </div>
  );
}
