import { useEffect, useState } from "react";

const PREFIX = "rupee-ledger:";

// All saved data goes through here: localStorage in this browser.
export default function usePersistentState(key, initial) {
  const [start] = useState(() => {
    try {
      const saved = localStorage.getItem(PREFIX + key);
      return { value: saved === null ? initial : JSON.parse(saved), ok: true };
    } catch {
      alert("Saved data for " + key + " could not be read. It has been left untouched.");
      return { value: initial, ok: false };
    }
  });
  const [value, setValue] = useState(start.value);

  useEffect(() => {
    // Never write over data we failed to read.
    if (!start.ok) return;
    try {
      const text = JSON.stringify(value);
      if (localStorage.getItem(PREFIX + key) !== text) localStorage.setItem(PREFIX + key, text);
    } catch {
      alert("NOT SAVED. Download a backup from Settings now.");
    }
  }, [key, value, start]);

  // Keep other open tabs in step, so an old tab cannot overwrite newer entries.
  useEffect(() => {
    if (key === "page" || key === "draft") return;
    const sync = (e) => {
      if (e.key === PREFIX + key && e.newValue !== null) setValue(JSON.parse(e.newValue));
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key]);

  return [value, setValue];
}
