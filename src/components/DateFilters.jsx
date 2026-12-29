import { input } from "../data/constants";
import { useApp } from "../context/AppContext";

export default function DateFilters() {
  const { range, setRange, from, setFrom, to, setTo } = useApp();
  return (
    <div className="flex flex-wrap gap-2">
      {["Today", "This week", "This month", "Last month", "Custom"].map((r) => <button key={r} onClick={() => setRange(r)} className={"rounded-full border px-3 py-2 text-sm " + (range === r ? "border-emerald-700 bg-emerald-700 text-white" : "border-slate-300 bg-white")}>{r}</button>)}
      {range === "Custom" && [[from, setFrom], [to, setTo]].map(([v, s], i) => <input key={i} type="date" aria-label={i ? "To date" : "From date"} value={v} onChange={(e) => s(e.target.value)} className="rounded-lg border border-slate-300 px-2" />)}
    </div>
  );
}
