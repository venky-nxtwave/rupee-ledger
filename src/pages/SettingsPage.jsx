import { dmy } from "../utils/finance";
import { TODAY } from "../utils/date";
import { input, primary } from "../data/constants";
import InstallApp from "../components/InstallApp";
import Card from "../components/Card";
import { useApp } from "../context/AppContext";

export default function SettingsPage() {
  const { lastBackup, setLastBackup, tx, setTx, cats, setCats, limits, setLimits, balance, setBalance, goals, setGoals, subs, setSubs, from } = useApp();
  const download = async () => {
    try {
      const { buildWorkbook } = await import("../utils/excel");
      const bytes = await buildWorkbook({ tx, cats, limits, balance, goals, subs }).xlsx.writeBuffer();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
      a.download = "rupee-ledger-backup-" + TODAY + ".xlsx";
      a.click();
      setLastBackup(TODAY);
    } catch {
      alert("Backup failed. Please try again.");
    }
  };
  const restore = async (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    try {
      let d;
      if (file.name.toLowerCase().endsWith(".json")) {
        d = JSON.parse(await file.text());
        if (![d.tx, d.cats, d.goals, d.subs].every(Array.isArray) || !d.limits) throw new Error("That is not a Rupee Ledger backup.");
      } else {
        const { readWorkbook } = await import("../utils/excel");
        d = await readWorkbook(await file.arrayBuffer());
      }
      const partial = d.range && d.range !== "All" ? "WARNING: this file is not marked as a full export, so older entries may be missing.\n\n" : "";
      if (!confirm(partial + "The file has " + d.tx.length + " transactions. The app has " + tx.length + ". Replace your current data with the file?")) return;
      setTx(d.tx);
      if (d.cats?.length) setCats(d.cats);
      if (d.limits) setLimits(d.limits);
      if (d.balance !== undefined) setBalance(d.balance);
      if (d.goals) setGoals(d.goals);
      if (d.subs) setSubs(d.subs);
      alert("Restore complete.");
    } catch (error) {
      alert("Nothing was changed. " + error.message);
    } finally {
      input.value = "";
    }
  };
  return (
    <Card title="Settings" className="max-w-xl space-y-4">
      <InstallApp />
      <label className="block text-sm">Current account balance (₹)<input type="number" className={input} value={balance} onChange={(e) => setBalance(Number(e.target.value))} /></label>
      <button className={primary} onClick={download}>Download backup (Excel)</button>
      <p className="text-sm text-slate-500">Last backup on this device: {lastBackup ? dmy(lastBackup) : "never"}</p>
      <label className="block text-sm">Restore from backup (.xlsx or .json)<input type="file" accept=".xlsx,.json" className={input} onChange={restore} /></label>
    </Card>
  );
}
