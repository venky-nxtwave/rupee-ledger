import { dmy } from "../utils/finance";
import { TODAY } from "../utils/date";
import { input, primary } from "../data/constants";
import Card from "../components/Card";
import { useApp } from "../context/AppContext";

export default function SettingsPage() {
  const { lastBackup, setLastBackup, tx, setTx, cats, setCats, limits, setLimits, balance, setBalance, goals, setGoals, subs, setSubs, from } = useApp();
  const data = { tx, cats, limits, balance, goals, subs };
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = "rupee-ledger-backup-" + TODAY + ".json";
    a.click();
    setLastBackup(TODAY);
  };
  const restore = async (e) => {
    try {
      const d = JSON.parse(await e.target.files[0].text());
      if (![d.tx, d.cats, d.goals, d.subs].every(Array.isArray) || !d.limits) throw new Error();
      if (!confirm("Replace all current data with this backup?")) return;
      setTx(d.tx); setCats(d.cats); setLimits(d.limits); setBalance(d.balance); setGoals(d.goals); setSubs(d.subs);
    } catch {
      alert("That is not a valid backup file.");
    }
  };
  // Sample entries have ids up to 101. Your own entries are never removed.
  const clear = () => {
    if (!confirm("Remove the sample transactions? Your own entries stay.")) return;
    setTx(tx.filter((t) => t.id > 101));
    if (balance === 125000) setBalance(0);
    const sample = { "Emergency fund": 90000, "New laptop": 45000, Travel: 12000 };
    setGoals(goals.map((g) => (g.saved === sample[g.name] ? { ...g, saved: 0 } : g)));
  };
  return (
    <Card title="Settings" className="max-w-xl space-y-4">
      <label className="block text-sm">Current account balance (₹)<input type="number" className={input} value={balance} onChange={(e) => setBalance(Number(e.target.value))} /></label>
      <button className={primary} onClick={download}>Download backup</button>
      <p className="text-sm text-slate-500">Last backup on this device: {lastBackup ? dmy(lastBackup) : "never"}</p>
      <label className="block text-sm">Restore from backup<input type="file" accept=".json" className={input} onChange={restore} /></label>
      <button className="text-sm font-semibold text-red-700" onClick={clear}>Remove sample data</button>
    </Card>
  );
}
