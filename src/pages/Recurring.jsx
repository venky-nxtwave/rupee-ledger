import { useState } from "react";
import Card from "../components/Card";
import { input, primary } from "../data/constants";
import { dmy, inr } from "../utils/finance";
import { TODAY, timeNow } from "../utils/date";
import { useApp } from "../context/AppContext";

export default function Recurring() {
  const { tx, setTx, subs, setSubs, cats } = useApp();
  const blank = { name: "", amount: "", category: cats[0] || "Bills", due: TODAY };
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [del, setDel] = useState(null);
  const field = (key) => ({ className: input, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const add = () => {
    const name = form.name.trim(), amount = Number(form.amount);
    if (!name || !(amount > 0) || !form.due) return setError("Enter a name, an amount above zero and a due date.");
    if (subs.some((s) => s.name === name)) return setError("A bill with this name already exists.");
    setSubs([...subs, { ...form, name, amount }]);
    setForm(blank);
    setError("");
  };
  const paid = (s) => {
    setTx([...tx, { id: Date.now(), type: "expense", title: s.name, amount: s.amount, category: s.category, method: "UPI", date: TODAY, time: timeNow() }]);
    const [y, m, d] = s.due.split("-").map(Number);
    const day = Math.min(d, new Date(Date.UTC(y, m + 1, 0)).getUTCDate());
    const next = new Date(Date.UTC(y, m, day)).toISOString().slice(0, 10);
    setSubs(subs.map((x) => (x.name === s.name ? { ...x, due: next } : x)));
  };

  return (
    <>
      <Card title="New monthly bill">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Name<input {...field("name")} /></label>
          <label className="text-sm">Amount (₹)<input type="number" {...field("amount")} /></label>
          <label className="text-sm">Category<select {...field("category")}>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="text-sm">Next due date<input type="date" {...field("due")} /></label>
        </div>
        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
        <button className={primary + " mt-3"} onClick={add}>Add bill</button>
      </Card>
      <Card title="Upcoming payments">
        {subs.length === 0 && <p className="text-slate-500">No recurring bills yet.</p>}
        {[...subs].sort((a, b) => a.due.localeCompare(b.due)).map((s) => (
          <div key={s.name} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-3">
            <div><b>{s.name}</b><div className="text-sm text-slate-500">{inr(s.amount)} monthly · due {dmy(s.due)}</div></div>
            <div className="flex items-center gap-3">
              <button className={primary} onClick={() => paid(s)}>Mark paid</button>
              {del === s.name
                ? <button className="text-sm font-semibold text-red-700" onClick={() => setSubs(subs.filter((x) => x.name !== s.name))}>Confirm delete</button>
                : <button className="text-sm font-semibold text-red-700" onClick={() => setDel(s.name)}>Delete</button>}
            </div>
          </div>
        ))}
      </Card>
    </>
  );
}
