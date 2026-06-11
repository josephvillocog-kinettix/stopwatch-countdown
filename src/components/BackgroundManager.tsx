import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Sparkles, ChevronRight } from "lucide-react";

export interface Tribe {
  id: string;
  name: string;
  image: string;
  color: string;       // Hex or Tailwind class
  glowColor: string;   // Shadow color
  ambientText: string; // Encouraging surge slogan
}

export const TRIBES: Tribe[] = [
  {
    id: "guardians",
    name: "Guardians",
    image: "/tribes/guardians.png",
    color: "emerald",
    glowColor: "rgba(16, 185, 129, 0.2)",
    ambientText: "PROTECT THE SURGE SURPLUS",
  },
  {
    id: "keepers",
    name: "Keepers",
    image: "/tribes/keepers.png",
    color: "sky",
    glowColor: "rgba(14, 165, 233, 0.2)",
    ambientText: "HOLD THE LINE, CHERISH LIFE",
  },
  {
    id: "pathfinders",
    name: "Pathfinders",
    image: "/tribes/pathfinders.png",
    color: "amber",
    glowColor: "rgba(245, 158, 11, 0.2)",
    ambientText: "CHARTING UNCHARTED TERRITORIES",
  },
  {
    id: "raiders",
    name: "Raiders",
    image: "/tribes/raiders.png",
    color: "rose",
    glowColor: "rgba(244, 63, 94, 0.2)",
    ambientText: "STRIKE FAST, LEAVE NO TRACE",
  },
  {
    id: "stormbreakers",
    name: "Stormbreakers",
    image: "/tribes/stormbreakers.png",
    color: "violet",
    glowColor: "rgba(139, 92, 246, 0.2)",
    ambientText: "CONQUER THE THUNDER SPIRIT",
  },
  {
    id: "voyagers",
    name: "Voyagers",
    image: "/tribes/voyagers.png",
    color: "pink",
    glowColor: "rgba(236, 72, 153, 0.2)",
    ambientText: "SAILING THE REVENUE OCEAN",
  },
];

interface BackgroundManagerProps {
  onTribeChange: (tribe: Tribe) => void;
  isTimerRunning: boolean;
  selectedTribeId: string;
  onSelectTribe: (id: string) => void;
}

