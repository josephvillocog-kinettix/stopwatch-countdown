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

export const ALL_TRIBE: Tribe = {
  id: "all",
  name: "All Tribes",
  image: "/tribes/guardians.png",
  color: "amber",
  glowColor: "rgba(245, 158, 11, 0.45)",
  ambientText: "ALL TRIBES UNITED IN THE SURGE SURPLUS",
};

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

  const activeTribe = selectedTribeId === "all" ? ALL_TRIBE : (TRIBES.find((t) => t.id === selectedTribeId) || TRIBES[0]);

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
      {/* 1. Backdrop Emblem Animation Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center select-none">
        {/* Orange Beach Sunset Tropical Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3a1503] via-[#200902] to-[#0a0301] -z-10" />

        {/* Hot Orange Sun Setting at the Horizon */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[35vh] bg-gradient-to-t from-orange-500/25 via-amber-500/5 to-transparent rounded-t-[100%] blur-3xl pointer-events-none -z-10" />

        {/* Bright Beach Sun Flare Core */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.25, 0.4, 0.25],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-orange-500/40 via-amber-400/20 to-orange-600/10 filter blur-[85px] -z-10"
        />

        {/* Dynamic Warm Beach Sparkling Sand & Water Ripple light spots */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(249,115,22,0.06),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(217,119,6,0.05),transparent_40%)] pointer-events-none -z-10" />

        {/* Gentle Slow Rolling Stylized Beach Waves */}
        <div className="absolute bottom-0 inset-x-0 h-28 opacity-15 pointer-events-none -z-10 select-none">
          <svg className="absolute bottom-0 w-full h-full text-orange-400 fill-current" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0,224L120,218.7C240,213,480,203,720,213.3C960,224,1200,256,1320,272L1440,288L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"></path>
          </svg>
          <svg className="absolute bottom-0 w-full h-4/5 text-amber-500 fill-current opacity-80" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path d="M0,256L120,245.3C240,235,480,213,720,224C960,235,1200,277,1320,298.7L1440,320L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"></path>
          </svg>
        </div>

        {/* Top left corner elegant subtle palm leaf silhouette */}
        <div className="absolute top-0 left-0 w-72 h-72 opacity-[0.06] text-orange-400 fill-current pointer-events-none -z-10">
          <svg viewBox="0 0 100 100" className="w-full h-full rotate-45 scale-125 transform origin-top-left">
            <path d="M10,10 Q25,35 60,45 M45,40 Q38,48 20,52 M40,35 Q30,42 12,42 M10,10 Q35,25 45,60 M40,45 Q48,38 52,20 M35,40 Q42,30 42,12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M0 0 L20 35 L45 55 L25 65 L12 45 Z" fill="currentColor" opacity="0.3" />
            <path d="M0 0 L35 20 L55 45 L65 25 L45 12 Z" fill="currentColor" opacity="0.3" />
          </svg>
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
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50">
        <div className="relative">
          <button
            id="tribe-selector-trigger"
            onClick={() => setShowSelector(!showSelector)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 text-xs text-zinc-300 hover:text-white cursor-pointer shadow-md select-none group whitespace-nowrap"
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
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-52 bg-zinc-950/95 border border-zinc-900 p-1.5 rounded-2xl shadow-xl z-50 backdrop-blur-md"
                >
                  <div className="px-2 py-1.5 border-b border-zinc-900/50 mb-1">
                    <span className="text-[9px] font-display uppercase tracking-widest text-zinc-500">
                      Select primary Tribe
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    {/* All Tribes premium selector */}
                    <button
                      onClick={() => {
                        onSelectTribe("all");
                        setShowSelector(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        selectedTribeId === "all"
                          ? "bg-zinc-900 text-white font-medium"
                          : "text-zinc-400 hover:text-white hover:bg-zinc-900/40"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-400" />
                        <span className="font-display">All Tribes</span>
                      </div>
                      {selectedTribeId === "all" && (
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      )}
                    </button>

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
