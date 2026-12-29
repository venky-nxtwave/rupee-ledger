import { Y, M, MONTHS } from "../utils/date";
import { input } from "../data/constants";
import Card from "../components/Card";
import BudgetBars from "../components/BudgetBars";
import { useApp } from "../context/AppContext";

export default function Budgets() {
  const { cats, limits, setLimits } = useApp();
  return (
    <><Card title={MONTHS[M] + " " + Y + " usage"}><BudgetBars /></Card><Card title="Monthly limits (₹)"><div className="grid gap-3 sm:grid-cols-2">{["Overall", ...cats].map((c) => <label key={c} className="text-sm">{c}<input type="number" className={input} value={limits[c] || ""} onChange={(e) => setLimits({ ...limits, [c]: Number(e.target.value) })} /></label>)}</div></Card></>
  );
}
