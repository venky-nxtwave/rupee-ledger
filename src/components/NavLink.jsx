import { useApp } from "../context/AppContext";

export default function NavLink({ item: [label, Icon], small }) {
  const { page, go } = useApp();
  return <button title={label} aria-label={label} onClick={() => go(label)} className={"flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm " + (small ? "justify-center " : "") + (page === label ? "bg-emerald-700 text-white" : "text-slate-300 hover:bg-slate-800")}><Icon size={18} className="shrink-0" />{!small && label}</button>;
}
