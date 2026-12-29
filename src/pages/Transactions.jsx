import { METHODS } from "../data/constants";
import { input } from "../data/constants";
import Select from "../components/Select";
import Card from "../components/Card";
import TransactionRows from "../components/TransactionRows";
import DateFilters from "../components/DateFilters";
import { useApp } from "../context/AppContext";

export default function Transactions() {
  const { tx, cats, q, setQ, cat, setCat, method, setMethod, sort, setSort, bounds } = useApp();
      const list = tx.filter((t) => (t.title + t.category).toLowerCase().includes(q.toLowerCase()) && (cat === "All" || t.category === cat) && (method === "All" || t.method === method) && t.date >= bounds[0] && t.date <= bounds[1])
        .sort((a, b) => (sort === "Highest" ? b.amount - a.amount : sort === "Lowest" ? a.amount - b.amount : sort === "Oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
      return <><DateFilters /><div className="grid gap-2 md:grid-cols-4"><input aria-label="Search" placeholder="Search transactions" className={input} value={q} onChange={(e) => setQ(e.target.value)} /><Select value={cat} onChange={setCat} options={["All", ...cats]} label="Category" /><Select value={method} onChange={setMethod} options={["All", ...METHODS]} label="Payment method" /><Select value={sort} onChange={setSort} options={["Newest", "Oldest", "Highest", "Lowest"]} label="Sort" /></div><Card><TransactionRows list={list} /></Card></>;
    
}
