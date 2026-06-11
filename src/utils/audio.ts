/**
 * Synthesizes a high-quality modern alert chime using Web Audio API.
 * Bypasses network requests and ensures zero external dependencies.
 */

let audioContext: AudioContext | null = null;
let alertInterval: any = null;

export function playChime() {
  if (typeof window === 'undefined') return;

  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioContext || audioContext.state === 'closed') {
      audioContext = new AudioContextClass();
    }

    const ctx = audioContext;

    // Gently resume context if it was suspended (browser autoplay policy)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const playTone = (frequency: number, startTime: number, duration: number, volume: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, startTime);

      // Smooth attack and decay
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    // Beautiful minimalist sound: Arpeggio of sweet notes
    const now = ctx.currentTime;
    playTone(523.25, now, 0.3, 0.15);        // C5
    playTone(659.25, now + 0.12, 0.3, 0.15);   // E5
    playTone(783.99, now + 0.24, 0.3, 0.15);   // G5
    playTone(1046.50, now + 0.36, 0.5, 0.2);   // C6
  } catch (error) {
    console.warn('Web Audio API chime could not play:', error);
  }
}

/**
 * Starts a repeating chime to signal timer completion until dismissed.
 */
export function startRepeatingAlert(onPlay: () => void) {
  // Play immediately
  playChime();
  onPlay();

  // Repeat every 1.5 seconds
  if (alertInterval) clearInterval(alertInterval);
  alertInterval = setInterval(() => {
    playChime();
    onPlay();
  }, 1500);
}

/**
 * Stops the repeating chime alert.
 */
export function stopRepeatingAlert() {
  if (alertInterval) {
    clearInterval(alertInterval);
    alertInterval = null;
  }
}
