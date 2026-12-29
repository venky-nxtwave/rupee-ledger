import { sum } from "../utils/finance";
import Progress from "../components/Progress";
import { useApp } from "../context/AppContext";

export default function BudgetBars() {
  const { limits, month } = useApp();
  return <>{Object.entries(limits).map(([k, v]) => <Progress key={k} label={k} limit={v} used={sum(k === "Overall" ? month : month.filter((t) => t.category === k))} />)}</>;
}
