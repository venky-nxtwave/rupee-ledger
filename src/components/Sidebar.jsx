import NavLink from "./NavLink";
import { PanelLeft } from "lucide-react";
import { NAV } from "../data/navigation";
import { useApp } from "../context/AppContext";

export default function Sidebar() {
  const { open, setOpen } = useApp();
  return (
      <aside className={"sticky top-0 hidden h-screen shrink-0 space-y-1 overflow-y-auto bg-slate-900 md:block " + (open ? "w-60 p-4" : "w-16 p-2")}>
        <div className={"mb-4 flex items-center " + (open ? "justify-between pl-3" : "justify-center")}>
          {open && <span className="text-lg font-bold text-white">Rupee Ledger</span>}
          <button aria-label={open ? "Close sidebar" : "Open sidebar"} title={open ? "Close sidebar" : "Open sidebar"} className="rounded-lg p-2 text-slate-300 hover:bg-slate-800" onClick={() => setOpen(!open)}><PanelLeft size={20} /></button>
        </div>
        {NAV.map((n) => <NavLink key={n[0]} item={n} small={!open} />)}
      </aside>
  );
}
