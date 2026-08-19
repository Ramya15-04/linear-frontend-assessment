import { useCallback, useState } from "react";
import { useKonamiCode } from "../hooks/useKonamiCode";

export default function MeasurementMode() {
  const [active, setActive] = useState(false);

  const toggle = useCallback(() => setActive((v) => !v), []);
  useKonamiCode(toggle);

  if (!active) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] blueprint-grid-major"
      />
      <div className="fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-md border border-signal/60 bg-void px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-signal shadow-2xl shadow-black/40">
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
        Measurement mode — rev found
        <button
          type="button"
          onClick={() => setActive(false)}
          className="ml-2 text-mute2 hover:text-bone"
          aria-label="Close measurement mode"
        >
          ×
        </button>
      </div>
    </>
  );
}
