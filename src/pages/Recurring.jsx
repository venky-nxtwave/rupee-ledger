import { timeNow } from "../utils/date";
import { TODAY } from "../utils/date";
import { inr, dmy } from "../utils/finance";
import { primary } from "../data/constants";
import Card from "../components/Card";
import { useApp } from "../context/AppContext";

export default function Recurring() {
  const { tx, setTx, subs, setSubs } = useApp();
  return (
    <Card title="Upcoming payments">{[...subs].sort((a, b) => a.due.localeCompare(b.due)).map((s) => <div key={s.name} className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 py-3"><div><b>{s.name}</b><div className="text-sm text-slate-500">{inr(s.amount)} monthly · due {dmy(s.due)}</div></div><button className={primary} onClick={() => {
      setTx([...tx, { id: Date.now(), type: "expense", title: s.name, amount: s.amount, category: s.category, method: "UPI", date: TODAY, time: timeNow() }]);
      const d = new Date(s.due + "T00:00:00Z"); d.setUTCMonth(d.getUTCMonth() + 1);
      setSubs(subs.map((x) => (x.name === s.name ? { ...x, due: d.toISOString().slice(0, 10) } : x)));
    }}>Mark paid</button></div>)}</Card>
  );
}
