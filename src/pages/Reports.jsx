import { useState } from "react";
import ExportModal from "../components/ExportModal";
import { primary } from "../data/constants";
import { MONTH_START, PREV_START, MONTHS } from "../utils/date";
import { inr, sum, groupBy } from "../utils/finance";
import { Donut, TrendChart, CompareChart } from "../components/Charts";
import Card from "../components/Card";
import DateFilters from "../components/DateFilters";
import Stats from "../components/Stats";
import { useApp } from "../context/AppContext";

export default function Reports() {
  const { tx, limits, balance, goals, subs, exp, income, byCat, days, trend } = useApp();
  const [exporting, setExporting] = useState(false);
  return (
    <><button className={primary} onClick={() => setExporting(true)}>Export to Excel</button>{exporting && <ExportModal onClose={() => setExporting(false)} />}<DateFilters />
      <Stats items={[["Spent", inr(sum(exp))], ["Daily average", inr(sum(exp) / days)], ["Savings rate", income ? Math.round(((income - sum(exp)) / income) * 100) + "%" : "No income"], ["Highest day", [...trend].sort((a, b) => b.value - a.value)[0]?.name || "None"]]} />
      <div className="grid gap-4 lg:grid-cols-2"><Card title="By category"><Donut data={byCat} /></Card><Card title="By payment method"><Donut data={groupBy(exp, "method")} /></Card><Card title="Daily trend"><TrendChart data={trend} /></Card><Card title="Month over month"><CompareChart data={[PREV_START, MONTH_START].map((d) => ({ name: MONTHS[Number(d.slice(5, 7)) - 1].slice(0, 3) + " " + d.slice(0, 4), value: sum(tx.filter((t) => t.type === "expense" && t.date.startsWith(d.slice(0, 7)))) }))} /></Card></div></>
  );
}
