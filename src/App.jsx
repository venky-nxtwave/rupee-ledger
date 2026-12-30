import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import TransactionForm from "./pages/TransactionForm";
import Income from "./pages/Income";
import Budgets from "./pages/Budgets";
import Reports from "./pages/Reports";
import SavingsGoals from "./pages/SavingsGoals";
import Recurring from "./pages/Recurring";
import CalendarView from "./pages/CalendarView";
import Categories from "./pages/Categories";
import SettingsPage from "./pages/SettingsPage";
import Sidebar from "./components/Sidebar";
import InstallApp from "./components/InstallApp";
import BottomNav from "./components/BottomNav";
import NavLink from "./components/NavLink";
import { useApp } from "./context/AppContext";
import { NAV } from "./data/navigation";
import { primary } from "./data/constants";

const PAGES = {
  Dashboard: Dashboard,
  Transactions: Transactions,
  "Add Expense": TransactionForm,
  Income: Income,
  Budgets: Budgets,
  Reports: Reports,
  "Savings Goals": SavingsGoals,
  Recurring: Recurring,
  Calendar: CalendarView,
  Categories: Categories,
  Settings: SettingsPage,
};

export default function App() {
  const { page, go, form, lastBackup, tx, goals, subs } = useApp();
  const hasData = tx.length + goals.length + subs.length > 0;
  const backupDue = !lastBackup || Date.now() - Date.parse(lastBackup) > 7 * 86400000;
  const Page = PAGES[page];
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      <main className="min-w-0 flex-1 space-y-4 p-4 pb-24 md:p-8">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{page === "Add Expense" && (form.id || form.type === "income") ? "Transaction" : page}</h1>
          <button className={primary + " hidden md:block"} onClick={() => go("Add Expense")}>+ Add expense</button>
        </header>
        <InstallApp dismissible />
        {hasData && backupDue && page !== "Settings" && (
          <button onClick={() => go("Settings")} className="w-full rounded-lg border border-amber-300 bg-amber-50 p-3 text-left text-sm text-amber-900">
            Keep a safety copy: you have not downloaded a backup in the last 7 days. Tap here, then press “Download backup”.
          </button>
        )}
        {page === "More" ? (
          <div className="space-y-1 rounded-xl bg-slate-900 p-3">
            {NAV.slice(3).filter((n) => n[0] !== "Reports").map((n) => <NavLink key={n[0]} item={n} />)}
          </div>
        ) : <Page />}
      </main>
      <BottomNav />
    </div>
  );
}
