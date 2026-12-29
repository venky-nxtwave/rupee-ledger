import { inr } from "../utils/finance";
import { primary } from "../data/constants";
import Card from "../components/Card";
import Progress from "../components/Progress";
import { useApp } from "../context/AppContext";

export default function SavingsGoals() {
  const { goals, setGoals, to } = useApp();
  return (
    <>{goals.map((g, i) => <Card key={g.name} title={g.name}><Progress label={inr(Math.max(0, g.target - g.saved)) + " to go"} used={g.saved} limit={g.target} goal /><button className={primary} onClick={() => setGoals(goals.map((x, j) => (j === i ? { ...x, saved: x.saved + 1000 } : x)))}>Add ₹1,000</button></Card>)}</>
  );
}
