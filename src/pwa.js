// Chrome fires this event early, sometimes before React has started, so keep it here.
let prompt = null;
const listeners = new Set();
const set = (value) => { prompt = value; listeners.forEach((f) => f()); };

window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); set(e); });
window.addEventListener("appinstalled", () => set(null));

export const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f); };
export const getPrompt = () => prompt;
export const install = async () => {
  if (!prompt) return;
  prompt.prompt();
  await prompt.userChoice;
  set(null);
};
export const isInstalled = () => window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
