import { METHODS, input, primary } from "../data/constants";
import Card from "../components/Card";
import { useApp } from "../context/AppContext";

export default function TransactionForm() {
  const { cats, form, error, method, save, field } = useApp();
  return (
    <Card className="max-w-xl" title={(form.id ? "Edit " : "Add ") + form.type}>
      <div className="space-y-3">
        <label className="block text-sm">Amount (₹)<input type="number" inputMode="decimal" className={input + " text-3xl font-bold"} {...field("amount")} /></label>
        <label className="block text-sm">Title or merchant<input className={input} {...field("title")} /></label>
        <label className="block text-sm">Category<select className={input} {...field("category")}>{(form.type === "income" ? ["Salary", "Freelance", "Business", "Other income"] : cats).map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="block text-sm">Payment method<select className={input} {...field("method")}>{METHODS.map((m) => <option key={m}>{m}</option>)}</select></label>
        <label className="block text-sm">Date<input type="date" className={input} {...field("date")} /></label>
        <label className="block text-sm">Time<input type="time" className={input} {...field("time")} /></label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button className={primary + " w-full"} onClick={save}>Save {form.type}</button>
      </div>
    </Card>
  );
}
