import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Ember {
  id: number;
  x: number;          // Left position percentage
  size: number;       // Diameter in pixels
  duration: number;   // Floating speed/duration in seconds
  drift: number;      // Side-to-side oscillation pixel offset
  scale: number;      // Scaling factor
}

interface EmberShowerProps {
  active: boolean;    // Whether to continuously emit embers
}

export default function EmberShower({ active }: EmberShowerProps) {
  const [embers, setEmbers] = useState<Ember[]>([]);

  useEffect(() => {
    if (!active) {
      setEmbers([]);
      return;
    }

    let idCounter = 0;
    const interval = setInterval(() => {
      // Spawn 1 to 2 new embers every 250ms for a rich but lightweight flow
      const count = Math.random() > 0.4 ? 2 : 1;
      const newEmbers: Ember[] = [];

      for (let i = 0; i < count; i++) {
        idCounter++;
        newEmbers.push({
          id: idCounter,
          x: Math.random() * 90 + 5, // Keep slightly inset from absolute edges
          size: Math.random() * 5 + 3, // 3px to 8px
          duration: Math.random() * 3.5 + 2.5, // 2.5 to 6 seconds
          drift: Math.random() * 70 - 35, // Side swaying drift
          scale: Math.random() * 0.5 + 0.7,
        });
      }

      setEmbers((prev) => {
        // Strict cap of 40 active sparks to maintain smooth 60fps on mobile/sub-optimal devices
        const combined = [...prev, ...newEmbers];
        if (combined.length > 40) {
          return combined.slice(combined.length - 40);
        }
        return combined;
      });
    }, 250);

    return () => {
      clearInterval(interval);
    };
  }, [active]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 rounded-full select-none">
      {/* Dark warm ambient overlay gradient at the bottom base of the chamber */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-orange-950/20 to-transparent pointer-events-none"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active &&
          embers.map((ember) => (
            <motion.div
              key={ember.id}
              initial={{
                opacity: 0,
                y: 0,
                x: 0,
                scale: ember.scale,
              }}
              animate={{
                opacity: [0, 1, 0.8, 0],
                y: -420, // Float up by 420px to scale higher than largest display
                x: ember.drift, // Drift sideways gently
                scale: [ember.scale, ember.scale * 1.5, 0.3],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: ember.duration,
                ease: "linear",
              }}
              className="absolute pointer-events-none"
              style={{
                left: `${ember.x}%`,
                bottom: "-12px",
                width: ember.size,
                height: ember.size,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(251,146,60,1) 0%, rgba(234,88,12,0.85) 45%, rgba(220,38,38,0) 100%)",
                boxShadow: "0 0 8px 2px rgba(251, 146, 60, 0.7), 0 0 14px 4px rgba(234, 88, 12, 0.3)",
              }}
            />
          ))}
      </AnimatePresence>
    </div>
  );
}