export default function BackgroundManager({ 
  onTribeChange, 
  isTimerRunning,
  selectedTribeId,
  onSelectTribe
}: BackgroundManagerProps) {
  const [showSelector, setShowSelector] = useState(false);

  const activeTribe = TRIBES.find((t) => t.id === selectedTribeId) || TRIBES[0];

  useEffect(() => {
    onTribeChange(activeTribe);
    localStorage.setItem("kinettix-active-tribe", activeTribe.id);
  }, [selectedTribeId, activeTribe, onTribeChange]);

  // Let's create floating micro-emblems that drift upwards when timer runs, randomly choosing amongst all 6 tribes!
  const [particles, setParticles] = useState<{ id: number; left: number; speed: number; size: number; image: string }[]>([]);

  useEffect(() => {
    if (!isTimerRunning) {
      setParticles([]);
      return;
    }

    // Generate drift items
    const interval = setInterval(() => {
      // Pick a random tribe's image for the floating embers/particles
      const randomTribe = TRIBES[Math.floor(Math.random() * TRIBES.length)];
      
      setParticles((prev) => {
        const next = [...prev, {
          id: Math.random(),
          left: Math.random() * 85 + 7.5,
          speed: Math.random() * 6 + 5, // 5 to 11 seconds to complete
          size: Math.random() * 18 + 14, // Width in pixels
          image: randomTribe.image,
        }];
        if (next.length > 18) return next.slice(next.length - 18);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning]);

  return (
    <>
      {/* 1. Backdrop Emblem Animation Layer: Orbiting all 6 Tribes simultaneously */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center select-none">
        
        {/* Large, slow rotating ambient back-glow behind the main screen space */}
        <motion.div
          animate={{
            scale: [0.9, 1.1, 0.9],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute w-96 h-96 rounded-full filter blur-[120px]"
          style={{ backgroundColor: activeTribe.glowColor }}
        />

        {/* Orbit of all 6 tribes in an elegant cosmic star constellation */}
        <div className="relative w-[340px] sm:w-[500px] md:w-[600px] h-[340px] sm:h-[500px] md:h-[600px] flex items-center justify-center">
          
          {/* Slower rotation ring containing all 6 emblems styled with low transparent watermarks */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: isTimerRunning ? 35 : 110, // Spin faster when timer is active!
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {TRIBES.map((tribe, index) => {
              // Distribute evenly symmetrically in 6 coordinate points
              const total = TRIBES.length;
              const angleDeg = (index * 360) / total;
              const radiusPercent = 42; // Distance from center
              
              const isSelected = tribe.id === selectedTribeId;

              return (
                <div
                  key={tribe.id}
                  className="absolute"
                  style={{
                    transform: `rotate(${angleDeg}deg) translateY(-${radiusPercent}%) rotate(-${angleDeg}deg)`,
                  }}
                >
                  <motion.div
                    // Individual float oscillations
                    animate={{
                      y: [-6, 6, -6],
                      scale: isSelected ? [1.1, 1.15, 1.1] : [0.95, 1.02, 0.95],
                    }}
                    transition={{
                      duration: 4 + (index % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex flex-col items-center justify-center transition-all duration-500"
                  >
                    <img
                      src={tribe.image}
                      alt={tribe.name}
                      style={{
                        borderColor: isSelected ? tribe.glowColor : "transparent",
                      }}
                      className={`w-14 sm:w-20 md:w-24 aspect-square object-contain transition-all duration-500 rounded-full p-1.5 ${
                        isSelected 
                          ? "opacity-[0.24] brightness-125 saturate-100 scale-110 drop-shadow-[0_0_15px_rgba(251,146,60,0.25)]" 
                          : "opacity-[0.06] brightness-75 saturate-50 hover:opacity-[0.12]"
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    {/* Tiny minimalist title tag below each watermark */}
                    <span 
                      className={`text-[8px] tracking-widest font-display uppercase mt-1 transition-opacity ${
                        isSelected ? "text-zinc-400 font-medium opacity-60" : "text-zinc-600 opacity-20"
                      }`}
                    >
                      {tribe.name}
                    </span>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>

          {/* Centered dominant soft glowing background circle */}
          <div className="absolute w-48 sm:w-64 h-48 sm:h-64 rounded-full border border-zinc-900/10 bg-zinc-950/20 backdrop-blur-[1px] pointer-events-none" />
        </div>

        {/* Floating Tribe Particles of ALL 6 tribal emblems rising from bottom up */}
        <AnimatePresence>
          {particles.map((p) => (
            <motion.img
              key={p.id}
              src={p.image}
              initial={{ opacity: 0, y: "110%", x: 0, rotate: 0 }}
              animate={{
                opacity: [0, 0.35, 0.15, 0],
                y: "-15%",
                x: [0, Math.random() * 80 - 40, Math.random() * -80 + 40],
                rotate: [0, 180, 360],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: p.speed, ease: "linear" }}
              className="absolute pointer-events-none filter saturate-[0.6] brightness-[1.1]"
              style={{
                left: `${p.left}%`,
                width: p.size,
                height: p.size,
                bottom: "-40px",
              }}
              referrerPolicy="no-referrer"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* 2. Floating Dropdown Selector Trigger */}
      <div className="absolute top-4 right-4 z-50">
        <div className="relative">
          <button
            onClick={() => setShowSelector(!showSelector)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 text-xs text-zinc-300 hover:text-white cursor-pointer shadow-md select-none group"
          >
            <Shield className="w-3.5 h-3.5 text-zinc-500 group-hover:text-amber-400 transition-colors" />
            <span className="font-display font-medium tracking-wide">
              {activeTribe.name}
            </span>
            <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${showSelector ? "rotate-90 text-zinc-300" : "text-zinc-500"}`} />
          </button>

          <AnimatePresence>
            {showSelector && (
              <>
                {/* Backdrop dismiss overlay */}
                <div 
                  className="fixed inset-0 z-40 transparent cursor-default"
                  onClick={() => setShowSelector(false)}
                />
                
                {/* Selector Dropdown list */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-52 bg-zinc-950/95 border border-zinc-900 p-1.5 rounded-2xl shadow-xl z-50 backdrop-blur-md"
                >
                  <div className="px-2 py-1.5 border-b border-zinc-900/50 mb-1">
                    <span className="text-[9px] font-display uppercase tracking-widest text-zinc-500">
                      Select primary Tribe
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    {TRIBES.map((tribe) => {
                      const isSelected = tribe.id === selectedTribeId;
                      return (
                        <button
                          key={tribe.id}
                          onClick={() => {
                            onSelectTribe(tribe.id);
                            setShowSelector(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                            isSelected
                              ? "bg-zinc-900 text-white font-medium"
                              : "text-zinc-400 hover:text-white hover:bg-zinc-900/40"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={tribe.image}
                              alt={tribe.name}
                              className="w-5 h-5 object-contain"
                              referrerPolicy="no-referrer"
                            />
                            <span className="font-display">{tribe.name}</span>
                          </div>
                          {isSelected && (
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Slogan details overlay subtle scrolling/pulsating text */}
      <div className="absolute top-18 left-1/2 -translate-x-1/2 tracking-[0.3em] font-display text-[9px] text-zinc-600/50 uppercase select-none pointer-events-none z-0 text-center w-full px-4 animate-pulse">
        ⚡ {activeTribe.ambientText} ⚡
      </div>
    </>
  );
}
