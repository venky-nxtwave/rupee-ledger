import { inr } from "../utils/finance";

const Progress = ({ label, used, limit, goal }) => {
  const p = limit ? (used / limit) * 100 : 0;
  const color = goal ? "bg-emerald-600" : p > 100 ? "bg-red-700" : p >= 90 ? "bg-red-500" : p >= 70 ? "bg-amber-500" : "bg-emerald-600";
  const warn = goal ? "" : p > 100 ? " · Exceeded" : p >= 90 ? " · Almost used up" : p >= 70 ? " · Watch this" : "";
  return (
    <div className="mb-3">
      <div className="flex flex-wrap justify-between text-sm"><span>{label}{warn}</span><span className="font-medium">{inr(used)} / {inr(limit)} ({Math.round(p)}%)</span></div>
      <div className="mt-1 h-2 rounded-full bg-slate-100"><div className={"h-2 rounded-full " + color} style={{ width: Math.min(p, 100) + "%" }} /></div>
    </div>
  );
};

export default Progress;
