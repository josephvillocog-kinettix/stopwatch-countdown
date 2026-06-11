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
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("stopwatch");

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-between p-6 sm:p-8 md:p-12 font-sans overflow-hidden selection:bg-emerald-500/10 select-none">
      
      {/* Decorative top header glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-40 bg-zinc-900/30 rounded-full blur-[80px] pointer-events-none" />

      {/* Elegant Tab Pivot Switcher */}
      <div className="relative w-full py-4 z-12">
        <Tabs activeTab={activeTab} onChange={setActiveTab} />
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
              <StopwatchView />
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
              <CountdownView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Minimal Footer */}
      <footer className="relative w-full max-w-xl text-center text-[10px] font-display text-zinc-600 tracking-widest uppercase mt-4 pointer-events-none z-10">
        Kinettix Summer Surge @ 2026
      </footer>
    </div>
  );
}

