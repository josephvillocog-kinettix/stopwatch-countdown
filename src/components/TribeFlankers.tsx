import { motion } from "motion/react";
import { TRIBES, Tribe } from "./BackgroundManager";

interface TribeFlankersProps {
  selectedTribeId: string;
  onSelectTribe: (id: string) => void;
  isTimerRunning: boolean;
}

export default function TribeFlankers({ selectedTribeId, onSelectTribe, isTimerRunning }: TribeFlankersProps) {
  // Split into left (first 3) and right (last 3) for symmetrical desktop layout
  const leftTribes = TRIBES.slice(0, 3);
  const rightTribes = TRIBES.slice(3, 6);

  // Define custom dancing animations for each index
  const getDanceAnimation = (index: number, active: boolean) => {
    const factor = active ? 2 : 1; // Double intensity or speed when active
    const baseDuration = (active ? 0.9 : 2.4) + (index * 0.15);

    switch (index % 6) {
      case 0:
        // Bobbing & rolling sway (vertical dance)
        return {
          animate: {
            y: active ? [0, -18, 0, -10, 0] : [0, -5, 0],
            rotate: active ? [0, -12, 12, -8, 8, 0] : [0, -2, 2, 0],
          },
          transition: {
            duration: baseDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }
        };
      case 1:
        // Side-to-side sashay & scale bounce
        return {
          animate: {
            x: active ? [-12, 12, -6, 6, 0] : [-3, 3, -3],
            scale: active ? [1, 1.14, 0.94, 1.08, 1] : [1, 1.02, 1],
          },
          transition: {
            duration: baseDuration * 0.95,
            repeat: Infinity,
            ease: "easeInOut",
          }
        };
      case 2:
        // Energetic figure-8 wiggling
        return {
          animate: {
            y: active ? [0, -12, 12, -6, 0] : [0, -3, 3, 0],
            x: active ? [0, 8, -8, 4, 0] : [0, 2, -2, 0],
            rotate: active ? [-14, 14, -14] : [-3, 3, -3],
          },
          transition: {
            duration: baseDuration * 1.1,
            repeat: Infinity,
            ease: "easeInOut",
          }
        };
      case 3:
        // Pure heartbeat pulse + micro-elevation
        return {
          animate: {
            scale: active ? [1, 1.22, 0.94, 1.16, 1] : [1, 1.04, 1],
            y: active ? [0, -15, 0] : [0, -4, 0],
          },
          transition: {
            duration: baseDuration * 0.8,
            repeat: Infinity,
            ease: "easeInOut",
          }
        };
      case 4:
        // Fast diagonal tilt sway
        return {
          animate: {
            rotate: active ? [-16, 16, -16, 16, 0] : [-4, 4, -4],
            y: active ? [-10, 10, -5, 5, 0] : [-2, 2, -2],
          },
          transition: {
            duration: baseDuration * 0.75,
            repeat: Infinity,
            ease: "easeInOut",
          }
        };
      case 5:
      default:
        // Orbiting sine stretch
        return {
          animate: {
            y: active ? [-14, 14, -14] : [-4, 4, -4],
            x: active ? [6, -6, 6] : [2, -2, 2],
            rotate: active ? [8, -8, 8] : [2, -2, 2],
          },
          transition: {
            duration: baseDuration * 1.05,
            repeat: Infinity,
            ease: "easeInOut",
          }
        };
    }
  };

  const renderTribeCard = (tribe: Tribe, index: number) => {
    const isSelected = tribe.id === selectedTribeId;
    const dance = getDanceAnimation(index, isTimerRunning);

    return (
      <motion.button
        key={tribe.id}
        id={`tribe-card-${tribe.id}`}
        onClick={() => onSelectTribe(tribe.id)}
        variants={{
          hover: { scale: 1.08, zIndex: 30 }
        }}
        whileHover="hover"
        whileTap={{ scale: 0.95 }}
        animate={dance.animate}
        transition={dance.transition}
        className={`relative w-28 sm:w-32 p-3 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 border backdrop-blur-md select-none group ${
          isSelected
            ? "bg-zinc-900 border-amber-500/80 shadow-[0_0_20px_rgba(245,158,11,0.25)] text-white"
            : "bg-zinc-950/80 border-zinc-800/50 text-zinc-400 hover:text-white hover:border-zinc-700/80 hover:shadow-[0_0_15px_rgba(255,255,255,0.02)]"
        }`}
      >
        {/* Intense active color glowing background layer */}
        {isSelected && (
          <div 
            className="absolute inset-0 rounded-2xl pointer-events-none filter blur-[14px] opacity-35 transition-all duration-300 -z-10"
            style={{ backgroundColor: tribe.glowColor }}
          />
        )}

        {/* Fully Opaque Tribe Logo */}
        <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center mb-1.5 pointer-events-none">
          <img
            src={tribe.image}
            alt={tribe.name}
            className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] transition-transform group-hover:scale-105 duration-300"
            style={{ 
              opacity: 1.0, // Fully opaque as requested
            }}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Tribe Title */}
        <span className="font-display font-medium text-[10px] sm:text-xs tracking-wider uppercase block">
          {tribe.name}
        </span>
        
        {/* Dynamic State tag */}
        <span className="text-[7.5px] font-mono tracking-widest text-zinc-500 uppercase mt-0.5 whitespace-nowrap block opacity-85 group-hover:opacity-100 transition-opacity">
          {isSelected ? "Active Theme" : "Activate"}
        </span>

        {/* Accent dot indicator */}
        {isSelected && (
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-500 flex items-center justify-center border border-zinc-950">
            <div className="w-1.5 h-1.5 bg-zinc-950 rounded-full animate-ping absolute" />
            <div className="w-1.5 h-1.5 bg-zinc-950 rounded-full relative" />
          </div>
        )}
      </motion.button>
    );
  };

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 py-2 z-20">
      
      {/* 
        Symmetrical Mobile/Tablet Layout:
        On mobile/tablet we show all 6 in a single flexible, wrap-friendly, highly responsive grid.
      */}
      <div className="lg:hidden w-full flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-2 mb-4">
        {TRIBES.map((t, idx) => renderTribeCard(t, idx))}
      </div>

      {/* 
        Symmetrical Desktop view:
        Flanks the timer perfectly snug on the left and right!
      */}
      <div className="hidden lg:block">
        {/* Left Hand Column Flank */}
        <div className="absolute right-full mr-6 xl:mr-12 top-1/2 -translate-y-1/2 flex flex-col gap-5 items-center justify-center z-20">
          {leftTribes.map((t, idx) => renderTribeCard(t, idx))}
        </div>

        {/* Right Hand Column Flank */}
        <div className="absolute left-full ml-6 xl:ml-12 top-1/2 -translate-y-1/2 flex flex-col gap-5 items-center justify-center z-20">
          {rightTribes.map((t, idx) => renderTribeCard(t, idx + 3))}
        </div>
      </div>
    </div>
  );
}
