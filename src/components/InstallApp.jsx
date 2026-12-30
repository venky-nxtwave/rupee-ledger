import { useState, useSyncExternalStore } from "react";
import { Download, X } from "lucide-react";
import usePersistentState from "../hooks/usePersistentState";
import { getPrompt, install, isInstalled, isIOS, subscribe } from "../pwa";

export default function InstallApp({ dismissible }) {
  const prompt = useSyncExternalStore(subscribe, getPrompt, () => null);
  const [dismissed, setDismissed] = usePersistentState("installDismissed", false);
  const [help, setHelp] = useState(false);
  const ios = isIOS();

  if (isInstalled() || (dismissible && dismissed) || (!prompt && !ios)) return null;

  return (
    <div className="max-w-xl rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
      <div className="flex items-center gap-3">
        <Download size={20} className="shrink-0" />
        <span className="flex-1">Install Rupee Ledger to open it like an app.</span>
        <button className="rounded-lg bg-emerald-700 px-3 py-2 font-semibold text-white" onClick={() => (prompt ? install() : setHelp(!help))}>Install</button>
        {dismissible && <button aria-label="Dismiss" onClick={() => setDismissed(true)}><X size={18} /></button>}
      </div>
      {help && <p className="mt-2">On iPhone or iPad: tap the Share button in Safari, then “Add to Home Screen”, then “Add”.</p>}
    </div>
  );
}
