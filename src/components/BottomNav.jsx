import { LayoutDashboard, List, Plus, BarChart3, Menu } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function BottomNav() {
  const { page, go } = useApp();
  return (
      <nav className="fixed inset-x-0 bottom-0 flex border-t border-slate-200 bg-white pb-2 md:hidden">
        {[["Dashboard", LayoutDashboard], ["Transactions", List], ["Add Expense", Plus], ["Reports", BarChart3], ["More", Menu]].map(([label, Icon]) => <button key={label} onClick={() => go(label)} className={"flex flex-1 flex-col items-center py-2 text-xs " + (page === label ? "font-bold text-emerald-700" : "text-slate-500")}><Icon size={22} />{label === "Add Expense" ? "Add" : label === "Transactions" ? "History" : label}</button>)}
      </nav>
  );
}
