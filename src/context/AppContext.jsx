import { createContext, useContext, useState } from "react";
import usePersistentState from "../hooks/usePersistentState";
import { seed } from "../data/sampleData";
import { timeNow, TODAY, Y, M, iso, WEEK_START, MONTH_START, PREV_START, PREV_END } from "../utils/date";
import { inr, sum, groupBy, dmy } from "../utils/finance";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [page, setPage] = usePersistentState("page", "Dashboard");
  const [tx, setTx] = usePersistentState("tx", seed);
  const [cats, setCats] = usePersistentState("categories", ["Food", "Transport", "Shopping", "Household", "Bills", "Entertainment", "Health"]);
  const [limits, setLimits] = usePersistentState("limits", { Overall: 50000, Food: 10000, Transport: 8000, Shopping: 6000, Entertainment: 3000 });
  const [balance, setBalance] = usePersistentState("balance", 125000);
  const [goals, setGoals] = usePersistentState("goals", [{ name: "Emergency fund", saved: 90000, target: 200000 }, { name: "New laptop", saved: 45000, target: 80000 }, { name: "Travel", saved: 12000, target: 60000 }]);
  const [subs, setSubs] = usePersistentState("recurring", [{ name: "Netflix", amount: 649, category: "Entertainment", due: "2027-01-15" }, { name: "Internet", amount: 999, category: "Bills", due: "2026-12-30" }, { name: "Rent", amount: 18000, category: "Household", due: "2027-01-05" }]);
  const blank = { type: "expense", title: "", amount: "", category: "Food", method: "UPI", date: TODAY, time: timeNow() };
  const [form, setForm] = usePersistentState("draft", blank);
  const [error, setError] = useState("");
  const [range, setRange] = useState("This month");
  const [from, setFrom] = useState(MONTH_START);
  const [to, setTo] = useState(TODAY);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [method, setMethod] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [day, setDay] = useState(TODAY);
  const [view, setView] = useState(new Date(Y, M, 1));
  const [open, setOpen] = useState(true);
  const [del, setDel] = useState(null);
  const [name, setName] = useState("");

  const bounds = { Today: [TODAY, TODAY], "This week": [WEEK_START, TODAY], "This month": [MONTH_START, TODAY], "Last month": [PREV_START, PREV_END], Custom: [from, to] }[range];
  const inRange = tx.filter((t) => t.date >= bounds[0] && t.date <= bounds[1]);
  const exp = inRange.filter((t) => t.type === "expense");
  const income = sum(inRange.filter((t) => t.type === "income"));
  const month = tx.filter((t) => t.type === "expense" && t.date.startsWith(TODAY.slice(0, 7)));
  const showMonth = (d) => { setView(d); setDay(iso(d)); };
  const byCat = groupBy(exp, "category");
  const days = Math.max(1, (Date.parse(bounds[1]) - Date.parse(bounds[0])) / 86400000 + 1);
  const trend = groupBy(exp, "date").sort((a, b) => a.name.localeCompare(b.name)).map((d) => ({ ...d, name: dmy(d.name).slice(0, 5) }));

  const go = (p) => { if (p === "Add Expense") { setForm(blank); setError(""); } setPage(p); };
  const save = () => {
    const amount = Number(form.amount);
    if (!(amount > 0) || !form.title.trim() || !form.date) return setError("Enter an amount above zero, a title and a date.");
    const item = { ...form, amount, id: form.id || Date.now() };
    setTx(form.id ? tx.map((t) => (t.id === item.id ? item : t)) : [...tx, item]);
    setPage("Transactions");
  };
  const field = (key) => ({ value: form[key] ?? "", onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const rows = (list) => list.length ? list.map((t) => (
    <div key={t.id} className="flex items-center gap-2 border-b border-slate-100 py-3">
      <div className="min-w-0 flex-1"><div className="truncate font-medium">{t.title}</div><div className="text-xs text-slate-500">{t.category} · {t.method} · {dmy(t.date)}</div></div>
      <b className={t.type === "income" ? "text-emerald-700" : ""}>{t.type === "income" ? "+" : "−"}{inr(t.amount)}</b>
      <button aria-label="Edit" className="p-2" onClick={() => { setForm(t); setError(""); setPage("Add Expense"); }}><Pencil size={16} /></button>
      {del === t.id ? <button className="rounded bg-red-700 px-2 py-1 text-sm text-white" onClick={() => setTx(tx.filter((x) => x.id !== t.id))}>Confirm</button>
        : <button aria-label="Delete" className="p-2" onClick={() => setDel(t.id)}><Trash2 size={16} /></button>}
    </div>
  )) : <p className="py-4 text-slate-500">No transactions here yet. Add one to get started.</p>;

  const [lastBackup, setLastBackup] = usePersistentState("lastBackup", "");
  const value = { lastBackup, setLastBackup, page, setPage, tx, setTx, cats, setCats, limits, setLimits, balance, setBalance, goals, setGoals, subs, setSubs, form, setForm, error, setError, range, setRange, from, setFrom, to, setTo, q, setQ, cat, setCat, method, setMethod, sort, setSort, day, setDay, view, setView, open, setOpen, del, setDel, name, setName, blank, bounds, inRange, exp, income, month, showMonth, byCat, days, trend, go, save, field, rows };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
