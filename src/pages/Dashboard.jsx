import { M, MONTHS } from "../utils/date";
import { inr, sum } from "../utils/finance";
import { TrendChart, CompareChart } from "../components/Charts";
import Card from "../components/Card";
import TransactionRows from "../components/TransactionRows";
import DateFilters from "../components/DateFilters";
import Stats from "../components/Stats";
import BudgetBars from "../components/BudgetBars";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { limits, balance, goals, inRange, exp, income, month, byCat, days, trend, go } = useApp();
  return (
    <>
      <DateFilters />
      <div className="rounded-xl bg-emerald-900 p-6 text-white">
      {limits.Overall > 0 ? (
        <><div className="text-emerald-100">Left in {MONTHS[M]} budget</div><div className="text-4xl font-bold">{inr(limits.Overall - sum(month))}</div><div className="text-sm text-emerald-100">{inr(sum(month))} spent of {inr(limits.Overall)}</div></>
      ) : (
        <><div className="text-emerald-100">Spent in {MONTHS[M]}</div><div className="text-4xl font-bold">{inr(sum(month))}</div><button className="mt-2 text-sm font-semibold underline" onClick={() => go("Budgets")}>Set a monthly budget</button></>
      )}
      </div>
      <Stats items={[["Income", inr(income)], ["Expenses", inr(sum(exp))], ["Account balance", inr(balance)], ["Total saved in goals", inr(goals.reduce((s, g) => s + g.saved, 0))], ["Daily average", inr(sum(exp) / days)], ["Top category", byCat[0]?.name || "None"]]} />
      <div className="grid gap-4 lg:grid-cols-2"><Card title="Spending trend"><TrendChart data={trend} /></Card><Card title="Income and expenses"><CompareChart data={[{ name: "Income", value: income }, { name: "Expenses", value: sum(exp) }]} /></Card><Card title="Budget progress"><BudgetBars /></Card><Card title="Recent transactions"><TransactionRows list={[...inRange].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)} /></Card></div>
    </>
  );
}
