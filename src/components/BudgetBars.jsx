import { sum } from "../utils/finance";
import Progress from "../components/Progress";
import { useApp } from "../context/AppContext";

export default function BudgetBars() {
  const { limits, month } = useApp();
  return <>{!Object.values(limits).some((v) => v > 0) && <p className="text-slate-500">No budget set yet. Add one in Budgets.</p>}{Object.entries(limits).filter(([, v]) => v > 0).map(([k, v]) => <Progress key={k} label={k} limit={v} used={sum(k === "Overall" ? month : month.filter((t) => t.category === k))} />)}</>;
}
