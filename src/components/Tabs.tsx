import { motion } from "motion/react";
import { Timer, Hourglass } from "lucide-react";

export type TabType = "stopwatch" | "countdown";

interface TabsProps {
  activeTab: TabType;
  onChange: (tab: TabType) => void;
}

export default function Tabs({ activeTab, onChange }: TabsProps) {
  const tabs = [
    { id: "stopwatch" as const, label: "Stopwatch", icon: Timer },
    { id: "countdown" as const, label: "Countdown", icon: Hourglass },
  ];

  return (
    <div className="relative flex p-1 rounded-full bg-zinc-900 border border-zinc-900/50 max-w-[280px] w-full mx-auto shadow-inner">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            id={`tab-select-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={`relative flex-1 py-2 text-xs font-display font-medium rounded-full flex items-center justify-center gap-1.5 transition-colors duration-200 z-10 select-none group cursor-pointer ${
              isActive ? "text-zinc-950 font-semibold" : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {/* Sliding background highlight pill utilizing motion/react layout animations */}
            {isActive && (
              <motion.div
                layoutId="active-tab-indicator"
                className="absolute inset-0 rounded-full bg-white shadow-md z-[-1]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            
            <Icon className={`w-3.5 h-3.5 ${isActive ? "text-zinc-950 stroke-[2]" : "text-zinc-500 group-hover:text-zinc-300 stroke-[1.5]"}`} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
