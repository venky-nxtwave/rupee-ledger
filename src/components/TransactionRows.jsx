import { Pencil, Trash2 } from "lucide-react";
import { inr, dmy } from "../utils/finance";
import { useApp } from "../context/AppContext";

export default function TransactionRows({ list }) {
  const { setPage, tx, setTx, setForm, setError, to, del, setDel } = useApp();
  return list.length ? list.map((t) => (
    <div key={t.id} className="flex items-center gap-2 border-b border-slate-100 py-3">
      <div className="min-w-0 flex-1"><div className="truncate font-medium">{t.title}</div><div className="text-xs text-slate-500">{t.category} · {t.method} · {dmy(t.date)}{t.time ? ", " + t.time : ""}</div></div>
      <b className={t.type === "income" ? "text-emerald-700" : ""}>{t.type === "income" ? "+" : "−"}{inr(t.amount)}</b>
      <button aria-label="Edit" className="p-2" onClick={() => { setForm(t); setError(""); setPage("Add Expense"); }}><Pencil size={16} /></button>
      {del === t.id ? <button className="rounded bg-red-700 px-2 py-1 text-sm text-white" onClick={() => setTx(tx.filter((x) => x.id !== t.id))}>Confirm</button>
        : <button aria-label="Delete" className="p-2" onClick={() => setDel(t.id)}><Trash2 size={16} /></button>}
    </div>
  )) : <p className="py-4 text-slate-500">No transactions here yet. Add one to get started.</p>;
}
