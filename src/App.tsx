/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Tabs, { TabType } from "./components/Tabs";
import StopwatchView from "./components/StopwatchView";
import CountdownView from "./components/CountdownView";
import BackgroundManager, { Tribe } from "./components/BackgroundManager";
import TribeFlankers from "./components/TribeFlankers";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("stopwatch");
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [activeTribe, setActiveTribe] = useState<Tribe | null>(null);
  
  const [selectedTribeId, setSelectedTribeId] = useState<string>(() => {
    return localStorage.getItem("kinettix-active-tribe") || "guardians";
  });

  // Handle active tab change to reset active status temporarily
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setIsTimerActive(false);
  };

  return (
    <div className="min-h-screen bg-transparent text-zinc-100 flex flex-col items-center justify-between p-6 sm:p-8 md:p-12 font-sans overflow-hidden selection:bg-orange-600/20 select-none relative">
      
      {/* Decorative top header glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-40 bg-zinc-900/30 rounded-full blur-[80px] pointer-events-none" />

      {/* Dynamic Tribe Background & Selector Layer */}
      <BackgroundManager
        onTribeChange={(t) => setActiveTribe(t)}
        isTimerRunning={isTimerActive}
        selectedTribeId={selectedTribeId}
        onSelectTribe={setSelectedTribeId}
      />

      {/* Elegant Tab Pivot Switcher */}
      <div className="relative w-full py-4 z-12">
        <Tabs activeTab={activeTab} onChange={handleTabChange} />
      </div>

      {/* Main Feature Display Block */}
      <main className="relative flex-1 w-full max-w-xl flex flex-col items-center justify-center z-10">
        <AnimatePresence mode="wait">
          {activeTab === "stopwatch" ? (
            <motion.div
              key="stopwatch-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="w-full flex-1 flex flex-col"
            >
              <StopwatchView onRunningChange={setIsTimerActive} />
            </motion.div>
          ) : (
            <motion.div
              key="countdown-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="w-full flex-1 flex flex-col"
            >
              <CountdownView onRunningChange={setIsTimerActive} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Side flanking opaque dancing tribe panels */}
        <TribeFlankers
          selectedTribeId={selectedTribeId}
          onSelectTribe={setSelectedTribeId}
          isTimerRunning={isTimerActive}
        />
      </main>

      {/* Minimal Footer */}
      <footer className="relative w-full max-w-xl text-center text-[10px] font-display text-zinc-600 tracking-widest uppercase mt-4 pointer-events-none z-10">
        Kinettix Summer Surge @ 2026
      </footer>
    </div>
  );
}

