import { useState } from "react";
import Card from "../components/Card";
import Progress from "../components/Progress";
import { input, primary } from "../data/constants";
import { inr } from "../utils/finance";
import { useApp } from "../context/AppContext";

const secondary = "rounded-lg border border-slate-300 px-4 py-2 font-semibold";

function Goal({ goal, update, remove }) {
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("");
  const [name, setName] = useState(goal.name);
  const [target, setTarget] = useState(goal.target);
  const [error, setError] = useState("");

  const change = (sign) => {
    const n = Number(amount);
    if (!(n > 0)) return setError("Enter an amount above zero.");
    if (sign < 0 && n > goal.saved) return setError("You cannot take out more than you have saved.");
    update({ saved: Math.round((goal.saved + sign * n) * 100) / 100 });
    setAmount("");
    setError("");
  };
  const saveEdit = () => {
    if (!name.trim() || !(Number(target) > 0)) return setError("Enter a name and a target above zero.");
    update({ name: name.trim(), target: Number(target) });
    setMode("");
    setError("");
  };

  return (
    <Card title={goal.name}>
      <Progress label={goal.saved >= goal.target ? "Goal reached" : inr(goal.target - goal.saved) + " to go"} used={goal.saved} limit={goal.target} goal />
      <div className="flex flex-wrap gap-2">
        <input type="number" inputMode="decimal" aria-label={"Amount for " + goal.name} placeholder="Amount (₹)" className={input + " max-w-xs"} value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button className={primary} onClick={() => change(1)}>Add</button>
        <button className={secondary} onClick={() => change(-1)}>Take out</button>
      </div>
      {mode === "edit" && (
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <input aria-label="Goal name" className={input} value={name} onChange={(e) => setName(e.target.value)} />
          <input type="number" aria-label="Target amount" className={input} value={target} onChange={(e) => setTarget(e.target.value)} />
          <button className={primary} onClick={saveEdit}>Save changes</button>
        </div>
      )}
      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
        <button onClick={() => { setName(goal.name); setTarget(goal.target); setMode(mode === "edit" ? "" : "edit"); }}>{mode === "edit" ? "Cancel edit" : "Edit"}</button>
        {mode === "delete" ? (
          <>
            <button className="text-red-700" onClick={remove}>Yes, delete this goal</button>
            <button onClick={() => setMode("")}>Keep it</button>
          </>
        ) : <button className="text-red-700" onClick={() => setMode("delete")}>Delete</button>}
      </div>
    </Card>
  );
}

export default function SavingsGoals() {
  const { goals, setGoals } = useApp();
  const [form, setForm] = useState({ name: "", target: "", saved: "" });
  const [error, setError] = useState("");

  const create = () => {
    const target = Number(form.target), saved = Number(form.saved || 0);
    if (!form.name.trim() || !(target > 0) || !(saved >= 0)) return setError("Enter a goal name and a target above zero.");
    setGoals([...goals, { id: Date.now(), name: form.name.trim(), target, saved }]);
    setForm({ name: "", target: "", saved: "" });
    setError("");
  };
  const field = (key, label, type = "number") => (
    <label className="text-sm">{label}<input type={type} className={input} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>
  );

  return (
    <>
      <Card title="New savings goal">
        <div className="grid gap-3 sm:grid-cols-3">
          {field("name", "Goal name", "text")}
          {field("target", "Target (₹)")}
          {field("saved", "Already saved (₹, optional)")}
        </div>
        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
        <button className={primary + " mt-3"} onClick={create}>Create goal</button>
      </Card>
      {goals.length === 0 && <p className="text-slate-500">No goals yet. Create your first one.</p>}
      {goals.map((g, i) => (
        <Goal key={g.id || g.name} goal={g}
          update={(changes) => setGoals(goals.map((x, j) => (j === i ? { ...x, ...changes } : x)))}
          remove={() => setGoals(goals.filter((_, j) => j !== i))} />
      ))}
    </>
  );
}
