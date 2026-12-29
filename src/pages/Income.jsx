import { inr, sum, groupBy } from "../utils/finance";
import { primary } from "../data/constants";
import { CompareChart } from "../components/Charts";
import Card from "../components/Card";
import TransactionRows from "../components/TransactionRows";
import { useApp } from "../context/AppContext";

export default function Income() {
  const { setPage, tx, setForm, setError, blank, income } = useApp();
  return (
    <>
      <button className={primary} onClick={() => { setForm({ ...blank, type: "income", category: "Salary", method: "Bank Transfer" }); setError(""); setPage("Add Expense"); }}>Add income</button>
      <Card title="Income sources"><CompareChart data={groupBy(tx.filter((t) => t.type === "income"), "category")} /></Card>
      <Card title={"Income history: " + inr(sum(tx.filter((t) => t.type === "income")))}><TransactionRows list={tx.filter((t) => t.type === "income")} /></Card>
    </>
  );
}
