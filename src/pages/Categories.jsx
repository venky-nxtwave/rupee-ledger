import { Trash2 } from "lucide-react";
import { input, primary } from "../data/constants";
import Card from "../components/Card";
import { useApp } from "../context/AppContext";

export default function Categories() {
  const { tx, cats, setCats, name, setName } = useApp();
  return (
    <Card title="Expense categories">
      <div className="mb-3 flex gap-2"><input aria-label="New category" className={input} placeholder="New category" value={name} onChange={(e) => setName(e.target.value)} /><button className={primary} onClick={() => { const n = name.trim(); if (n && !cats.includes(n)) setCats([...cats, n]); setName(""); }}>Add</button></div>
      {cats.map((c) => <div key={c} className="flex justify-between border-b border-slate-100 py-2">{c}{tx.some((t) => t.category === c) ? <span className="text-sm text-slate-500">In use</span> : <button aria-label={"Delete " + c} onClick={() => setCats(cats.filter((x) => x !== c))}><Trash2 size={16} /></button>}</div>)}
    </Card>
  );
}
