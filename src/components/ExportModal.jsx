import { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { input } from "../data/constants";
import { TODAY, iso } from "../utils/date";

const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };

export default function ExportModal({ onClose }) {
  const { tx, cats, limits, balance, goals, subs } = useApp();
  const [range, setRange] = useState("All");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const from = { All: "0000-01-01", "30 days": daysAgo(29), "90 days": daysAgo(89), Custom: start }[range];
  const to = range === "Custom" ? end : range === "All" ? "9999-12-31" : TODAY;
  const invalid = range === "Custom" && (!start || !end || start > end);
  const rows = invalid ? [] : tx.filter((t) => t.date >= from && t.date <= to);
  const filename = "rupee-ledger-" + (range === "Custom" ? start + "-to-" + end : TODAY) + ".xlsx";

  const build = async () => {
    const { buildWorkbook } = await import("../utils/excel");
    return buildWorkbook({ tx: rows, cats, limits, balance, goals, subs, range }).xlsx.writeBuffer();
  };

  const run = async (action) => {
    setBusy(true);
    setMessage("");
    try {
      const bytes = new Uint8Array(await build());
      if (action === "download") {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
        a.download = filename;
        a.click();
        setMessage("Download started.");
      } else {
        let binary = "";
        for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
        const reply = await fetch("/api/send-export", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, filename, content: btoa(binary) }),
        });
        const result = await reply.json().catch(() => ({ error: "Email works only on your Vercel site." }));
        setMessage(reply.ok ? "Email sent. Check your inbox and spam folder." : result.error || "Email failed.");
      }
    } catch {
      setMessage("Export failed. Please try again.");
    }
    setBusy(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Export to Excel" className="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <h2 className="text-lg font-bold">Export to Excel</h2>
          <button aria-label="Close" onClick={onClose}><X size={22} /></button>
        </div>
        <div className="space-y-4 p-5">
          <p className="text-sm text-slate-600">Download it to your device, or have a copy emailed to you.</p>
          <div>
            <div className="mb-2 text-sm font-semibold">Transactions from</div>
            <div className="flex flex-wrap gap-2">
              {["All", "30 days", "90 days", "Custom"].map((r) => (
                <button key={r} onClick={() => setRange(r)} className={"rounded-full px-4 py-2 text-sm font-semibold " + (range === r ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600")}>{r}</button>
              ))}
            </div>
          </div>
          {range === "Custom" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-sm text-slate-500">Start date<input type="date" className={input} value={start} max={end || undefined} onChange={(e) => setStart(e.target.value)} /></label>
              <label className="text-sm text-slate-500">End date<input type="date" className={input} value={end} min={start || undefined} onChange={(e) => setEnd(e.target.value)} /></label>
            </div>
          )}
          <div className="text-sm text-slate-600">
            <div className="font-semibold text-slate-900">Export includes</div>
            <p>Date, time, title, category, payment method and amount</p>
            <p>Monthly and category summaries</p>
            <p>Budgets, savings goals, recurring bills and balance</p>
          </div>
          <p className="text-sm font-medium">{invalid ? "Choose a start and end date." : rows.length + " transactions selected"}</p>
          <label className="block text-sm text-slate-500">Email code (only for email)<input type="password" className={input} value={code} onChange={(e) => setCode(e.target.value)} /></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <button disabled={busy || invalid} onClick={() => run("download")} className="rounded-lg bg-emerald-700 py-3 font-semibold text-white disabled:opacity-50">Download (.xlsx)</button>
            <button disabled={busy || invalid || !code} onClick={() => run("email")} className="rounded-lg border border-slate-300 py-3 font-semibold text-blue-800 disabled:opacity-50">Email me a copy</button>
          </div>
          <p aria-live="polite" className="text-sm text-slate-700">{busy ? "Working..." : message}</p>
        </div>
      </div>
    </div>
  );
}
