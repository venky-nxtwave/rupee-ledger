import { ChevronLeft, ChevronRight } from "lucide-react";
import { TODAY, Y, M, iso, MONTHS } from "../utils/date";
import { inr, dmy, sum } from "../utils/finance";
import { input } from "../data/constants";
import Card from "../components/Card";
import TransactionRows from "../components/TransactionRows";
import { useApp } from "../context/AppContext";

export default function CalendarView() {
  const { tx, day, setDay, view, setView, showMonth } = useApp();
      const y = view.getFullYear(), m = view.getMonth(), prefix = iso(view).slice(0, 7);
      const entries = tx.filter((t) => t.type === "expense" && t.date.startsWith(prefix));
      const arrow = "rounded-lg border border-slate-300 p-2";
      return <>
      <Card>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button aria-label="Previous month" className={arrow} onClick={() => showMonth(new Date(y, m - 1, 1))}><ChevronLeft size={18} /></button>
          <select aria-label="Month" className="rounded-lg border border-slate-300 bg-white p-2" value={m} onChange={(e) => showMonth(new Date(y, Number(e.target.value), 1))}>{MONTHS.map((n, i) => <option key={n} value={i}>{n}</option>)}</select>
          <input aria-label="Year" type="number" className="w-24 rounded-lg border border-slate-300 p-2" value={y} onChange={(e) => { const v = Number(e.target.value); if (v >= 1000 && v <= 9999) showMonth(new Date(v, m, 1)); }} />
          <button aria-label="Next month" className={arrow} onClick={() => showMonth(new Date(y, m + 1, 1))}><ChevronRight size={18} /></button>
          <button className={arrow + " text-sm"} onClick={() => { setView(new Date(Y, M, 1)); setDay(TODAY); }}>Today</button>
          <b className="ml-auto">Spent: {inr(sum(entries))}</b>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <b key={d}>{d}</b>)}{Array.from({ length: (view.getDay() + 6) % 7 }, (_, i) => <span key={"blank" + i} />)}{Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
          const d = iso(new Date(y, m, i + 1)), total = sum(entries.filter((t) => t.date === d));
          return <button key={d} onClick={() => setDay(d)} className={"min-h-12 overflow-hidden rounded-lg border py-1 " + (total > 3000 ? "bg-amber-100 " : total ? "bg-emerald-50 " : "") + (day === d ? "border-emerald-700" : "border-slate-100")}><div className={d === TODAY ? "font-bold text-emerald-700" : ""}>{i + 1}</div>{total > 0 && <div className="font-semibold">{total >= 1000 ? (total / 1000).toFixed(1) + "k" : total}</div>}</button>;
        })}</div>
        <p className="mt-2 text-xs text-slate-500">Amber: over ₹3,000. Green: ₹3,000 or less.</p>
      </Card>
      <Card title={dmy(day)}><TransactionRows list={tx.filter((t) => t.date === day)} /></Card></>;
    
}
